import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const browser = await chromium.launch({
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(String(e))
    console.error(e)
  })
  await page.addInitScript(() => {
    const raf = window.requestAnimationFrame
    window.requestAnimationFrame = (fn) => (fn.name === 'frame' ? 0 : raf(fn))
    let seed = 381654
    Math.random = () => {
      seed = (1664525 * seed + 1013904223) >>> 0
      return seed / 4294967296
    }
  })
  await page.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  await page.click('#audio')
  await page.click('[data-d="1"]')
  await page.click('#start')
  const test = await page.evaluate(() => {
    const g = window.inspectMatch().game
    const advance = (t) => {
      for (let i = 0; i < t * 60; i++) g.update(1 / 60)
    }
    g.round()
    g.shoot()
    const first = g.stats.head
    const initial = g.bots.filter((b) => b.hp > 0).length
    advance(1)
    const after = g.bots[0].death
    g.round()
    // Stationary player aims through the left building with a bot behind it.
    const b = g.bots[0]
    b.pos.set(-5.8, 1.58, 7)
    g.yaw = Math.atan2(5.8, 12)
    g.syncCamera()
    g.shoot()
    const protectedHP = b.hp
    g.round()
    g.keys.add('KeyS')
    g.action('KeyE')
    advance(0.3)
    const wall = g.p.z
    g.round()
    g.time = 0.01
    advance(0.1)
    const timeout = g.losses
    advance(3)
    const reset = [g.time > 74, g.hp, g.armor, g.ammo[0].mag]
    g.start()
    const spotted = []
    for (let i = 0; i < 20 * 60; i++) {
      g.update(1 / 60)
      if (i % 60 === 0)
        spotted.push([
          i / 60,
          g.hp + g.armor,
          ...g.bots.map((b) => [b.pos.x.toFixed(1), b.pos.z.toFixed(1), b.hasSight].join(',')),
        ])
      if (g.end) break
    }
    g.render()
    return { first, initial, after, protectedHP, wall, timeout, reset, spotted }
  })
  console.log('Idle damage / sightings', test.spotted.at(-1))
  assert.ok(test.spotted.some((x) => x[1] < 150))
  assert.equal(test.first, 1)
  assert.equal(test.initial, 3)
  assert.ok(test.after > 0.8)
  assert.equal(test.protectedHP, 100)
  assert.ok(test.wall < 23 && test.wall > 22)
  assert.equal(test.timeout, 1)
  assert.deepEqual(test.reset, [true, 100, 50, 25])
  const play = async (shoot) =>
    page.evaluate((shoot) => {
      const { game: g } = window.inspectMatch()
      g.start()
      for (let i = 0; i < 9 * 80 * 60 && window.inspectMatch().phase === 'live'; i++) {
        g.update(1 / 60)
        if (!g.end && shoot && !g.shotDelay) {
          const b = g.bots.find((b) => b.hasSight && b.hp > 0)
          if (b) {
            g.yaw = Math.atan2(g.p.x - b.pos.x, g.p.z - b.pos.z)
            g.pitch = 0
            g.syncCamera()
            g.shoot()
          }
        }
      }
      g.render()
      return {
        wins: g.wins,
        losses: g.losses,
        session: g.stats,
        stats: window.inspectMatch().stats,
        phase: window.inspectMatch().phase,
      }
    }, shoot)
  const won = await play(true)
  console.log(won)
  assert.equal(won.phase, 'done')
  assert.equal(won.wins, 5)
  assert.ok(won.session.kills >= 20)
  await page.screenshot({ path: 'test-results/win.png' })
  await page.click('#replay')
  const lost = await play(false)
  console.log(lost)
  assert.equal(lost.phase, 'done')
  assert.equal(lost.losses, 5)
  assert.equal(lost.stats.played, 2)
  assert.equal(lost.stats.won, 1)
  await page.click('#back')
  await page.click('[data-open="stats"]')
  await page.screenshot({ path: 'test-results/stats.png' })
  assert.deepEqual(errors, [])
  console.log('PASS headshot, cover, wall, timeout, reset, bot attacks, match win, replay, loss, scores.')
} finally {
  await browser.close()
}
