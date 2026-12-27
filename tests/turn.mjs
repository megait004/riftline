import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ headless: true,
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  for (const mode of [1, 2]) {
    const page = await browser.newPage({ viewport: { width: 1920, height: 919 } })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    // Replay the same paired events in both modes. Native Playwright mouse warps
    // under pointer lock are platform-dependent. This measures correctness only.
    await page.addInitScript(() => {
      for (const name of ['pointerrawupdate', 'mousemove'])
        window.addEventListener(
          name,
          (e) => {
            if (e.isTrusted) e.stopImmediatePropagation()
          },
          true,
        )
    })
    await page.goto(process.env.INPUT_URL || pathToFileURL(resolve('test-results/simulation.html')).href)
    await page.click('[data-open="settings"]')
    await page.selectOption('#raw', String(mode))
    await page.click('#close')
    await page.click('[data-agent="1"]')
    await page.click('#start')
    await page.waitForFunction(() => document.pointerLockElement)
    await page.keyboard.press('e')
    await page.keyboard.down('w')
    await page.waitForTimeout(320)
    await page.keyboard.up('w')
    if (!process.env.INPUT_URL)
      assert.ok(await page.evaluate(() => inspectMatch().game.boost > 0 && inspectMatch().game.agent === 1))
    await page.waitForTimeout(400)
    await page.evaluate(() => {
      window.turn = 0
      window.addEventListener('mousemove', (e) => {
        if (document.pointerLockElement) turn += e.movementX
      })
      const g = window.inspectMatch?.().game
      if (g) {
        g.yaw = g.pitch = 0
        g.p.set(0, 1.63, 19)
        g.warm = 30
      }
    })
    const before = await page.evaluate(() => {
      devMode('reset')
      window.turn = 0
      return window.inspectMatch?.().game.yaw
    })
    await page.evaluate(async () => {
      for (let n = 0; n < 7; n++) {
        const dx = n === 0 ? 300 : n % 2 ? -600 : 600
        for (let j = 1; j <= 18; j++) {
          await new Promise(requestAnimationFrame)
          const movementX = Math.floor((dx * j) / 18) - Math.floor((dx * (j - 1)) / 18)
          window.dispatchEvent(new PointerEvent('pointerrawupdate', { pointerType: 'mouse', movementX }))
          window.dispatchEvent(new MouseEvent('mousemove', { movementX }))
        }
      }
    })
    await page.waitForTimeout(110)
    const info = await page.evaluate(() => ({ r: devMode(), turn, yaw: window.inspectMatch?.().game.yaw }))
    const { r, turn, yaw } = info
    console.log(
      JSON.stringify({
        mode,
        source: r.mouse.source,
        turn,
        fps: r.fps,
        tick: r.ticksPerSecond,
        samples: r.mouse.fastTurnSubmitMs?.n,
        gpu: r.gpuMs?.p50,
        tri: r.triangles.p50,
        calls: r.drawCalls.p50,
      }),
    )
    assert.equal(r.mouse.path, mode)
    assert.match(r.mouse.source, mode === 1 ? /pointerrawupdate/ : /mousemove/)
    assert.ok(r.mouse.fastTurnSubmitMs?.n > 12)
    if (before != null) {
      assert.ok(Math.abs(yaw - before + turn * 0.0022) < 0.0001)
      assert.equal(turn, 300)
    }
    await page.keyboard.press('p')
    await page.waitForTimeout(120)
    await page.close()
    assert.deepEqual(errors, [])
  }
} finally {
  await browser.close()
}
