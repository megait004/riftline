import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    window.logInspect = []
    const proto = AudioBufferSourceNode.prototype
    for (const method of ['start', 'stop']) {
      const orig = proto[method]
      proto[method] = function (...args) {
        if ((this.buffer?.duration > 4.7 && this.buffer.duration < 5.1) || this.buffer?.duration === 8.55)
          logInspect.push([method, this.buffer.duration])
        return orig.apply(this, args)
      }
    }
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await page.goto(process.env.INPUT_URL || pathToFileURL(resolve('test-results/simulation.html')).href)
  await page.click('#start')
  const press = (k) => page.keyboard.press(k)
  await press('y')
  await page.waitForFunction(() => logInspect.length > 0, null, { timeout: 5000 })
  await press('y')
  await page.waitForTimeout(60)
  const events = () => page.evaluate(() => logInspect.map((e) => e[0]))
  assert.deepEqual(await events(), ['start'])
  await press('2')
  await page.waitForTimeout(1150)
  await press('y')
  await page.waitForTimeout(90)
  await page.mouse.click(680, 350)
  await press('3')
  await page.waitForTimeout(420)
  await press('y')
  await page.waitForTimeout(150)
  assert.deepEqual(await events(), ['start', 'stop', 'start', 'stop'])
  assert.deepEqual(await page.evaluate(() => logInspect.slice(2, 4).map((x) => x[1])), [8.55, 8.55])
  await press('b')
  await page.click('#arsenal [data-slot="3"]')
  await page.waitForTimeout(670)
  await press('y')
  await page.waitForTimeout(100)
  await press('p')
  assert.deepEqual(await events(), ['start', 'stop', 'start', 'stop', 'start', 'stop'])
  assert.deepEqual(errors, [])
  console.log(
    'PASS Gaia, pistol, Operator, repeated Y, knife, swap, shoot, pause',
    await page.evaluate(() => logInspect),
  )
} finally {
  await browser.close()
}
