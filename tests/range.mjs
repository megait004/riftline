import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const b = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  await p.waitForTimeout(320)
  await p.click('#practice')
  await p.waitForSelector('#hud:not([hidden])')
  await p.waitForTimeout(420)
  const run = (fn) => p.evaluate(fn)
  await run(() => {
    window.g = inspectMatch().game
    window.tick = (n) => {
      for (let i = 0; i < Math.round(n * 128); i++) g.update(1 / 128)
      g.render()
    }
  })
  await p.screenshot({ path: 'test-results/range.png' })

  const boot = await run(() => ({
    mode: !!g.dm.practice,
    targets: g.rivals.length,
    hp: g.rivals.map((r) => r.hp),
    panel: !document.getElementById('range').hidden,
    board: getComputedStyle(document.getElementById('dmScore')).display,
    ammo: [g.ammo[0].mag, g.ammo[0].reserve],
    metrics: [g.dm.metrics.received, g.dm.metrics.rtt],
    parts: window.riftline.hitboxes(1).map((b) => b.part),
    missing: [window.riftline.hitboxes(99), window.riftline.visible(99)],
  }))
  assert.deepEqual(boot, {
    mode: true,
    targets: 4,
    hp: [100, 100, 100, 100],
    panel: true,
    board: 'none',
    ammo: [25, 50],
    metrics: [0, 0],
    parts: ['head', 'body', 'leg'],
    missing: [null, false],
  })

  const hits = await run(() => {
    const t = g.rivals[0]
    const aim = (drop) => {
      t.pos.set(0, 1.63, 9)
      t.m.root.position.set(0, 0, 9)
      g.yaw = 0
      g.pitch = drop
      g.syncCamera()
    }
    g.ammo[0].mag = 25
    aim(0)
    g.shoot()
    tick(0.11)
    const head = [t.hp, g.stats.shots, g.stats.hits, g.stats.head]
    tick(0.7)
    const reset = [t.hp, t.m.root.visible]
    aim(-0.06)
    const body = []
    for (let i = 0; i < 3; i++) {
      g.shoot()
      tick(0.11)
      body.push(t.hp)
    }
    const dead = [t.hp, t.wait > 0]
    tick(0.7)
    return {
      head,
      reset,
      body,
      dead,
      back: [t.hp, t.m.root.visible, t.pos.x, t.pos.z],
      stats: [g.dm.stats.hits, g.dm.stats.head, g.dm.stats.best],
    }
  })
  assert.deepEqual(hits.head, [0, 1, 1, 1])
  assert.deepEqual(hits.reset, [100, true])
  assert.deepEqual(hits.body, [60, 20, 0])
  assert.deepEqual(hits.dead, [0, true])
  assert.deepEqual(hits.back, [100, true, -14, 15])
  assert.deepEqual(hits.stats, [4, 1, 4])

  const error = await run(() => {
    const t = g.rivals[0]
    t.hp = 100
    t.pos.set(0, 1.63, 9)
    g.yaw = g.pitch = 0
    g.movePenalty = g.moveError = 0
    g.shotDelay = 0
    g.syncCamera()
    g.shoot()
    const still = [g.lastCone > 0, g.lastMove]
    g.keys.add('KeyW')
    tick(0.25)
    g.shotDelay = 0
    g.shoot()
    const moving = [g.lastCone, +g.lastMove.toFixed(2)]
    g.keys.delete('KeyW')
    const c = document.getElementById('rangeError').getContext('2d')
    const pixels = c.getImageData(0, 0, c.canvas.width, c.canvas.height).data
    let painted = 0
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i]) painted++
    return { still, moving, painted, shots: g.dm.errors.length }
  })
  assert.equal(error.still[1], 0, 'standing shots carry no movement error: ' + JSON.stringify(error.still))
  assert.equal(error.still[0], true)
  assert.ok(error.moving[1] > 1, 'walking must add movement error: ' + JSON.stringify(error.moving))
  assert.ok(error.painted > 20, 'the shooting-error strip paints bars: ' + error.painted)

  const spray = await run(() => {
    const sample = () => {
      Object.assign(g, {
        kick: 0,
        kickSide: 0,
        shotCount: 0,
        recoilTime: 10,
        gun: 0,
        spread: 0,
        aim: 0,
        crouch: 0,
      })
      g.yaw = 0
      g.pitch = 0.05
      g.syncCamera()
      const seq = []
      for (let i = 0; i < 25; i++) {
        tick(0.11)
        g.shoot()
        seq.push([+g.kick.toFixed(4), +g.kickSide.toFixed(4)])
      }
      return seq
    }
    const first = sample()
    const second = sample()
    tick(0.2)
    g.dm.draw()
    const canvas = document.getElementById('rangePattern').getContext('2d')
    const pixels = canvas.getImageData(0, 0, 180, 180).data
    let drawn = 0
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i]) drawn++
    return { first, second, drawn, shots: g.stats.shots }
  })
  assert.deepEqual(spray.first, spray.second)
  assert.ok(spray.first.some(([k, s]) => k > 0.004 && s !== 0))
  assert.ok(spray.drawn > 40)
  assert.ok(spray.shots >= 50)

  await p.keyboard.press('p')
  await p.waitForSelector('#pause')
  await p.click('#exit')
  await p.waitForSelector('#home:not([hidden])')
  const after = await run(() => ({
    dm: inspectMatch().game.dm,
    panel: document.getElementById('range').hidden,
    rivals: inspectMatch().game.rivals.length,
  }))
  assert.deepEqual(after, { dm: null, panel: true, rivals: 0 })
  assert.deepEqual(errors, [])
  console.log('PASS practice range, dummy respawn, deterministic spray and exit')
} finally {
  await b.close()
}
