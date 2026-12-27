import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const browser = await chromium.launch({ headless: true,
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const names = process.argv.slice(2)
  if (!names.length) names.push('simulation')
  for (const name of names) {
    const width = Number(process.env.WIDTH || 1920),
      height = (width * 9) / 16
    const quality = Number(process.env.QUALITY || 1)
    const page = await browser.newPage({ viewport: { width, height } })
    page.on('pageerror', (e) => console.error(e))
    await page.addInitScript((q) => {
      let seed = 98482
      Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
      localStorage.setItem('riftline.settings', JSON.stringify({ quality: q, muted: true }))
    }, quality)
    await page.goto(pathToFileURL(resolve('test-results/' + name + '.html')).href)
    const out = await page.evaluate(async () => {
      const t = performance.now()
      document.getElementById('start').click()
      const g = window.inspectMatch().game,
        init = performance.now() - t,
        r = g.renderer
      g.warm = 100
      const gl = r.getContext(),
        timer = !!gl.getExtension('EXT_disjoint_timer_query_webgl2')
      r.info.autoReset = false
      let v = [],
        row = {},
        start = 0
      const now = () => performance.now()
      function measure(obj, key, label) {
        const old = obj[key].bind(obj)
        obj[key] = (...args) => {
          const ts = now(),
            result = old(...args)
          let field = label || key
          if (key === 'render' && obj === r) field = args[0] === g.scene ? 'world' : 'hands'
          row[field] = (row[field] || 0) + now() - ts
          return result
        }
      }
      measure(g, 'update')
      measure(g, 'pose')
      measure(g, 'hud')
      measure(r, 'render')
      measure(g, 'render')
      const distribution = {}
      for (const [label, scene] of [
        ['world', g.scene],
        ['view', g.view],
      ]) {
        const a = []
        for (let obj of scene.children) {
          let tri = 0,
            n = 0
          obj.traverseVisible((m) => {
            if (m.isMesh) {
              const geometry = m.geometry
              // Ground-view index ranges share the same static vertex data.
              tri +=
                Math.min(
                  geometry.drawRange.count,
                  geometry.index?.count ?? geometry.attributes.position.count,
                ) / 3
              n++
            }
          })
          if (tri) a.push([tri, n])
        }
        distribution[label] = a.sort((a, b) => b[0] - a[0]).slice(0, 9)
      }
      await new Promise((done) => {
        let previous = 0
        function loop() {
          const n = now()
          if (!previous) start = n + 800
          if (previous > start)
            v.push({ ...row, dt: n - previous, calls: r.info.render.calls, tri: r.info.render.triangles })
          previous = n
          if (n - start > 4500) return done()
          row = {}
          r.info.reset()
          const f = (n - start) / 1000
          g.yaw = 1.61 * Math.sin(f * 2.2)
          g.pitch = 0.15 * Math.sin(f * 3)
          requestAnimationFrame(loop)
        }
        requestAnimationFrame(loop)
      })
      // Queue the first click directly after a frame and include the following draw.
      const firstClickMs = await new Promise((done) => {
        const canvas = document.getElementById('gl')
        const clickAt = now()
        canvas.dispatchEvent(new MouseEvent('mousedown', { button: 0 }))
        window.dispatchEvent(new MouseEvent('mouseup', { button: 0 }))
        requestAnimationFrame(() => done(+(now() - clickAt).toFixed(2)))
      })
      const q = (arr, k) => arr[Math.floor(arr.length * k)]
      const values = {}
      for (const key of ['dt', 'update', 'hud', 'pose', 'world', 'hands', 'render', 'calls', 'tri']) {
        const arr = v.map((o) => o[key] || 0).sort((a, b) => a - b)
        values[key] = [0.5, 0.95, 0.99].map((k) => +q(arr, k).toFixed(2))
      }
      return {
        init: Math.round(init),
        firstClickMs,
        timer,
        distribution,
        frames: v.length,
        fps: Math.round((v.length * 1000) / v.reduce((s, o) => s + o.dt, 0)),
        values,
      }
    })
    console.log(JSON.stringify({ name, width, quality, ...out }))
    await page.close()
  }
} finally {
  await browser.close()
}
