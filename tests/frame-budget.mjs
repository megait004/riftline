// Offscreen throughput test. No display sync, dummy frames, AI or network;
// every sample renders the complete scene and weapon. Include GPU drain.
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ headless: true,
  channel: 'chrome',
  args: ['--enable-unsafe-swiftshader', '--disable-frame-rate-limit', '--disable-gpu-vsync'],
})
try {
  const names = process.argv.slice(2)
  for (const name of names.length ? names : ['simulation']) {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (e) => {
      if (e.type() === 'error') errors.push(e.text().slice(0, 200))
    })
    await page.addInitScript(() => {
      let seed = 98482
      Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
      localStorage.setItem('riftline.settings', JSON.stringify({ quality: 1, muted: true }))
      HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
      window.requestAnimationFrame = () => 0
      const timer = window.setInterval
      window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
    })
    await page.goto(pathToFileURL(resolve('test-results/' + name + '.html')).href)
    await page.evaluate(() => {
      document.getElementById('start').click()
      window.g = inspectMatch().game
      g.render()
    })
    await page.waitForTimeout(600)
    const data = await page.evaluate(async () => {
      const gl = g.renderer.getContext(),
        ext = gl.getExtension('WEBGL_debug_renderer_info')
      const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown'
      const pix = new Uint8Array(4)
      function drain() {
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pix)
      }
      const frames = 360
      function draw(i) {
        const t = (i / frames) * Math.PI * 2
        g.yaw = 1.61 * Math.sin(t)
        g.pitch = 0.15 * Math.sin(t * 2)
        if (Math.floor((i * 128) / 300) !== Math.floor(((i - 1) * 128) / 300)) g.update(1 / 128)
        g.syncCamera()
        g.render()
      }
      for (let i = 0; i < 60; i++) draw(i * 6)
      drain()
      const runs = []
      for (let j = 0; j < 3; j++) {
        let calls = 0,
          triangles = 0
        const start = performance.now()
        for (let i = 0; i < frames; i++) {
          draw(i)
          const stats = g.renderer.info.render
          calls += stats.calls
          triangles += stats.triangles
          if (i % 30 === 29) drain()
        }
        const elapsed = performance.now() - start
        runs.push({
          ms: +(elapsed / frames).toFixed(3),
          fps: Math.round((frames * 1000) / elapsed),
          calls: +(calls / frames).toFixed(1),
          triangles: Math.round(triangles / frames),
        })
        await new Promise((r) => setTimeout(r, 40))
      }
      return {
        gpu,
        width: gl.drawingBufferWidth,
        height: gl.drawingBufferHeight,
        shadows: g.renderer.shadowMap.enabled,
        rivals: g.rivals.length,
        runs,
      }
    })
    assert.equal(data.width, 1920)
    assert.equal(data.height, 1080)
    assert.equal(data.shadows, true)
    assert.deepEqual(errors, [])
    console.log(JSON.stringify({ name, ...data }))
    await page.close()
  }
} finally {
  await browser.close()
}
