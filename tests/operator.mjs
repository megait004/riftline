import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const browser = await chromium.launch({
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.log(e)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
    window.shots = []
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer?.sampleRate === 32000 && this.buffer.duration > 2) shots.push(this.buffer.duration)
      return start.apply(this, args)
    }
  })
  await page.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  const run = (fn) => page.evaluate(fn)
  const image = (name) => page.screenshot({ path: 'test-results/op-' + name + '.png' })
  await run(() => document.getElementById('start').click())
  await page.waitForTimeout(650)
  await page.keyboard.press('b')
  await run(() => document.querySelector('#arsenal [data-slot="3"]').click())
  const model = await run(() => {
    window.g = inspectMatch().game
    window.viewCost = () => {
      let calls, tri
      g.render({
        renderStart() {},
        hud() {},
        drawnPose() {},
        world(info) {
          calls = info.calls
          tri = info.triangles
        },
      })
      const info = g.renderer.info.render
      return { calls: info.calls - calls, triangles: info.triangles - tri }
    }
    window.still = (n) => {
      for (let i = 0; i < n; i++) {
        g.recoilTime += 1 / 128
        g.move(1 / 128)
      }
      g.render()
    }
    const bot = g.rivals[0]
    bot.pos.set(0, 1.58, 9)
    bot.m.root.position.set(0, 0, 9)
    still(55)
    let triangles = 0,
      meshes = 0
    g.models[3].root.traverseVisible((m) => {
      if (m.isMesh) {
        triangles += m.geometry.index.count / 3
        meshes++
      }
    })
    return { gun: g.gun, mag: g.ammo[3].mag, triangles, meshes }
  })
  console.log(model)
  assert.ok(model.gun === 3 && model.mag === 5 && model.triangles < 2100 && model.meshes <= 3)
  await image('hip')
  const hip = await run(() => viewCost())
  await page.keyboard.press('y')
  await run(() => still(130))
  await image('inspect')
  await run(() => {
    g.zoom = true
    g.pitch = -0.044
    still(52)
  })
  await image('zoom')
  const zoom = await run(() => viewCost())
  assert.deepEqual(zoom, { calls: 0, triangles: 0 })
  assert.ok(await run(() => g.camera.fov < 24 && !document.getElementById('scope').hidden && !g.inspectGun))
  const shot = await run(() => {
    g.shoot()
    g.zoom = false
    still(108)
    return {
      hp: g.rivals[0].hp,
      mag: g.ammo[3].mag,
      shots,
      bolt: g.models[3].bolt.position.z,
      feed: document.getElementById('feed').textContent,
    }
  })
  await image('bolt')
  console.log(shot)
  assert.ok(
    shot.hp <= 0 &&
      shot.mag === 5 &&
      shot.shots.length === 1 &&
      shot.bolt > 0.08 &&
      shot.feed.includes('OPERATOR'),
  )
  await run(() => {
    g.action('Digit2')
    still(46)
    g.action('KeyV')
    still(43)
  })
  assert.ok(await run(() => g.gun === 3 && g.shotDelay > 0))
  await run(() => {
    still(65)
    g.ammo[3].mag = 4
    g.action('KeyR')
    still(104)
  })
  await image('reload')
  await run(() => still(265))
  assert.deepEqual(await run(() => g.ammo[3]), { mag: 5, reserve: 9 })
  const gaia = await run(() => {
    g.selectPrimary(0)
    still(65)
    return viewCost()
  })
  console.log('Viewmodel including hands', { hip, zoom, gaia })
  assert.ok(hip.triangles < 9000 && hip.triangles < gaia.triangles)
  assert.deepEqual(errors, [])
  console.log('PASS Operator')
} finally {
  await browser.close()
}
