import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { abilityDamage } from '../src/abilities.js'
import { readFileSync } from 'node:fs'
const table = readFileSync('Gaia-frames.csv', 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((s) => s.split(','))
assert.equal(table.length, 1543)
assert.equal(table.filter((r) => r[10] === '1').length, 60)
assert.deepEqual(
  table.filter((r) => r[13]).map((r) => r[13]),
  ['isolated', '1', '2', '3', '4', '5', '6', '7'],
)
const median = (values) => {
  values.sort((a, b) => a - b)
  const mid = Math.floor(values.length / 2)
  return values.length % 2 ? values[mid] : (values[mid] + values[mid - 1]) / 2
}
for (let k = 1; k <= 8; k++) {
  const hits = table.filter((r) => +r[12] === k && table.slice(+r[0], +r[0] + 6).every((a) => +a[9] > 0.48))
  const measured = [
    [0.289, 6.899],
    [0.345, 6.843],
    [0.423, 7.901],
    [0.615, 7.665],
    [1.378, 7.75],
    [1.051, 9.365],
    [1.951, 10.209],
    [1.28, 8.76],
  ][k - 1]
  for (const [axis, col, sign] of [
    [0, 7, -1],
    [1, 8, 1],
  ]) {
    const offset = median(
      hits.map((r) => sign * (+r[col] - (+table[+r[0] - 1][col] + +table[+r[0] + 1][col]) / 2)),
    )
    assert.ok(Math.abs(measured[axis] - offset) < 0.002)
  }
}
assert.deepEqual(
  ['head', 'body', 'leg'].map((p) => abilityDamage(3, p, 10)),
  [150, 50, 42],
)
assert.deepEqual(
  [10, 31, 43].map((m) => abilityDamage(4, 'body', m)),
  [18, 14, 10],
)
console.log('PASS eight measured Gaia impulses and ability damage')
const b = await chromium.launch({ headless: true, channel: 'chrome' })
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    window.setInterval = () => 0
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  const run = (fn) => p.evaluate(fn)
  await run(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    window.steps = (n) => {
      for (let i = 0; i < n; i++) g.update(1 / 128)
    }
    window.testAgent = (agent) => {
      g.options.agent = agent
      g.start()
    }
  })
  const jets = await run(() => {
    const a = g.power
    g.action('KeyE')
    steps(127)
    g.action('KeyE')
    const early = g.dash
    steps(1)
    const window = a.window
    g.action('KeyE')
    steps(60)
    const distance = 19 - g.p.z
    a.credit(true, 0)
    a.credit(true, 0)
    const needed = a.stock.needed
    g.action('KeyQ')
    steps(77)
    const height = g.jump
    testAgent(0)
    g.keys.add('KeyC')
    g.action('KeyC')
    steps(8)
    g.yaw = 0.35
    steps(40)
    const smoke = a.zones.find((z) => z.kind === 'cloud')
    const curve = smoke?.mesh.position.x
    g.keys.clear()
    steps(290)
    g.action('KeyC')
    steps(42)
    g.action('KeyC')
    return { early, window, distance, needed, height, curve, c: a.stock.c, host: g.dm.me.stock.c }
  })
  console.log('Jett', jets)
  assert.ok(
    !jets.early &&
      jets.window === 7.5 &&
      Math.abs(jets.distance - 11) < 0.01 &&
      !jets.needed &&
      Math.abs(jets.height - 5) < 0.02 &&
      jets.curve < -1 &&
      jets.c === 0 &&
      jets.host === 0,
  )
  const neon = await run(() => {
    testAgent(1)
    const a = g.power
    g.action('KeyE')
    steps(128 * 16)
    const empty = a.energy
    steps(128 * 60)
    const full = a.energy
    g.keys.add('KeyW')
    g.action('KeyE')
    steps(96)
    const onGround = g.speed
    g.action('Space')
    steps(8)
    const air = g.speed
    testAgent(1)
    g.pitch = -1.43
    g.action('KeyQ')
    steps(80)
    const before = a.shock
    steps(70)
    const after = a.shock
    testAgent(1)
    g.action('KeyX')
    steps(128)
    for (const r of g.rivals) r.shield = 20
    g.fire = true
    steps(128)
    const shots = g.stats.shots
    g.fire = false
    steps(130)
    const refill = a.ammo
    a.credit(true, 4)
    return { empty, full, onGround, air, before, after, shots, refill, ult: a.ult }
  })
  console.log('Neon', neon)
  assert.ok(neon.empty < 0.001 && neon.full > 99.99 && neon.onGround > 9.1 && neon.air <= 6.39)
  assert.ok(!neon.before && neon.after > 2 && neon.shots === 20 && neon.refill >= 29 && neon.ult === 10)
  const result = await run(() => {
    testAgent(0)
    g.action('KeyX')
    steps(135)
    g.action('Digit2')
    steps(130)
    const off = !g.power.ult && !g.dm.me.wielding
    g.action('KeyX')
    steps(67)
    const on = !!g.power.ult && g.dm.me.wielding
    g.rivals[0].pos.set(0, 1.63, 10)
    g.power.action('AltFire')
    return { off, on, ammo: g.power.ammo, live: !!g.power.ult, blades: g.dm.me.blades }
  })
  assert.deepEqual(result, { off: true, on: true, ammo: 0, live: false, blades: 0 })
  assert.deepEqual(errors, [])
  console.log('PASS charges, sprint, hang time, slide, energy, stun, beam and blade refresh rules')
} finally {
  await b.close()
}
