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
    console.log(e)
  })
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    // Deterministic aim for scripted shots, independent of host cursor movement.
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await page.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  const click = (id) => page.evaluate((id) => document.getElementById(id).click(), id)
  const image = (name) => page.screenshot({ path: resolve('test-results', name + '.png') })
  await click('start')
  await page.evaluate(() => {
    const g = window.inspectMatch().game
    window.tick = (n) => {
      for (let i = 0; i < n; i++) g.update(1 / 60)
      g.render()
    }
    g.bots[0].m.root.position.z = g.bots[0].pos.z = 14
    g.render()
  })
  await image('detail')
  for (const i of [0, 1]) {
    await page.evaluate((i) => {
      const g = window.inspectMatch().game
      g.gun = i
      g.aim = 1
      g.syncCamera()
      g.render()
    }, i)
    await image('ads' + i)
    await page.evaluate((i) => {
      const g = window.inspectMatch().game
      g.aim = 0
      g.ammo[i].mag -= 5
      g.action('KeyR')
      g.syncCamera()
      g.render()
      window.reload = g.reload
    }, i)
    for (const t of [0, 0.238, 0.345, 0.512, 0.64, 0.84, 0.93]) {
      await page.evaluate((t) => {
        const g = window.inspectMatch().game
        g.reload = window.reload * (1 - t)
        g.render()
      }, t)
      await image('reload' + i + '-' + Math.round(t * 100))
    }
    assert.deepEqual(
      await page.evaluate((i) => {
        const g = window.inspectMatch().game
        window.tick(10)
        return [g.ammo[i].mag, g.ammo[i].reserve]
      }, i),
      i ? [12, 31] : [25, 70],
    )
  }
  const flash = await page.evaluate(() => {
    const g = window.inspectMatch().game
    const random = Math.random
    const results = []
    for (const roll of [0, 0.999]) {
      g.start()
      const b = g.bots[0]
      b.pos.z = -4
      Math.random = () => roll
      g.action('KeyF')
      g.action('KeyF')
      window.tick(60)
      results.push([
        g.nade.charges,
        b.blinded > 0,
        !!b.turning,
        b.hasSight,
        Math.cos(b.m.root.rotation.y) < 0,
        b.m.dazed.visible,
      ])
      window.tick(240)
      if (b.blinded || b.turning) throw Error('No recovery')
    }
    Math.random = random
    g.start()
    const b = g.bots[0]
    b.pos.set(-8, 1.58, 7)
    g.nade.shell.position.set(-8, 1.58, 14)
    g.nade.pop()
    results.push([g.nade.charges, b.blinded])
    g.start()
    return results
  })
  console.log('Bot reaction', flash)
  assert.deepEqual(flash, [
    [1, false, true, false, true, false],
    [1, true, false, false, false, true],
    [2, 0],
  ])
  const utility = await page.evaluate(() => {
    const g = window.inspectMatch().game
    g.start()
    g.p.set(-8, 1.63, 14.6)
    g.action('KeyF')
    window.tick(7)
    const bounced = g.nade.velocity.z > 0
    window.tick(105)
    g.action('KeyF')
    window.tick(115)
    const empty = !g.nade.cast() && g.nade.charges === 0
    g.round()
    g.ammo[0].mag = 10
    g.action('KeyR')
    window.tick(18)
    const locked = !g.nade.cast()
    g.action('KeyV')
    window.tick(120)
    const cancelled = g.ammo[0].mag === 10 && g.ammo[0].reserve === 75
    g.start()
    return { bounced, empty, locked, cancelled }
  })
  assert.deepEqual(utility, { bounced: true, empty: true, locked: true, cancelled: true })
  const feedback = await page.evaluate(() => {
    const g = window.inspectMatch().game
    g.shoot()
    window.tick(1)
    const visible = g.models[0].flash.visible
    window.tick(20)
    const hidden = !g.models[0].flash.visible
    g.yaw = 0.64
    g.syncCamera()
    g.shoot()
    window.tick(10)
    return [visible, hidden, g.effects.scars.count, g.stats.kills]
  })
  assert.deepEqual(feedback, [true, true, 1, 1])
  await image('wall')
  await page.evaluate(() => {
    const g = window.inspectMatch().game
    g.start()
    g.action('Digit3')
    g.warm = 5
    window.tick(30)
  })
  await image('knife')
  assert.deepEqual(
    await page.evaluate(() => {
      const g = window.inspectMatch().game
      const b = g.bots[0]
      const cut = (z) => {
        b.pos.set(0, 1.58, z)
        g.shotDelay = 0
        g.shoot()
        return b.hp
      }
      const values = [cut(13), cut(17.6)]
      window.tick(7)
      values.push(cut(17.6))
      return values
    }),
    [100, 25, -50],
  )
  await image('swipe')
  await page.evaluate(() => {
    const g = window.inspectMatch().game
    g.action('KeyV')
    window.tick(24)
  })
  await image('reward')
  const rate = await page.evaluate(() => {
    const g = window.inspectMatch().game
    return [30, 60, 90, 120, 144, 240].map((fps) => {
      g.start()
      g.pitch = 1
      g.syncCamera()
      g.fire = true
      g.shoot()
      let elapsed = 0
      while (g.ammo[0].mag && elapsed < 4000) {
        let frame = 1 / fps
        while (frame > 1e-9) {
          const dt = Math.min(frame, 1 / 60)
          g.move(dt)
          frame -= dt
        }
        elapsed += 1000 / fps
      }
      return [fps, Math.round(elapsed)]
    })
  })
  console.log('FPS vs ms to last round', rate)
  for (const [fps, ms] of rate) assert.ok(ms >= 2496 && ms < 2497 + 1000 / fps)
  assert.deepEqual(errors, [])
  console.log('PASS reload, dodge, blind, cover, recovery, muzzle flash, impact.')
} finally {
  await browser.close()
}
