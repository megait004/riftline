import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ headless: true,
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const url = process.env.INPUT_URL || pathToFileURL(resolve('test-results/simulation.html')).href
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    const original = Element.prototype.requestPointerLock
    window.attempts = []
    window.moves = 0
    window.rawEvents = 0
    window.rejectRaw = false
    Element.prototype.requestPointerLock = function (options) {
      const raw = !!options?.unadjustedMovement
      attempts.push(raw)
      if (raw && rejectRaw) {
        setTimeout(() => document.dispatchEvent(new Event('pointerlockerror')), 0)
        return Promise.reject(new DOMException('Test fallback', 'NotSupportedError'))
      }
      return original.call(this, options)
    }
    window.addEventListener('pointerrawupdate', (e) => {
      if (e.movementX && document.pointerLockElement) rawEvents++
    })
    window.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement) moves += e.movementX
    })
  })
  await page.goto(url)
  const locked = () =>
    page.waitForFunction(() => document.pointerLockElement?.id === 'gl', null, { timeout: 5000 })
  await page.click('#start')
  await locked()
  await page.keyboard.press('F3')
  await page.waitForTimeout(450)
  const base = await page.evaluate(() => {
    moves = 0
    return window.inspectMatch?.().game.yaw
  })
  for (let i = 0; i < 7; i++) await page.mouse.move(i % 2 ? 480 : 704, 356, { steps: 16 })
  await page.waitForTimeout(600)
  const result = await page.evaluate(() => {
    const g = window.inspectMatch?.().game
    return {
      attempts,
      rawEvents,
      moves,
      readout: document.getElementById('perf').textContent,
      yaw: g?.yaw,
      camera: g?.camera.rotation.y,
    }
  })
  console.log('Chrome', result)
  assert.equal(result.attempts[0], true)
  assert.match(result.readout, /FPS.*TICK.*(RAW|LOCK)/)
  assert.match(result.readout, /p50.*p95/)
  if (result.rawEvents) assert.match(result.readout, /pointerrawupdate/)
  assert.ok(Math.abs(result.moves) > 10)
  if (base !== undefined) {
    assert.ok(
      Math.abs(result.yaw - base + result.moves * 0.0022) < 1e-5,
      'real mouse deltas must be applied once',
    )
    assert.equal(result.camera, result.yaw)
    const [yaw, after, shot, kickSide] = await page.evaluate(() => {
      const g = window.inspectMatch().game
      const yaw = g.yaw
      const event = new PointerEvent('pointerrawupdate', { pointerType: 'mouse', movementX: 19 })
      Object.defineProperty(event, 'getCoalescedEvents', {
        value: () => [
          { movementX: 7, movementY: 0 },
          { movementX: 12, movementY: 0, timeStamp: event.timeStamp },
        ],
      })
      window.dispatchEvent(event)
      window.dispatchEvent(new MouseEvent('mousemove', { movementX: 19 }))
      const before = g.stats.shots
      document.getElementById('gl').dispatchEvent(new MouseEvent('mousedown', { button: 0 }))
      window.dispatchEvent(new MouseEvent('mouseup', { button: 0 }))
      return [yaw, g.camera.rotation.y, g.stats.shots - before, g.kickSide]
    })
    assert.ok(
      Math.abs(after - yaw + 19 * 0.0022 + kickSide) < 1e-5,
      'shot must use current input before the next render',
    )
    assert.equal(shot, 1)
  }
  await page.screenshot({ path: resolve('test-results/input.png') })
  await page.keyboard.press('p')
  await page.evaluate(() => {
    attempts = []
    rejectRaw = true
  })
  await page.click('#resume')
  await locked()
  assert.deepEqual(await page.evaluate(() => attempts), [true, false])
  await page.waitForFunction(() => document.querySelector('#perf').textContent.includes('LOCK'))
  await page.keyboard.press('p')
  await page.click('#pause [data-open="settings"]')
  await page.selectOption('#raw', '0')
  await page.evaluate(() => {
    attempts = []
  })
  await page.click('#close')
  await page.click('#resume')
  await locked()
  await page.mouse.move(333, 345, { steps: 6 })
  await page.waitForFunction(() => document.querySelector('#perf').textContent.includes('LOCK · mousemove'))
  assert.deepEqual(await page.evaluate(() => attempts), [false])
  assert.deepEqual(errors, [])
  console.log('PASS pointer lock, fallback and system mouse')
} finally {
  await browser.close()
}
