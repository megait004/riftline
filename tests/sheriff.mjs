import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { spray, settleSheriff } from '../src/spray.js'
const frames = readFileSync('Sheriff-frames.csv', 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((l) => l.split(','))
const shots = frames.filter((row) => row[9]).map((row) => +row[0])
assert.equal(frames.length, 1260)
assert.deepEqual(shots, [170, 209, 247, 433, 453, 474])
const px = (n) => (Math.tan(n) * 360) / Math.tan(Math.PI / 5)
let peak = spray(1, 0)[1]
for (let i = 0; i <= 23; i++) {
  const observed = shots
    .slice(0, 3)
    .map((j) => +frames[j + i][6] - frames[j - 1][6])
    .sort((a, b) => a - b)[1]
  assert.ok(Math.abs(px(peak) - observed) < 0.05)
  peak = settleSheriff(peak, (i + 1) / 60, 1 / 60)
}
let last = 0,
  kick = 0
const rapid = shots.slice(3).map((i) => Math.round(((i - shots[3]) * 128) / 60)),
  peaks = []
for (let i = 0; i < 180; i++) {
  kick = settleSheriff(kick, (i - last) / 128, 1 / 128)
  if (rapid.includes(i)) {
    last = i
    kick += spray(1, 0, 0, 0, kick)[1]
    peaks.push(px(kick))
    assert.ok(Math.abs(px(kick) - frames[shots[2 + peaks.length]][6]) < 1.01)
  }
}
assert.equal(kick, 0)
console.log('PASS Sheriff recovery and rapid peaks at 128 Hz', peaks)
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  const expected = {}
  for (const k of ['shot', 'draw', 'reload', 'inspect']) {
    const b = readFileSync('Sheriff-' + k + '.wav')
    const pcm = new Int16Array(b.buffer, b.byteOffset + 44, (b.length - 44) / 2)
    expected[k] = pcm.reduce((h, s) => (Math.imul(h, 31) + s) | 0, 0)
  }
  await page.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (fn, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(fn, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
    window.sounds = []
    for (const method of ['start', 'stop']) {
      const proto = AudioBufferSourceNode.prototype,
        fn = proto[method]
      proto[method] = function (...args) {
        if (this.buffer && [0.628, 0.8, 2.25, 8.55].includes(this.buffer.duration))
          sounds.push([
            method,
            this.buffer.getChannelData(0).reduce((h, v) => (Math.imul(h, 31) + Math.round(v * 32768)) | 0, 0),
            this.playbackRate.value,
          ])
        return fn.apply(this, args)
      }
    }
  })
  await page.goto(pathToFileURL('test-results/simulation.html').href)
  const result = await page.evaluate(() => {
    document.getElementById('start').click()
    const g = inspectMatch().game,
      m = g.models[1]
    const advance = (n) => {
      for (let i = 0; i < n; i++) g.update(1 / 128)
      g.poseWeapon()
    }
    g.action('Digit2')
    advance(128)
    g.shoot()
    advance(56)
    const settled = g.kick
    g.action('KeyR')
    advance(69)
    const cases = m.cases.visible && m.cases.count === 6
    g.action('Digit3')
    advance(36)
    const ammo = g.ammo[1].mag
    g.action('Digit2')
    advance(128)
    g.action('KeyY')
    advance(42)
    const spin = m.streak.visible && m.joint.rotation.x
    advance(456)
    const five = m.cases.visible && m.cases.count === 5
    advance(46)
    const loaded = m.cases.count === 6 && m.cases.visible && !m.loader.visible && g.ammo[1].mag === 5
    g.shoot()
    advance(2)
    const stop = !g.inspectGun && m.joint.rotation.x === 0 && !m.streak.visible && !m.cases.visible
    g.action('KeyR')
    advance(128)
    const loader = m.loader.visible && m.cases.count === 6 && g.ammo[1].mag === 4
    g.options.sheriffSkin = 1
    advance(5)
    const classic = m.classic.body.visible && !m.west.body.visible && m.barrel.rotation.x < -1
    return { sounds, settled, cases, ammo, spin, stop, classic, five, loaded, loader }
  })
  assert.ok(result.cases && result.stop && result.classic && result.spin)
  assert.ok(result.five && result.loaded && result.loader, JSON.stringify(result))
  assert.equal(result.ammo, 5)
  assert.equal(result.settled, 0)
  for (const h of Object.values(expected))
    assert.ok(
      result.sounds.some(
        ([op, value, rate]) => op === 'start' && value === h && rate === (h === expected.inspect ? 1.25 : 1),
      ),
    )
  for (const h of [expected.reload, expected.inspect])
    assert.ok(result.sounds.some(([op, value]) => op === 'stop' && value === h))
  // Use real keyboard events, including Y during the one-second draw.
  for (const [skin, reduced] of [
    [0, 0],
    [1, 0],
    [2, 0],
    [2, 1],
  ]) {
    await page.evaluate(
      ([skin, reduced]) => {
        const g = inspectMatch().game
        g.options.sheriffSkin = skin
        g.options.reduced = reduced
        g.start()
      },
      [skin, reduced],
    )
    await page.keyboard.press('2')
    await page.keyboard.press('y')
    const pose = await page.evaluate(() => {
      const g = inspectMatch().game,
        model = g.models[1]
      const advance = (n) => {
        for (let i = 0; i < n; i++) g.update(1 / 128)
        g.poseWeapon()
      }
      advance(118)
      const queued = g.inspectPending && g.inspectGun === 0
      advance(43)
      const start = model.joint.rotation.x
      advance(17)
      const end = model.joint.rotation.x
      g.shoot()
      advance(1)
      return [queued, start, end, g.ammo[1].mag, g.inspectGun, model.joint.rotation.x]
    })
    assert.ok(pose[0] && Math.abs(pose[1] - pose[2]) > 0.1, JSON.stringify(pose))
    assert.deepEqual(pose.slice(3), [5, 0, 0])
  }
  console.log('PASS 2 → Y, actual rotation and fire interruption across three Sheriff finishes')
  const inspect = await page.evaluate(() => {
    const g = inspectMatch().game
    g.options.reduced = 0
    g.start()
    g.action('Digit2')
    const step = () => {
      g.update(1 / 128)
      g.poseWeapon()
    }
    for (let i = 0; i < 130; i++) step()
    g.action('KeyY')
    let angle = 0,
      total = 0,
      count = 0
    while (g.inspectGun > 0 && count < 1000) {
      step()
      const next = g.models[1].joint.rotation.x
      if (count < 466) total += Math.abs(next - angle)
      angle = next
      count++
    }
    return [total / (2 * Math.PI), count / 128, g.ammo[1].mag]
  })
  assert.ok(Math.abs(inspect[0] - 19) < 0.001 && Math.abs(inspect[1] - 6.84) < 1 / 128)
  assert.equal(inspect[2], 6)
  console.log('PASS Sheriff inspect total turns, seconds and rounds', inspect)
  assert.deepEqual(errors, [])
  console.log('PASS four Sheriff WAVs, cylinder, interrupted reload and inspect, Arcane switch')
} finally {
  await browser.close()
}
