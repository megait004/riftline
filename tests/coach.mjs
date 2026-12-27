import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await b.newPage()
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  const run = (fn) => p.evaluate(fn)
  await run(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    window.r = g.dm.players[1]
    window.aimAt = (part = 'head') => {
      const box = window.riftline.hitboxes(r.id).find((b) => b.part === part)
      const dx = box.center[0] - g.p.x,
        dy = box.center[1] - g.p.y,
        dz = box.center[2] - g.p.z
      return { yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)) }
    }
    window.events = []
    for (const name of ['shot', 'flash']) window.riftline.on(name, (e) => events.push({ name, e }))
    r.pos.set(g.p.x + 1.2, g.p.y, g.p.z - 1.5)
    r.m.root.position.set(r.pos.x, 0, r.pos.z)
    g.syncCamera()
  })

  const bhop = await run(() => {
    let hops = 0,
      air = false
    for (let i = 0; i < 40; i++) {
      window.riftline.input.press('Space', { ticks: 6 })
      for (let t = 0; t < 7; t++) {
        g.update(1 / 128)
        const now = g.jump > 0.001
        if (now && !air) hops++
        air = now
      }
    }
    return { hops, keys: [...g.keys] }
  })
  assert.ok(bhop.hops >= 2, 'Space taps every 55 ms must keep the dummy hopping: ' + bhop.hops)
  assert.deepEqual(bhop.keys, [])

  const strafe = await run(() => {
    const start = g.p.x
    window.riftline.input.hold('KeyA', true)
    for (let i = 0; i < 19; i++) g.update(1 / 128)
    window.riftline.input.hold('KeyA', false)
    const left = g.p.x
    window.riftline.input.hold('KeyD', true)
    for (let i = 0; i < 19; i++) g.update(1 / 128)
    window.riftline.input.hold('KeyD', false)
    return { start, left, right: g.p.x, keys: [...g.keys] }
  })
  assert.ok(strafe.left < strafe.start - 0.05, 'holding A must strafe left: ' + JSON.stringify(strafe))
  assert.ok(strafe.right > strafe.left + 0.2, 'holding D must reverse the strafe: ' + JSON.stringify(strafe))
  assert.deepEqual(strafe.keys, [])

  const lock = await run(() => {
    for (let i = 0; i < 60; i++) g.update(1 / 128)
    r.hp = 100
    const t = window.aimAt('head')
    g.yaw = t.yaw + 0.02
    g.pitch = t.pitch
    g.syncCamera()
    const before = Math.abs(g.camera.rotation.y - t.yaw)
    const h = window.riftline.aim.lock({ id: r.id, part: 'head' })
    const frames = [before]
    for (let i = 0; i < 40; i++) {
      g.update(1 / 128)
      frames.push(Math.abs(g.camera.rotation.y - t.yaw))
    }
    const now = window.aimAt('head')
    return {
      before: +before.toFixed(4),
      after: +Math.abs(g.camera.rotation.y - now.yaw).toFixed(6),
      pitch: +Math.abs(g.camera.rotation.x - now.pitch).toFixed(6),
      firstStep: +(before - frames[1]).toFixed(5),
      active: h.active,
      visible: window.riftline.visible(r.id),
    }
  })
  assert.equal(lock.visible, true)
  assert.equal(lock.active, true)
  assert.ok(lock.before > 0.015, 'the lock starts a couple of degrees off target: ' + lock.before)
  assert.ok(lock.firstStep <= 0.018, 'one tick must not exceed maxRadPerTick: ' + lock.firstStep)
  assert.ok(lock.after < 1e-4, 'two seconds of lock must land on the head: ' + lock.after)
  assert.ok(lock.pitch < 1e-4)

  const released = await run(() => {
    const target = g.camera.rotation.y + 0.02
    const h = window.riftline.aim.lock({ yaw: target, pitch: g.camera.rotation.x })
    for (let i = 0; i < 30; i++) g.update(1 / 128)
    const locked = Math.abs(g.camera.rotation.y - target) < 1e-4
    h.release()
    const yaw = g.camera.rotation.y
    for (let i = 0; i < 20; i++) g.update(1 / 128)
    return { locked, active: h.active, drift: Math.abs(g.camera.rotation.y - yaw) }
  })
  assert.deepEqual(released, { locked: true, active: false, drift: 0 })

  const fov = await run(() => {
    const h = window.riftline.aim.lock({ yaw: g.camera.rotation.y, pitch: g.camera.rotation.x })
    g.update(1 / 128)
    const before = h.active
    g.yaw += 0.4
    g.update(1 / 128)
    return { before, after: h.active }
  })
  assert.deepEqual(fov, { before: true, after: false })

  const death = await run(() => {
    r.hp = 100
    const t = window.aimAt('head')
    g.yaw = t.yaw
    g.pitch = t.pitch
    g.syncCamera()
    const h = window.riftline.aim.lock({ id: r.id, part: 'head' })
    g.update(1 / 128)
    const before = h.active
    r.hp = 0
    g.update(1 / 128)
    return { before, after: h.active }
  })
  assert.deepEqual(death, { before: true, after: false })

  const events = await run(() => {
    window.riftline.aim.release()
    events.length = 0
    const t = window.aimAt('body')
    g.yaw = t.yaw
    g.pitch = t.pitch
    g.shotDelay = g.swap = g.reload = 0
    g.ammo[0].mag = 25
    g.syncCamera()
    g.shoot()
    return events
  })
  assert.deepEqual(
    events.map((e) => e.name),
    ['flash', 'shot'],
  )
  const [flash, shot] = events.map((e) => e.e)
  assert.deepEqual([flash.id, flash.pos.length, flash.v], [0, 3, 1])
  assert.deepEqual([shot.id, shot.gun, shot.from.length, shot.dir.length, shot.seen], [0, 0, 3, 3, 0])
  assert.equal(typeof shot.tick, 'number')

  const paused = await run(() => {
    window.riftline.input.hold('KeyD', true)
    const h = window.riftline.aim.lock({ yaw: g.camera.rotation.y, pitch: g.camera.rotation.x })
    document.getElementById('hold').click()
    return { keys: [...g.keys], active: h.active }
  })
  assert.deepEqual(paused, { keys: [], active: false })

  // The game itself pauses on blur, so the overlay checks go last.
  const blurred = await run(() => {
    document.getElementById('resume').click()
    window.riftline.input.hold('KeyA', true)
    window.riftline.input.press('Space', { ticks: 60 })
    const h = window.riftline.aim.lock({ yaw: g.camera.rotation.y, pitch: g.camera.rotation.x })
    const before = [...g.keys].sort()
    window.dispatchEvent(new Event('blur'))
    return { before, keys: [...g.keys], active: h.active }
  })
  assert.deepEqual(blurred, { before: ['KeyA', 'Space'], keys: [], active: false })

  assert.deepEqual(errors, [])
  console.log('PASS coach aim lock, input taps/holds, shot/flash events and suspend')
} finally {
  await b.close()
}
