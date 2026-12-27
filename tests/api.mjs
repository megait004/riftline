import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const b = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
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

  const shape = await run(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    window.dm = g.dm
    window.r = dm.players[1]
    window.tick = (n) => {
      for (let i = 0; i < n; i++) g.update(1 / 128)
      g.render()
    }
    window.cast = (from, dir) => {
      const hit = g.trace(g.p.clone().set(...from), g.p.clone().set(...dir), [
        { hp: 100, shield: 0, pos: r.pos, crouch: r.crouch },
      ])
      return [hit.part, +hit.closest.toFixed(4)]
    }
    const s = window.riftline.state()
    return {
      api: Object.keys(window.riftline),
      version: window.riftline.version,
      state: Object.keys(s),
      players: s.players.length,
      me: s.me.id,
      room: [s.room.id, s.room.host, s.room.mode],
      stats: s.stats,
      player: Object.keys(s.players[0]),
      rival: s.players[1],
      camera: [s.camera.pos, s.camera.yaw, s.camera.pitch, s.camera.fov, s.camera.aspect],
      meView: window.riftline.me(),
      stateMe: s.me,
    }
  })
  assert.deepEqual(shape.api.sort(), [
    'aim',
    'camera',
    'hitboxes',
    'input',
    'me',
    'on',
    'players',
    'record',
    'state',
    'version',
    'visible',
    'voice',
  ])
  assert.equal(shape.version, 1)
  assert.deepEqual(shape.state, ['tick', 'time', 'me', 'players', 'camera', 'room', 'stats'])
  assert.equal(shape.players, 5)
  assert.equal(shape.me, 0)
  assert.deepEqual(shape.room, [0, true, 'quick'])
  assert.deepEqual(shape.stats, { kills: 0, head: 0, shots: 0, hits: 0 })
  assert.deepEqual(shape.player.sort(), [
    'agent',
    'alive',
    'crouch',
    'deaths',
    'gun',
    'hp',
    'id',
    'kills',
    'life',
    'name',
    'pitch',
    'pos',
    'shield',
    'velocity',
    'visible',
    'yaw',
  ])
  assert.deepEqual(shape.rival.pos, [-4, 1.63, -9])
  assert.equal(shape.rival.alive, true)
  assert.equal(shape.rival.visible, false)
  assert.deepEqual(shape.camera.slice(0,3), [[0, 1.63, 19], 0, 0])
  assert.equal(shape.camera[4],16/9)
  assert.ok(Math.abs(shape.camera[3]-70.53280043)<.00001)
  assert.deepEqual(shape.meView, shape.stateMe)

  const boxes = await run(() => {
    r.pos.set(g.p.x + 1.2, g.p.y, g.p.z)
    const standing = window.riftline.hitboxes(r.id)
    const casts = standing.map((box) => cast([g.p.x, box.center[1], g.p.z], [1, 0, 0]))
    const crouched = []
    r.crouch = 1
    for (const box of window.riftline.hitboxes(r.id))
      crouched.push([box.part, box.center[1], box.half[1], ...cast([g.p.x, box.center[1], g.p.z], [1, 0, 0])])
    r.crouch = 0
    return {
      standing: standing.map((box) => [box.part, box.center[1], box.half]),
      casts,
      crouched,
      near: window.riftline.visible(r.id),
      missing: [window.riftline.hitboxes(99), window.riftline.visible(99)],
    }
  })
  assert.deepEqual(boxes.standing, [
    ['head', 1.65, [0.169, 0.197, 0.169]],
    ['body', 1.169, [0.309, 0.29, 0.309]],
    ['leg', 0.435, [0.234, 0.44, 0.234]],
  ])
  assert.deepEqual(boxes.casts, [
    ['head', 1.031],
    ['body', 0.891],
    ['leg', 0.966],
  ])
  const crouched = boxes.crouched.map(([part, y, half, hit, closest]) => [
    part,
    +y.toFixed(4),
    +half.toFixed(4),
    hit,
    +closest.toFixed(4),
  ])
  assert.deepEqual(crouched, [
    ['head', 1.6485, 0.1359, 'head', 1.031],
    ['body', 1.3166, 0.2001, 'body', 0.891],
    ['leg', 0.8101, 0.3036, 'leg', 0.966],
  ])
  assert.equal(boxes.near, true)
  assert.deepEqual(boxes.missing, [null, false])

  const wire = await run(() => {
    Object.assign(r, { hp: 42, gun: 1, agent: 1, ads: true })
    tick(1)
    const a = dm.world[dm.players.length]
    const i = 4 + 15
    const player = {
      id: a[i],
      life: a[i + 1],
      hp: a[i + 9],
      gun: a[i + 10],
      agent: a[i + 11],
      ads: a[i + 12],
    }
    r.pos.x += 0.05
    tick(1)
    return {
      epoch: dm.epoch,
      header: [a[0], a[1]],
      length: a.length,
      player,
      velocity: [a[i + 13], a[i + 14]].map((n) => +n.toFixed(3)),
    }
  })
  assert.equal(wire.epoch, 2)
  assert.deepEqual(wire.header, [2, wire.header[1]])
  assert.equal(wire.length, 4 + 15 * 5)
  assert.deepEqual(wire.player, { id: 1, life: 1, hp: 42, gun: 1, agent: 1, ads: 1 })
  assert.deepEqual(wire.velocity, [6.4, 0])

  // Decode the same packet as a guest: hp, gun, agent, ads and velocity land on
  // the scanned rival, while a pre-bump envelope is ignored.
  const relay = await run(() => {
    const packet = dm.world[dm.players.length]
    const guest = Object.assign(Object.create(Object.getPrototypeOf(dm)), dm, {
      room: { host: false },
      me: dm.players[2],
      game: { time: 540 },
      hostTick: -1,
    })
    guest.receive(0, new Float32Array(packet))
    const p = guest.byId.get(1)
    const decoded = [p.relayed, p.frames.length, p.hp, p.gun, p.agent, p.ads, +p.vx.toFixed(3), +p.vz.toFixed(3)]
    const encoded = [packet[1], packet[2], packet[3]]
    const header = [guest.hostTick, guest.game.time, guest.delay]
    packet[0] = 1
    guest.receive(0, packet)
    return { decoded, encoded, header, after: guest.hostTick }
  })
  assert.deepEqual(relay.decoded, [true, 1, 42, 1, 1, true, 6.4, 0])
  assert.deepEqual(relay.header, relay.encoded)
  assert.equal(relay.after, relay.encoded[0])

  const events = await run(() => {
    const hits = [],
      kills = [],
      respawns = []
    let ticks = 0,
      muted = 0
    window.riftline.on('hit', (e) => hits.push(e))
    window.riftline.on('kill', (e) => kills.push(e))
    window.riftline.on('respawn', (e) => respawns.push(e))
    window.riftline.on('tick', () => ticks++)
    const off = window.riftline.on('hit', () => muted++)
    tick(3)
    off()
    dm.applyHit({ attacker: 0, victim: 1, hp: 0, dmg: 100, gun: 0, part: 'head', pos: [0, 1, 19], tick: 12 })
    const dead = [dm.players[1].hp, window.riftline.players()[1].alive, window.riftline.state().stats.kills]
    tick(200)
    const back = window.riftline.players()[1]
    return {
      hits,
      kills,
      respawns,
      ticks,
      muted,
      dead,
      back: [back.alive, back.hp, back.life],
    }
  })
  assert.deepEqual(events.hits, [
    { attacker: 0, victim: 1, part: 'head', gun: 0, dmg: 100, hp: 0, pos: [0, 1, 19], tick: 12 },
  ])
  assert.deepEqual(events.kills, [{ attacker: 0, victim: 1, part: 'head', gun: 0, tick: 12, kills: 1, deaths: 1 }])
  assert.equal(events.muted, 0)
  assert.equal(events.ticks, 203)
  assert.deepEqual(events.dead, [0, false, 1])
  assert.equal(events.respawns.length, 1)
  assert.equal(events.respawns[0].id, 1)
  assert.deepEqual(events.back, [true, 150, 2])
  assert.deepEqual(errors, [])
  console.log('PASS riftline window API, hitboxes, wire fields and events')
} finally {
  await b.close()
}
