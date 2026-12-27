import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ headless: true,
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  p.on('console', (m) => {
    if (m.type() === 'warning') console.log(m.text().slice(0, 120))
  })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.goto(process.env.INPUT_URL || pathToFileURL(resolve('test-results/simulation.html')).href)
  assert.ok(await p.evaluate(() => window.devMode().status))
  await p.click('#start')
  await p.waitForTimeout(550)
  await p.mouse.move(850, 390, { steps: 42 })
  await p.mouse.down()
  await p.waitForTimeout(480)
  await p.mouse.up()
  await p.waitForTimeout(1300)
  await p.keyboard.press('p')
  const first = await p.evaluate(() => window.devMode())
  console.log(JSON.stringify({ ...first, worstFrames: first.worstFrames.slice(0, 1) }))
  assert.equal(first.mode, 'deathmatch-online')
  assert.equal(first.version, 3)
  assert.deepEqual(first.device.viewport, [1920, 1080])
  assert.ok(first.device.scale >= 0.76 && first.device.scale <= 1)
  // Integrated GPUs default to quality 3, which caps the drawing buffer by both
  // the device-pixel-ratio limit and the megapixel budget.
  const cap = [0.7, 1, 1.65, 0.86][first.device.quality]
  const budget = [0.92, 2.2, 4.3, 1.45][first.device.quality] * 1e6
  const base = Math.min(1, cap, Math.sqrt(budget / (1920 * 1080)))
  assert.ok(Math.abs(first.device.width - Math.floor(1920 * base * first.device.scale)) <= 1)
  assert.ok(first.frameMs.n >= 30)
  assert.ok(first.vsyncMs >= 6 && first.vsyncMs <= 34)
  assert.ok(first.overBudget >= first.over33ms, 'every 33 ms miss also misses the refresh budget')
  assert.ok(first.ticksPerSecond > 120 && first.ticksPerSecond < 135)
  assert.ok(first.mouse.latestMoveToSubmitMs.n > 0)
  assert.ok(first.mouse.clickToSubmitMs.n > 0)
  assert.ok(first.triangles.p50 > first.worldTriangles.p50)
  assert.ok(first.drawCalls.p50 > 0)
  assert.ok(first.worstFrames.length === 5)
  assert.ok(first.net)
  assert.doesNotMatch(JSON.stringify(first), /https?:|#join|candidate:|sdp|192\.168\./)
  await p.waitForTimeout(400)
  assert.equal((await p.evaluate(() => devMode())).frames, first.frames)
  await p.click('#pause [data-open="settings"]')
  await p.selectOption('#quality', '3')
  await p.click('#close')
  await p.click('#resume')
  await p.waitForTimeout(400)
  // The sample window only restarts on an actual quality change; integrated
  // GPUs already start at 3, so reset it explicitly before measuring.
  await p.evaluate(() => devMode('reset'))
  await p.waitForTimeout(600)
  await p.keyboard.press('p')
  const fast = await p.evaluate(() => devMode())
  assert.equal(fast.device.quality, 3)
  assert.ok(fast.device.width < 1920)
  assert.ok(fast.seconds < 2)
  await p.evaluate(() => devMode('reset'))
  assert.ok((await p.evaluate(() => devMode())).status)
  // The report must name the mode it measured, not always say deathmatch.
  await p.click('#pause [data-open="settings"]')
  await p.click('#close')
  await p.click('#exit')
  await p.waitForSelector('#start')
  await p.click('#practice')
  await p.waitForTimeout(700)
  assert.equal(await p.evaluate(() => devMode().mode), 'practice')
  assert.deepEqual(errors, [])
  console.log('PASS diagnostics, pause, reset, graphics switch')
} finally {
  await browser.close()
}
