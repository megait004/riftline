import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  const err = []
  p.on('pageerror', (e) => {
    err.push(String(e))
    console.log(e)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') err.push(m.text())
  })
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  const run = (f) => p.evaluate(f)
  const img = (s) => p.screenshot({ path: 'test-results/dm-' + s + '.png' })
  await run(() => document.getElementById('deathmatch').click())
  await p.evaluate(() => document.fonts.ready)
  await img('home')
  await run(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    window.ticks = (n) => {
      for (let i = 0; i < n && !g.end; i++) g.update(1 / 128)
      g.render()
    }
    ticks(10)
  })
  await p.waitForTimeout(500)
  await run(() => g.render())
  await img('spawn')
  assert.deepEqual(await run(() => [g.bots.length, Math.ceil(g.time), g.dm.players.length]), [7, 540, 8])
  const details = await run(() => {
    g.action('KeyX')
    g.action('KeyF')
    g.action('KeyE')
    if (g.nade.fuse || g.dash || g.power.ult) throw Error('abilities enabled')
    g.selectPrimary(3)
    g.action('Digit2')
    g.action('Digit1')
    if (g.gun !== 3) throw Error('bad primary')
    g.hp = 20
    g.armor = 0
    g.dm.drop(g.p)
    ticks(1)
    const healed = [g.hp, g.armor]
    g.hp = 0
    g.dm.kill(g.bots[0], g.dm.me)
    ticks(100)
    return { healed, waiting: g.dm.wait > 0, dead: g.dm.me.deaths }
  })
  console.log(details)
  assert.deepEqual(details, { healed: [100, 50], waiting: true, dead: 1 })
  await img('dead')
  await run(() => ticks(95))
  assert.deepEqual(await run(() => [g.hp, g.armor, g.gun, g.dm.me.shield > 0]), [100, 50, 3, true])
  await run(() => {
    g.bots[2].hp = 0
    g.confirmHit(g.bots[2], false, g.bots[2].pos.clone(), 6)
    ticks(204)
  })
  assert.ok(await run(() => g.bots[2].hp > 0 && g.dm.me.kills === 1))
  await run(() => ticks(128 * 32))
  console.log('live scores', await run(() => g.dm.standings.map((b) => [b.kills, b.deaths])))
  assert.ok(await run(() => g.bots.reduce((n, b) => n + b.deaths, 0) > 1))
  await p.keyboard.down('Tab')
  await img('score')
  assert.ok(await p.isVisible('#dmBoard'))
  await p.keyboard.up('Tab')
  assert.ok(!(await p.isVisible('#dmBoard')))
  await run(() => {
    g.stats.shots = 60
    g.dm.me.kills = g.stats.kills = 39
    const b = g.bots.find((b) => b.hp > 0)
    b.hp = 0
    g.confirmHit(b, true, b.pos.clone(), 6)
    for (let i = 0; i < 282 && inspectMatch().phase === 'live'; i++) g.update(1 / 128)
  })
  await img('win')
  assert.deepEqual(await run(() => [inspectMatch().phase, g.dm.won, g.dm.me.kills]), ['done', true, 40])
  await run(() => document.getElementById('replay').click())
  assert.deepEqual(await run(() => [g.gun, g.dm.me.kills, g.dm.me.deaths, g.time]), [3, 0, 0, 540])
  await run(() => {
    g.bots[3].kills = 15
    g.time = 0.001
    ticks(2)
  })
  assert.ok(await run(() => g.end > 0 && !g.dm.won))
  await run(() => {
    g.start()
    g.render()
  })
  assert.deepEqual(await run(() => [g.bots.length, !!g.dm, g.time, g.gun]), [4, false, 75, 3])
  assert.deepEqual(err, [])
  console.log('PASS DM respawn, health, free-for-all, rank, victory, replay, timeout, round reset')
} finally {
  await browser.close()
}
