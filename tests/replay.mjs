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
  const run = (fn, arg) => p.evaluate(fn, arg)

  const data = await run(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    const r = g.dm.players[1]
    r.pos.set(g.p.x + 1.2, 1.63, g.p.z - 3)
    const session = window.riftline.record({ hz: 32 })
    for (let i = 0; i < 64; i++) {
      r.pos.z -= 0.01
      g.update(1 / 128)
    }
    return JSON.parse(JSON.stringify(session.stop()))
  })
  assert.ok(data.cameras.length > 2, 'the recording holds camera rows: ' + data.cameras.length)
  assert.ok(data.states.length > 4)

  const started = await run((recording) => {
    window.riftline.replay.start(recording, { playing: false })
    window.riftline.replay.seek(0)
    const c = g.camera
    return {
      pos: [c.position.x, c.position.y, c.position.z],
      yaw: c.rotation.y,
      pitch: c.rotation.x,
      fov: c.fov,
      aspect: c.aspect,
      bar: !document.getElementById('replayBar').hidden,
      drawn: g.renderer.info.render.calls,
      ghosts: g.rivals.length,
      visible: g.pool.filter((slot) => slot.m.root.visible).length,
      duration: window.riftline.replay.duration,
    }
  }, data)
  const head = data.cameras[0]
  assert.ok(Math.abs(started.pos[0] - head.pos_x) < 1e-3, JSON.stringify(started))
  assert.ok(Math.abs(started.pos[2] - head.pos_z) < 1e-3)
  assert.ok(Math.abs(started.yaw - head.yaw) < 1e-3)
  assert.ok(Math.abs(started.fov - head.fov) < 1e-3)
  assert.ok(Math.abs(started.aspect - head.aspect) < 1e-3)
  assert.equal(started.bar, true)
  assert.ok(started.drawn > 0, 'the replay draws the scene')
  assert.equal(started.ghosts, 4)
  assert.equal(started.visible, 4)
  assert.ok(Math.abs(started.duration - data.cameras.at(-1).tick / 128) < 1e-6)

  const middle = data.cameras[Math.floor(data.cameras.length / 2)]
  const seeked = await run((row) => {
    window.riftline.replay.seek(row.tick / 128)
    const c = g.camera
    return {
      pos: [c.position.x, c.position.y, c.position.z],
      yaw: c.rotation.y,
      clock: document.getElementById('replayClock').textContent,
      seek: document.getElementById('replaySeek').value,
    }
  }, middle)
  assert.ok(Math.abs(seeked.pos[0] - middle.pos_x) < 1e-3, JSON.stringify(seeked))
  assert.ok(Math.abs(seeked.pos[2] - middle.pos_z) < 1e-3)
  assert.ok(Math.abs(seeked.yaw - middle.yaw) < 1e-3)
  assert.equal(Number(seeked.seek) > 0, true)
  assert.match(seeked.clock, /^\d+:\d\d \/ \d+:\d\d$/)

  const toggled = await run(() => {
    document.getElementById('replayToggle').click()
    const on = window.riftline.replay.playing
    document.getElementById('replaySpeed').value = '2'
    document.getElementById('replaySpeed').onchange({ target: { value: '2' } })
    document.getElementById('replayToggle').click()
    return [on, window.riftline.replay.playing]
  })
  assert.deepEqual(toggled, [true, false])

  const stopped = await run(() => {
    window.riftline.replay.stop()
    return {
      bar: document.getElementById('replayBar').hidden,
      rivals: g.rivals.length,
      visible: g.pool.filter((slot) => slot.m.root.visible).length,
    }
  })
  assert.deepEqual(stopped, { bar: true, rivals: 0, visible: 0 })

  assert.deepEqual(errors, [])

  const server = Bun.serve({
    port: 0,
    fetch(request) {
      const path = new URL(request.url).pathname
      if (path === '/recording.json') return new Response(JSON.stringify(data))
      if (path === '/simulation.html') return new Response(Bun.file('test-results/simulation.html'))
      return new Response('not found', { status: 404 })
    },
  })
  const live = await b.newPage()
  const liveErrors = []
  live.on('pageerror', (e) => liveErrors.push(e.message))
  try {
    await live.goto(`http://127.0.0.1:${server.port}/simulation.html?replay=recording.json`)
    await live.waitForFunction(() => window.riftline?.replay?.duration > 0, null, { timeout: 30000 })
    const loaded = await live.evaluate(() => {
      window.riftline.replay.seek(0)
      const c = inspectMatch().game.camera
      return {
        bar: !document.getElementById('replayBar').hidden,
        yaw: c.rotation.y,
        pos: c.position.toArray(),
        duration: window.riftline.replay.duration,
      }
    })
    assert.equal(loaded.bar, true)
    assert.ok(Math.abs(loaded.yaw - data.cameras[0].yaw) < 1e-3, JSON.stringify(loaded))
    assert.ok(Math.abs(loaded.pos[2] - data.cameras[0].pos_z) < 1e-3)
    assert.ok(Math.abs(loaded.duration - data.cameras.at(-1).tick / 128) < 1e-6)
    assert.deepEqual(liveErrors, [])
  } finally {
    await live.close()
    server.stop(true)
  }

  console.log('PASS replay start, camera match, seek, toggle, speed, stop and ?replay=')
} finally {
  await b.close()
}
