import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  const errors = []
  p.on('pageerror', (e) => {
    console.log(e.message.slice(0, 200))
    errors.push(e.message)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text().slice(0, 230))
      console.log(errors.at(-1))
    }
  })
  await p.addInitScript(() => {
    window.casts = []
    const source = AudioBufferSourceNode.prototype,
      begin = source.start
    source.start = function (...args) {
      if (this.buffer?.sampleRate === 24000)
        casts.push(
          this.buffer.getChannelData(0).reduce((h, n) => (Math.imul(h, 31) + Math.round(n * 32768)) | 0, 0),
        )
      return begin.apply(this, args)
    }
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  const image = async (name) => p.screenshot({ path: 'test-results/' + name + '.png' })
  await p.waitForTimeout(380)
  await image('agents')
  const click = (sel) => p.evaluate((sel) => document.querySelector(sel).click(), sel)
  await click('[data-agent="1"] img')
  await click('#start')
  await p.waitForTimeout(310)
  const run = (fn) => p.evaluate(fn)
  await run(() => {
    window.g = inspectMatch().game
    window.tick = (t) => {
      for (let i = 0; i < Math.round(t * 128); i++) g.update(1 / 128)
      g.render()
    }
    window.act = (key, t) => {
      g.action(key)
      tick(t)
    }
    g.warm = 60
    act('KeyC', 1.05)
  })
  await image('lane')
  const bar = () =>
    run(() => {
      const center = (el) => {
        const r = el.getBoundingClientRect()
        return [
          Math.round(((r.x + r.width / 2) * 1280) / innerWidth),
          Math.round(((r.y + r.height / 2) * 720) / innerHeight),
        ]
      }
      return {
        icons: [...document.querySelectorAll('#agentSkill img')].map(center),
        labels: [...document.querySelectorAll('#agentSkill kbd')].map((k) => k.textContent),
        spent: document.querySelectorAll('#agentSkill .spent').length,
        energy: !document.getElementById('skillGauge').hidden,
        obsolete: document.querySelectorAll('#utility,#rush,#nades,#dazzle,[data-key="KeyF"]').length,
      }
    })
  const layout = await bar()
  assert.deepEqual(layout.labels, ['C', 'Q', 'E', 'X'])
  assert.equal(layout.obsolete, 0)
  assert.ok(layout.energy && layout.spent === 1)
  layout.icons.forEach(([x, y], i) => assert.ok(Math.abs(x - (527 + i * 75)) <= 3 && Math.abs(y - 671) <= 3))
  console.log('PASS HUD layout', layout.icons)
  assert.deepEqual(await run(() => [g.agent, g.power.zones.length]), [1, 2])
  await run(() => act('KeyE', 0.75))
  await image('sprint')
  assert.ok(
    await run(() => {
      g.keys.add('KeyW')
      g.power.action('AltFire')
      tick(0.08)
      return g.dash && g.crouch > 0.5
    }),
  )
  await run(() => {
    g.keys.clear()
    tick(0.55)
    g.pitch = -0.25
    act('KeyQ', 0.48)
  })
  await image('relay')
  assert.ok(await run(() => g.power.zones.some((z) => z.kind === 'stun')))
  await run(() => {
    g.start()
    act('KeyX', 1.05)
    g.rivals[0].pos.set(0, 1.58, 12)
    g.shoot()
    tick(0.018)
  })
  await image('beam')
  assert.ok(await run(() => g.rivals[0].hp < 100 && g.power.ammo === 39))
  await run(() => {
    g.options.agent = 0
    g.start()
    g.pitch = -0.6
    g.rivals[0].pos.set(0, 1.63, -9)
    act('KeyC', 1.05)
  })
  await image('cloud')
  assert.ok(await run(() => g.power.blocks(g.p, g.rivals[0].pos)))
  await run(() => act('KeyQ', 0.29))
  assert.ok(await run(() => g.jump > 1))
  await run(() => {
    g.start()
    act('KeyX', 1.06)
  })
  await image('knives')
  assert.equal((await bar()).energy, false)
  assert.ok(await run(() => g.power.blades.every((b) => b.visible)))
  assert.ok(
    await run(() => {
      g.rivals[0].pos.set(0, 1.58, 12)
      g.shoot()
      tick(0.27)
      return g.rivals[0].hp <= 0 && g.power.ammo === 5
    }),
  )
  assert.ok(
    await run(() => {
      g.power.action('AltFire')
      return !g.power.ult
    }),
  )
  await run(() => {
    g.start()
    g.warm = 60
    act('Digit3', 0.23)
  })
  assert.ok(await run(() => g.models[2].hinge.rotation.z < -2))
  await image('draw')
  await run(() => tick(0.22))
  await image('draw2')
  await run(() => tick(0.8))
  assert.equal(await run(() => Math.abs(g.models[2].hinge.rotation.z)), 0)
  await image('prime')
  await run(() => act('KeyY', 0.66))
  await image('inspect')
  await run(() => tick(1.62))
  await image('inspect2')
  const maxSlip = await run(() => {
    const m = g.models[2],
      pin = m.steel.position.clone(),
      point = pin.clone()
    const backup = g.inspectKnife
    let max = 0
    for (let i = 0; i <= 256; i++) {
      g.inspectKnife = 4.08 * (1 - i / 256)
      g.pose()
      m.steel.localToWorld(pin.set(-0.022, 0.098, 0))
      m.hands.grip.getWorldPosition(point)
      max = Math.max(max, pin.distanceTo(point))
    }
    g.inspectKnife = backup
    return max
  })
  assert.ok(maxSlip < 1e-6)
  await run(() => {
    g.rivals[0].pos.set(0, 1.58, 17.8)
    g.power.action('AltFire')
    tick(0.2)
  })
  await image('heavy')
  assert.ok(await run(() => g.rivals[0].hp <= 0 && !g.inspectKnife))
  await run(() => {
    g.start()
    act('KeyE', 1.05)
    act('KeyE', 0.15)
  })
  await image('hud-dash')
  const played = await run(() => window.casts)
  for (const name of ['cloud', 'lift', 'dash', 'blades', 'knife', 'volley']) {
    const buf = readFileSync('assets/jett-' + name + '.wav')
    const hash = new Int16Array(buf.buffer, buf.byteOffset + 44, (buf.length - 44) / 2).reduce(
      (h, n) => (Math.imul(h, 31) + n) | 0,
      0,
    )
    assert.ok(played.includes(hash), 'Missing Jett ' + name)
  }
  console.log('PASS Jett six clips')
  assert.deepEqual(errors, [])
  console.log('PASS agent cards, abilities, occlusion, slide, electric beam, blades, Prime')
} finally {
  await browser.close()
}
