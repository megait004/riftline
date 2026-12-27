import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { floorAt, walk, elevation, blocks } from '../src/arena.js'
import { Vector3 } from 'three'
import { receive } from '../src/replication.js'
const approx = (a, b) => assert.ok(Math.abs(a - b) < 0.002, a + ' vs ' + b)
for (const item of blocks.filter((b) => ['box', 'cargo'].includes(b.kind))) {
  const top = item.box.max.y
  approx(floorAt(item.x, item.z), top)
  approx(floorAt(item.x, item.z, top - 0.1), elevation(item.z))
}
const wall = new Vector3(0, 7, 18)
walk(wall, 0, 16, 0.39, 6)
assert.ok(wall.z < 23)
const remote = { life: 1, hp: 100, received: -1, frames: [], next: 0, buffers: [new Float32Array(8)] }
const dm = { me: {}, epoch: 2, room: { host: true }, byId: new Map([[1, remote]]) }
receive(dm, 1, new Float32Array([2, 1, 1, 9.405, 1, 0, 0, 0, 1, 0]))
assert.equal(remote.received, 1)
console.log('PASS crate heights, perimeter and elevated 128 Hz peer motion')
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 200))
  })
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (fn, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(fn, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL('test-results/simulation.html').href)
  await p.evaluate(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    window.steps = (n) => {
      for (let i = 0; i < n; i++) g.update(1 / 128)
    }
    window.place = (x, z, y = 0) => {
      g.start()
      g.ground = y
      g.p.set(x, 1.63 + y, z)
      g.syncCamera()
    }
  })
  await p.waitForTimeout(510)
  const result = await p.evaluate(() => {
    place(14.5, 9.25)
    g.action('KeyE')
    steps(130)
    g.action('KeyE')
    steps(58)
    const stopped = g.p.z
    place(14.5, 9.25)
    g.action('KeyE')
    steps(130)
    g.action('KeyQ')
    steps(32)
    g.action('KeyE')
    const dash = g.dash
    steps(58)
    const crossed = g.p.z
    const high = g.p.y
    place(4.43, 16)
    g.keys.add('KeyW')
    g.action('KeyQ')
    steps(94)
    g.keys.clear()
    steps(160)
    const landed = [g.p.z, g.jump, g.p.y]
    g.action('Space')
    steps(25)
    const hop = g.p.y
    steps(105)
    g.keys.add('KeyS')
    steps(82)
    const falling = [g.p.z, g.jump, g.p.y]
    steps(77)
    const back = g.p.y
    return { stopped, dash, crossed, high, landed, hop, falling, back }
  })
  console.log('Jett', result)
  assert.ok(result.stopped > 6 && result.dash > 0 && result.crossed < 0 && result.high > 5)
  approx(result.landed[1], 0)
  approx(result.landed[2], 3.6)
  assert.ok(result.hop > 4 && result.falling[1] > 0)
  approx(result.back, 1.63)
  const smoke = await p.evaluate(() => {
    place(0, 19)
    const target = g.rivals[0]
    for (const r of g.rivals) r.m.root.visible = false
    target.m.root.position.set(0, 0, 14)
    target.pos.set(0, 1.63, 14)
    target.shield = 0
    g.camera.updateMatrixWorld()
    const gl = g.renderer.getContext(),
      w = gl.drawingBufferWidth,
      h = gl.drawingBufferHeight
    const a = new Uint8Array(w * h * 4),
      b = new Uint8Array(a.length)
    window.difference = () => {
      const draw = (enabled, pixels) => {
        target.m.root.visible = enabled
        g.render()
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
      }
      draw(false, a)
      draw(true, b)
      let changed = 0
      for (let i = 0; i < a.length; i += 4)
        if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) changed++
      return changed
    }
    const clear = difference()
    const orb = g.power.zone('smoke', g.p.clone().set(0, 1.63, 14.7), 2.5)
    g.power.update(0.65)
    const concealed = difference(),
      visible = window.riftline.visible(target.id)
    const shot = g.trace(g.p, g.camera.getWorldDirection(g.p.clone()), [target]).target === target
    return { clear, concealed, visible, shot }
  })
  console.log('outside', smoke)
  await p.screenshot({ path: 'test-results/opaque-cloud.png' })
  assert.ok(smoke.clear > 1000 && smoke.concealed === 0 && !smoke.visible && smoke.shot)
  const interior = await p.evaluate(() => {
    const saved = g.power.snapshot()
    g.power.reset()
    g.power.restore(saved)
    g.p.z = 15.4
    g.syncCamera()
    return { pixels: difference(), inside: g.power.inSmoke(g.p), draws: g.renderer.info.render.calls }
  })
  await p.screenshot({ path: 'test-results/inside-cloud.png' })
  assert.ok(interior.inside && !interior.pixels)
  const after = await p.evaluate(() => {
    g.p.z = 19
    g.syncCamera()
    g.power.update(1.86)
    return { pixels: difference(), visible: window.riftline.visible(g.rivals[0].id) }
  })
  assert.ok(after.pixels > 1000 && after.visible)
  assert.deepEqual(errors, [])
  console.log('PASS inside, restored and expired smoke, depth and projectile tests', interior, after)
} finally {
  await browser.close()
}
