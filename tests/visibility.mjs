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
    g.render()
  })
  await page.waitForTimeout(530)
  const result = await page.evaluate(() => {
    const r = g.renderer,
      gl = r.getContext(),
      w = gl.drawingBufferWidth,
      h = gl.drawingBufferHeight
    const a = new Uint8Array(w * h * 4),
      b = new Uint8Array(w * h * 4)
    const draw = (flag) => {
      r.info.reset()
      if (flag) g.visibility.draw(r, g.scene, g.camera, g.rivals)
      else r.render(g.scene, g.camera)
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, flag ? b : a)
      return r.info.render.triangles
    }
    const out = { frames: 0, full: 0, trimmed: 0, diff: 0, worst: 0 }
    for (const [x, y, z] of [
      [0, 1.63, 19],
      [0, 2.305, 0],
      [-13, 1.63, 18],
      [14.5, 4.385, 4.45],
      [0.1, 6.6, -6],
      [17, 1.63, -16],
      [-19, 1.12, 3],
      [0, 1.63, -19],
    ]) {
      for (let i = 0; i < 8; i++) {
        g.p.set(x, y, z)
        g.yaw = (i * Math.PI) / 4
        g.pitch = 0.31 * Math.sin(i)
        g.syncCamera()
        out.full += draw(false)
        out.trimmed += draw(true)
        let diff = 0
        for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) diff++
        out.frames++
        out.diff += diff
        out.worst = Math.max(out.worst, diff)
      }
    }
    return out
  })
  console.log('Visibility vs full scene', result)
  assert.ok(result.trimmed < result.full * 0.85)
  assert.equal(result.diff, 0)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
