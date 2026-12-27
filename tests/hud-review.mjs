// Snapshot each ability from the same idle pose for the local frame viewer.
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

const browser = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (fn, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(fn, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await page.goto(pathToFileURL('test-results/simulation.html').href)
  await page.evaluate(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    window.step = (t) => {
      for (let i = 0; i < Math.round(t * 128); i++) g.update(1 / 128)
      g.render()
    }
  })
  await page.waitForTimeout(440)
  for (const [agent, action] of [
    [0, 'hud'],
    [0, 'C'],
    [0, 'Q'],
    [0, 'E'],
    [0, 'X'],
    [1, 'hud'],
    [1, 'C'],
    [1, 'Q'],
    [1, 'E'],
    [1, 'X'],
  ]) {
    await page.evaluate(
      ([id, key]) => {
        g.options.agent = id
        g.start()
        step(2.1)
        if (key === 'hud') {
          if (id) {
            g.hp = 34
            g.armor = 0
            g.power.stock.q = 0
            g.power.stock.points = 3
            g.power.energy = 78
            g.ammo[0].mag = 20
            g.dm.applyHit({ attacker: 1, victim: 2, hp: 0, gun: 0, part: 'head', pos: [0, 1, 14], kit: 1 })
          }
        } else {
          if (key === 'C' && !id) {
            g.pitch = -0.105
            g.keys.add('KeyC')
          }
          if (key === 'Q' && id) g.pitch = -0.18
          g.action('Key' + key)
          if (key === 'E' && !id) {
            step(1.05)
            g.action('KeyE')
          }
          if (key === 'X' && id) {
            step(1.07)
            g.shoot()
          }
          step((id ? { C: 1.2, Q: 0.85, E: 1.05, X: 0.026 } : { C: 0.2, Q: 0.12, E: 0.11, X: 1.1 })[key])
        }
        g.render()
      },
      [agent, action],
    )
    await page.waitForTimeout(165)
    await page.screenshot({ path: 'test-results/compare-' + agent + '-' + action + '.png' })
  }
  assert.deepEqual(errors, [])
  console.log('PASS HUD and eight skill previews')
} finally {
  await browser.close()
}
