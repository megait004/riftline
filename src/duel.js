import { OP, OP_HIT, opStats, opDamage } from './operator.js'
import { V } from './mesh.js'
import { clamp, visible } from './arena.js'
import { fx } from './sound.js'

export const HZ = 128
export const STEP = 1 / HZ
const $ = (id) => document.getElementById(id)
const triple = (v, max = 100) =>
  Array.isArray(v) && v.length === 3 && v.every((n) => Number.isFinite(n) && Math.abs(n) <= max)
const angular = (a, b, f) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * f
const spawns = [
  [-5.2, 18.25, -0.505],
  [5.2, -18.25, Math.PI - 0.505],
]

// Both peers simulate locally. The host settles hits, health and timeouts.
// A per-round barrier also handles an opponent who clicks ready first.
export class Duel {
  constructor(peer) {
    this.peer = peer
    this.host = peer.host
    this.id = this.remoteReady = 0
    this.remotePaused = false
    peer.command = (msg) => this.command(msg)
    peer.snapshot = (data) => this.receive(data)
  }
  dispose() {
    this.game?.incoming?.reset()
    $('dazzle').style.opacity = 0
    this.peer.close()
  }
  spawn(g) {
    this.game = g
    this.id++
    this.frames = []
    this.history = new Array(64)
    this.tick = this.shown = this.flash = 0
    this.lastOp = -Infinity
    this.lastShot = -100
    this.swing = this.lastWeapon = 0
    this.waiting = true
    this.delay = 0
    this.remoteCharges = 2
    this.powerReady = { KeyQ: 0, KeyC: 0, KeyX: 0 }
    this.remoteUlt = 0
    this.remoteBlades = 0
    const side = Number(this.host) !== this.id % 2 ? 1 : 0
    const [x, z, yaw] = spawns[side],
      [ox, oz, oy] = spawns[1 - side]
    g.p.set(x, 1.63, z)
    g.yaw = yaw
    g.warm = 0
    g.incoming.reset()
    const [b, ...rest] = g.bots
    for (const unused of rest) {
      unused.hp = 0
      unused.m.root.visible = false
    }
    this.enemy = b
    b.pos.set(ox, 1.63, oz)
    b.m.root.position.set(ox, 0, oz)
    b.m.root.rotation.y = oy + Math.PI
    b.hp = 150
    b.crouch = 0
    b.m.rig.scale.setScalar(1)
    if (this.remoteReady === this.id) b.m.select(this.remoteAgent || 0)
    if (this.remoteReady === this.id) b.m.equip(this.remotePrimary)
    this.emit('ready', { agent: g.agent, primary: g.primary })
    this.checkReady()
  }
  emit(op, data = {}) {
    this.peer.send({ op, id: this.id, ...data })
  }
  checkReady() {
    if (this.host && this.waiting && this.remoteReady === this.id) {
      this.emit('go')
      this.waiting = false
      this.delay = 2.5
    }
  }
  get blocked() {
    return this.waiting || this.delay > 0 || this.remotePaused
  }
  command(m) {
    if (m.op === 'hold') {
      this.remotePaused = !!m.value
      this.game?.clearControls()
      return
    }
    if (m.op === 'ready' && Number.isInteger(m.id) && m.id >= this.id && m.id <= this.id + 1) {
      this.remoteReady = m.id
      this.remoteAgent = Number(m.agent === 1)
      this.remotePrimary = m.primary === OP ? OP : 0
      if (m.id === this.id) {
        this.enemy?.m.select(this.remoteAgent)
        this.enemy?.m.equip(this.remotePrimary)
      }
      this.checkReady()
      if (!this.game) $('roomStatus').textContent = 'Đối thủ đã sẵn sàng. Đến lượt bạn!'
      return
    }
    const g = this.game
    if (!g || m.id !== this.id || g.end) return
    if (m.op === 'go' && !this.host && this.waiting) {
      this.waiting = false
      this.delay = 2.5 - Math.min(0.15, (this.peer.rtt || 0) * 0.0005)
      return
    }
    if (this.waiting) return
    if (m.op === 'power' && ['KeyC', 'KeyQ', 'KeyX'].includes(m.key) && this.tick >= this.powerReady[m.key]) {
      const neon = this.remoteAgent
      if (m.key === 'KeyX') {
        this.powerReady.KeyX = Infinity
        this.remoteUlt = this.tick + (neon ? 13 : 76) * HZ
        this.remoteBlades = 5
        fx.pulse(neon, true)
      } else if ((m.key === 'KeyC' || neon) && triple(m.p, 24) && triple(m.dir, 1.01)) {
        const from = V(...m.p),
          dir = V(...m.dir)
        if (from.distanceTo(this.enemy.pos) > 5.5 || Math.abs(dir.length() - 1) > 0.01) return
        this.powerReady[m.key] = this.tick + HZ * (m.key === 'KeyC' ? (neon ? 12 : 6) : 9)
        g.power.project(m.key, neon, from, dir, true)
      }
    }
    if (m.op === 'equip' && [0, 1, 2, OP].includes(m.gun)) {
      this.enemy.m.equip(m.gun)
      this.flash = this.swing = 0
    }
    if (m.op === 'shot') this.remoteShot(m)
    if (
      m.op === 'hit' &&
      !this.host &&
      Number.isInteger(m.hp) &&
      m.hp >= 0 &&
      m.hp <= 150 &&
      triple(m.point) &&
      [0, 1, 2, 3, 4, 5, OP_HIT].includes(m.gun)
    )
      this.applyHit(m)
    if (m.op === 'time' && !this.host && [-1, 0, 1].includes(m.winner)) this.timeout(m.winner)
    if (m.op === 'flash' && triple(m.pos, 26) && triple(m.v, 24) && this.remoteCharges && !g.incoming.fuse) {
      this.remoteCharges--
      const a = g.incoming
      a.shell.position.fromArray(m.pos)
      a.shell.visible = true
      a.velocity.fromArray(m.v)
      a.fuse = 0.98
      a.trailTimer = 0
      fx.throw()
    }
    if (m.op === 'flashed') {
      $('flashMessage').textContent = m.hit ? 'ĐỐI THỦ BỊ CHOÁNG' : 'ĐỐI THỦ TRÁNH ĐƯỢC'
      g.nade.noteTime = 1.15
    }
  }
  sendFlash(nade) {
    this.emit('flash', { pos: nade.shell.position.toArray(), v: nade.velocity.toArray() })
  }
  receive(data) {
    const [round, t, x, y, z, yaw, pitch, crouch, time] = data
    if (
      !this.game ||
      !this.enemy ||
      this.id !== round ||
      this.game.end ||
      !data.every(Number.isFinite) ||
      Math.abs(x) > 21 ||
      Math.abs(z) > 23 ||
      y < 1 ||
      y > 6.3 ||
      Math.abs(yaw) > 1e5 ||
      Math.abs(pitch) > 1.5 ||
      crouch < 0 ||
      crouch > 1 ||
      !Number.isInteger(t) ||
      t < 0 ||
      t > 12000 ||
      time < 0 ||
      time > 75 ||
      t <= (this.frames.at(-1)?.[1] ?? -1)
    )
      return
    this.frames.push(data)
    if (this.frames.length > 24) this.frames.shift()
    if (!this.host) this.game.time = time
  }
  interpolate(dt) {
    const frames = this.frames
    if (!frames.length) return
    const b = this.enemy,
      latest = frames.at(-1)[1]
    // Keep a small jitter buffer. Catch up without replaying stale packets.
    const gap = latest - this.shown
    this.shown = Math.min(
      latest,
      Math.max(latest - 9, this.shown + dt * HZ * clamp(1 + (gap - 5) * 0.04, 0.86, 1.15)),
    )
    while (frames.length > 1 && frames[1][1] <= this.shown) frames.shift()
    const a = frames[0],
      n = frames[1] || a
    const k = clamp((this.shown - a[1]) / Math.max(1, n[1] - a[1]), 0, 1)
    const lerp = (i) => a[i] + k * (n[i] - a[i])
    const speed = Math.min(1, Math.hypot(b.pos.x - lerp(2), b.pos.z - lerp(4)) / (dt * 3.8))
    b.pos.set(lerp(2), lerp(3), lerp(4))
    b.crouch = lerp(7)
    const rig = b.m
    rig.root.position.set(b.pos.x, b.pos.y - 1.63 + 0.51 * b.crouch, b.pos.z)
    rig.root.rotation.y = angular(a[5], n[5], k) + Math.PI
    rig.rig.scale.y = 1 - 0.31 * b.crouch
    b.pace += dt * speed * 12
    rig.legs[0].rotation.x = Math.sin(b.pace) * 0.51 * speed
    rig.legs[1].rotation.x = -rig.legs[0].rotation.x
    rig.body.rotation.x = -clamp(lerp(6) * 0.6, -0.5, 0.5) - b.stun
    this.swing = Math.max(0, this.swing - dt)
    rig.body.rotation.y = this.swing ? Math.sin((this.swing * Math.PI) / 0.32) * 0.85 : 0
    rig.flare.visible = this.flash > 0 && !rig.knife.visible
    b.marked = Math.max(0, b.marked - dt)
    b.stun = Math.max(0, b.stun - dt)
  }
  update(dt) {
    const g = this.game
    if (this.remotePaused || this.waiting) {
      g.syncCamera()
      return
    }
    if (this.delay > 0) {
      this.delay = Math.max(0, this.delay - dt)
      g.syncCamera()
      return
    }
    this.flash = Math.max(0, this.flash - dt)
    this.interpolate(dt)
    g.incoming.step(dt)
    g.nade.step(dt)
    if (this.host) g.time = Math.max(0, g.time - dt)
    g.move(dt)
    this.tick++
    const { x, y, z } = g.p
    const frame = new Float32Array([this.id, this.tick, x, y, z, g.yaw, g.pitch, g.crouch, g.time])
    this.history[this.tick % 64] = frame
    this.peer.position(frame)
    if (this.host && g.time === 0 && !g.end) {
      const winner = Math.sign(g.hp + g.armor - this.enemy.hp)
      this.emit('time', { winner })
      this.timeout(winner)
    }
  }
  timeout(winner) {
    this.game.endRound(
      winner === 0 ? null : (winner === 1) === this.host,
      winner ? 'Hết giờ · So tổng máu và giáp' : 'Hết giờ · Chơi lại vòng này',
    )
  }
  shot(dir, part, end, gun = this.game.gun) {
    const g = this.game
    this.emit('shot', {
      from: g.p.toArray(),
      dir: dir.toArray(),
      gun,
      seen: Math.round(this.shown),
      tick: this.tick,
    })
    if (this.host && part) this.resolve(true, part, end, gun)
  }
  remoteShot(m) {
    const g = this.game,
      b = this.enemy
    if (
      ![0, 1, 2, 3, 4, 5, OP_HIT].includes(m.gun) ||
      !triple(m.from, 24) ||
      !triple(m.dir, 1.01) ||
      !Number.isInteger(m.tick) ||
      !Number.isInteger(m.seen) ||
      (m.gun === OP_HIT && m.tick - this.lastOp < Math.floor(HZ * opStats.rate) - 1) ||
      m.tick - this.lastShot <
        (this.lastWeapon === m.gun
          ? [12, 25, 60, 0, 6, 99, 0][m.gun]
          : m.gun > 2 && m.gun !== OP_HIT
            ? 0
            : 39) ||
      m.tick > 12000
    )
      return
    const origin = V(...m.from),
      dir = V(...m.dir)
    if (Math.abs(dir.length() - 1) > 0.01 || origin.distanceTo(b.pos) > 5.5 || !visible(origin, b.pos)) return
    if (m.gun === 3 || m.gun === 4) {
      if (!this.remoteUlt || this.tick > this.remoteUlt || m.gun !== 3 + this.remoteAgent) return
      if (m.gun === 3 && this.remoteBlades-- <= 0) return
    }
    if (m.gun === OP_HIT) this.lastOp = m.tick
    this.lastShot = m.tick
    this.lastWeapon = m.gun
    // Rewind the host to the snapshot on the shooter's screen. Clamp the
    // history window and repeat collision tests against the arena.
    const seen = clamp(m.seen, this.tick - 40, this.tick)
    const h = this.history[seen % 64]
    const pos = h && h[1] === seen ? V(h[2], h[3], h[4]) : g.p
    const victim = { pos, crouch: h?.[7] ?? g.crouch, hp: g.hp }
    const { part, end, closest } = g.trace(origin, dir, [victim])
    if (m.gun === 2 || m.gun === 5) {
      this.swing = 0.32
      fx.slice()
      if (this.host && part && closest <= 2.18) this.resolve(false, part, end, m.gun)
      return
    }
    this.flash = 0.068
    b.marked = 0.82
    const dx = b.pos.x - g.p.x,
      dz = b.pos.z - g.p.z,
      dist = Math.hypot(dx, dz)
    const pan = clamp((Math.cos(g.yaw) * dx - Math.sin(g.yaw) * dz) / Math.max(1, dist), -1, 1)
    if (m.gun === OP_HIT) fx.operator(true, pan, dist)
    else if (m.gun >= 3) fx.pulse(m.gun === 4)
    else fx.trigger(!!m.gun, true, pan, dist)
    g.effects.trail(
      b.m.flare.getWorldPosition(V()),
      end,
      m.gun === OP_HIT ? 0xffda9a : m.gun >= 3 ? 0x73f9ff : 0xff983d,
    )
    if (this.host && part) this.resolve(false, part, end, m.gun)
  }
  resolve(byHost, part, end, gun) {
    const g = this.game
    const hp = byHost ? this.enemy.hp : g.hp + g.armor
    if (gun === 2 || gun === 5) part = 'body'
    const dmg =
      gun === OP_HIT
        ? opDamage(part)
        : gun === 5
          ? 100
          : gun === 4
            ? part === 'head'
              ? 36
              : 16
            : gun === 3
              ? part === 'head'
                ? 150
                : 50
              : gun === 2
                ? 75
                : part === 'head'
                  ? 150
                  : Math.round((gun ? 32 : 39) * (part === 'leg' ? 0.76 : 1))
    const result = { byHost, part, gun, point: end.toArray(), hp: Math.max(0, hp - dmg) }
    this.emit('hit', result)
    this.applyHit(result)
  }
  applyHit(m) {
    const g = this.game,
      b = this.enemy
    if (this.host === m.byHost) {
      b.hp = m.hp
      g.confirmHit(b, m.part === 'head', V(...m.point), m.gun)
    } else {
      g.hp = Math.min(100, m.hp)
      g.armor = Math.max(0, m.hp - 100)
      g.damage = 0.49
      g.attackAngle = Math.atan2(b.pos.x - g.p.x, g.p.z - b.pos.z)
      $('damage').style.background = 'radial-gradient(ellipse at center, transparent 37%, #ef1503cd 94%)'
      fx.hurt()
      if (!m.hp) g.endRound(false, 'Đối thủ đã hạ bạn')
    }
  }
  hud() {
    const g = this.game
    const message = g.end
      ? ''
      : this.remotePaused
        ? 'ĐỐI THỦ TẠM DỪNG'
        : this.waiting
          ? 'CHỜ ĐỐI THỦ SẴN SÀNG'
          : this.delay
            ? 'BẮT ĐẦU SAU  ' + Math.ceil(this.delay)
            : ''
    if ($('countIn').textContent !== message) $('countIn').textContent = message
  }
}
