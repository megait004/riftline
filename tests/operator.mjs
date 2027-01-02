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
    window.stoppedShots = []
    const stop = AudioBufferSourceNode.prototype.stop
    AudioBufferSourceNode.prototype.stop = function (...args) {
      if (this.buffer?.sampleRate === 32000 && this.buffer.duration > 2)
        stoppedShots.push(shots.indexOf(this))
      return stop.apply(this, args)
    }
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer?.sampleRate === 32000 && this.buffer.duration > 2) shots.push(this)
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
    still(193)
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
  // Thân Operator thật (dữ liệu game) là 5 082 tam giác, nặng hơn bản dựng tay trước đây.
  assert.ok(model.gun === 3 && model.mag === 5 && model.triangles < 8000 && model.meshes <= 6)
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
  assert.ok(
    await run(
      () =>
        Math.abs(g.camera.fov - 23.876441232708228) < 0.2 && !document.getElementById('scope').hidden && !g.inspectGun,
    ),
  )
  await page.keyboard.press('z')
  await run(() => still(22))
  assert.ok(
    await run(
      () =>
        Math.abs(g.camera.fov - 11.6734104677448) < 0.2 &&
        document.getElementById('zoomLabel').textContent.includes('5×'),
    ),
  )
  await image('zoom5')
  const shot = await run(() => {
    g.shoot()
    g.zoom = false
    still(108)
    return {
      hp: g.rivals[0].hp,
      mag: g.ammo[3].mag,
      shots: shots.map((s) => s.buffer.duration),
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
    still(100)
    g.ammo[3].mag = 4
    g.action('KeyR')
    still(149)
  })
  await image('reload')
  await run(() => still(330))
  assert.deepEqual(await run(() => g.ammo[3]), { mag: 5, reserve: 9 })
  // Test the actual knife shortcut and quick-return paths before and during the bolt stroke.
  for (const [ticks, back] of [
    [8, '1'],
    [96, 'v'],
  ]) {
    await page.evaluate((ticks) => {
      g.start()
      g.pitch = 0.55
      g.syncCamera()
      window.stepOP = (n) => {
        for (let i = 0; i < n; i++) g.update(1 / 128)
        g.render()
      }
      window.startCasings = g.effects.cas
      window.firstShot = shots.length
      g.shoot()
      stepOP(ticks)
    }, ticks)
    if (ticks === 96) assert.ok(await run(() => g.models[3].bolt.rotation.z > 0.9))
    await page.keyboard.press('3')
    await run(() => stepOP(3))
    await page.keyboard.press(back)
    const result = await run(() => {
      const original = g.grasp
      let maxRack = 0,
        maxBolt = 0
      g.grasp = (...args) => {
        maxRack = Math.max(maxRack, args[4])
        original(...args)
      }
      g.zoom = true
      for (let i = 0; i < 80; i++) {
        g.update(1 / 128)
        g.pose()
        const bolt = g.models[3].bolt
        maxBolt = Math.max(maxBolt, Math.abs(bolt.rotation.z), Math.abs(bolt.position.z))
      }
      g.grasp = original
      g.render()
      g.shoot()
      return {
        gun: g.gun,
        scoped: g.aim > 0.82,
        maxRack,
        maxBolt,
        casings: g.effects.cas - startCasings,
        stopped: stoppedShots.includes(firstShot),
        shots: shots.length - firstShot,
        mag: g.ammo[3].mag,
        cooldown: g.opDelay > 0,
      }
    })
    console.log('Knife return', back, result)
    assert.deepEqual(result, {
      gun: 3,
      scoped: true,
      maxRack: 0,
      maxBolt: 0,
      casings: 0,
      stopped: false,
      shots: 1,
      mag: 4,
      cooldown: true,
    })
    assert.deepEqual(
      await run(() => {
        stepOP(200)
        g.shoot()
        return [shots.length - firstShot, g.ammo[3].mag, g.effects.cas - startCasings]
      }),
      [2, 3, 0],
    )
  }
  const gaia = await run(() => {
    g.selectPrimary(0)
    still(135)
    return viewCost()
  })
  console.log('Viewmodel including hands', { hip, zoom, gaia })
  // Thân súng thật (Operator 5 082 tam giác, Vandal 7 817) cộng tay: ngân sách mới.
  assert.ok(hip.triangles < 14000 && hip.triangles < gaia.triangles)
  // Drawing a knife, local or remote, must never cut a shot that is still ringing.
  const isolated = await run(() => {
    const [a, b] = g.rivals
    const offset = shots.length
    const shot = { op: 'shot', gun: 6, end: [0, 1, 10] }
    g.dm.play(a, shot)
    g.dm.play(b, shot)
    g.dm.play(a, { op: 'equip', gun: 2 })
    return [stoppedShots.includes(offset), stoppedShots.includes(offset + 1)]
  })
  assert.deepEqual(isolated, [false, false])
  assert.deepEqual(errors, [])
  console.log('PASS Operator')
} finally {
  await browser.close()
}
