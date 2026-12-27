import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const b = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await b.newPage()
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  const run = (fn) => p.evaluate(fn)
  await run(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    window.dm = g.dm
    window.tick = (n) => {
      for (let i = 0; i < n; i++) g.update(1 / 128)
      g.render()
    }
    window.hit = (s, t, hp) =>
      dm.applyHit({ attacker: s, victim: t, hp, gun: 0, part: 'body', pos: [0, 1, 14], kit: 1 })
  })
  const life = await run(() => {
    g.selectPrimary(3)
    hit(1, 0, 0)
    g.action('KeyE')
    g.shoot()
    tick(191)
    const dead = [g.hp, dm.me.deaths, g.stats.shots, g.dash, dm.players[1].kills]
    tick(2)
    const restored = [g.hp, g.armor, g.gun, dm.me.shield > 0]
    hit(1, 0, 49)
    dm.drop(0, g.p.x, g.p.z, 6)
    tick(2)
    const heal = [g.hp, g.armor]
    return { dead, restored, heal }
  })
  assert.deepEqual(life, { dead: [0, 1, 0, 0, 1], restored: [100, 50, 3, true], heal: [100, 50] })
  const test = await run(() => {
    const r = g.rivals[0]
    const old = r.life
    hit(0, r.id, 0)
    tick(205)
    dm.receive(r.id, new Float32Array([dm.epoch, 432, 0, 1.63, 16, 0, 0, 0, old, 0]))
    const stale = r.received
    const prior = dm.players.length
    dm.depart(r.id)
    for (let i = 10; i < 16; i++) dm.join(i, { agent: 0, name: 'Player ' + i, primary: 0 })
    const max = dm.players.length
    dm.me.kills = g.stats.kills = 39
    g.stats.shots = 53
    hit(0, 2, 0)
    return { stale, prior, max, finished: dm.finished, won: dm.won, score: dm.me.kills }
  })
  assert.deepEqual(test, { stale: -1, prior: 5, max: 8, finished: true, won: true, score: 40 })
  await run(() => tick(269))
  assert.equal(await run(() => inspectMatch().phase), 'done')
  await run(() => {
    document.getElementById('replay').click()
    window.dm = g.dm
    dm.players[1].kills = 3
    g.time = 0.001
    tick(1)
  })
  assert.ok(await run(() => dm.finished && !dm.won))
  assert.deepEqual(errors, [])
  console.log('PASS FFA death, spawn, healing, stale packets, room cap, 40 kills and timeout')
} finally {
  await b.close()
}
