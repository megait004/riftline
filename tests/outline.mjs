import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const browser = await chromium.launch({ headless: true,
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await page.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  await page.evaluate(() => document.getElementById('start').click())
  await page.waitForFunction(() => window.inspectMatch().game?.ready, undefined, { polling: 50 })
  await page.evaluate(async () => {
    await document.fonts.ready
    const g = window.inspectMatch().game
    for (const [i, b] of g.rivals.entries()) {
      b.m.root.visible = i < 2
      b.m.root.position.set(i ? 0.58 : -0.58, 0, 16.75)
      b.m.root.rotation.y = i ? -0.5 : 0.43
    }
    g.pitch = -0.27
    g.syncCamera()
    g.render()
  })
  await page.screenshot({ path: 'test-results/outline.png' })
  const result = await page.evaluate(() => {
    const g = window.inspectMatch().game
    const gl = g.renderer.getContext()
    const a = g.rivals[0],
      b = g.rivals[1]
    const setting = document.getElementById('outline')
    function draw(style) {
      if (style != null) {
        setting.value = String(style)
        setting.dispatchEvent(new Event('input'))
      }
      g.render()
      const w = gl.drawingBufferWidth,
        h = gl.drawingBufferHeight
      const pixels = new Uint8Array(w * h * 4)
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
      let purple = 0,
        red = 0,
        yellow = 0
      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i],
          g = pixels[i + 1],
          b = pixels[i + 2]
        if (r >= 235 && g < 65 && b > 248) purple++
        if (r >= 250 && g < 60 && b >= 72 && b < 82) red++
        if (r >= 250 && g > 231 && g < 243 && b < 75) yellow++
      }
      return { purple, red, yellow, calls: g.renderer.info.render.calls }
    }
    const near = draw(),
      off = draw(0)
    b.m.root.visible = false
    a.m.select(1)
    a.m.legs[0].rotation.x = 0.48
    a.m.legs[1].rotation.x = -0.48
    const red = draw(2),
      yellow = draw(3)
    a.m.root.position.set(0, 0, -8.8)
    g.pitch = -0.02
    g.syncCamera()
    const far = draw(1)
    a.hp = 0
    const dead = draw()
    a.hp = 100
    a.m.root.position.set(-6.7, 0.675, 7)
    g.yaw = Math.atan2(6.7, 12)
    g.syncCamera()
    const hidden = draw()
    return { near, off, red, yellow, far, dead, hidden }
  })
  console.log(result)
  assert.deepEqual(errors, [])
  assert.ok(result.near.purple > 900 && result.off.purple === 0)
  assert.equal(result.near.calls - result.off.calls, 2)
  assert.ok(result.red.red > 500 && result.yellow.yellow > 500)
  assert.ok(result.far.purple > 12)
  assert.equal(result.dead.purple, 0)
  assert.equal(result.hidden.purple, 0)
} finally {
  await browser.close()
}
