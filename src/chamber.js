import * as T from 'three'
import { CHAMBER, HEADHUNTER, TOUR, chamber, chamberGuns } from './abilities.js'
import { floorAt, obstacle, visible, blocks } from './arena.js'
import { V } from './mesh.js'
import { fx } from './sound.js'
import { spreadDegrees, damageAt, shotSpec } from './gun-stats.js'
import { spray } from './spray.js'
import { chamberWeapons, poseChamber, card, placementRing, fieldMesh, equipment } from './chamber-view.js'
import { keyLabel } from './keymap.js'
import { HZ } from './replication.js'

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const uid = (id, type) => id + ':' + type
const pos = (a) =>
  Array.isArray(a) && a.length === 3 && a.every((n) => Number.isFinite(n) && Math.abs(n) <= 27)
const sensor = V(),
  shot = new T.Ray(),
  ball = new T.Sphere(),
  point = V()
const normal = V(),
  surface = { normal }
function validFloor(p, type) {
  if (Math.abs(p.x) > 20.55 || Math.abs(p.z) > 22.55) return false
  const radius = type === 'c' ? 0.24 : 0.41
  for (const { box } of blocks) {
    if (box.max.y <= p.y + 0.03) continue
    if (
      p.x > box.min.x - radius &&
      p.x < box.max.x + radius &&
      p.z > box.min.z - radius &&
      p.z < box.max.z + radius
    )
      return false
  }
  return Math.abs(floorAt(p.x, p.z, p.y + 0.05, 0.05) - p.y) < 0.15
}
// A level crosshair places at maximum reach. A downward ray selects a
// closer surface, including the top of a crate. Neither mode bypasses walls.
function destination(origin, dir, type) {
  const limit = chamber[type].range
  const flat = Math.hypot(dir.x, dir.z)
  const max = limit / Math.max(0.01, flat)
  normal.set(0, 1, 0)
  const length = obstacle(origin, dir, max, surface)
  const p = origin.clone().addScaledVector(dir, length)
  if (length < max - 0.001 && normal.y < 0.8) return null
  p.y = floorAt(p.x, p.z, p.y + 0.08, 0.05)
  return validFloor(p, type) && visible(origin, sensor.copy(p).setY(p.y + 0.12)) ? p : null
}

export function startKit() {
  return { held: 0, rounds: 8, tour: 0, nextQ: 0, ready: { c: 0, e: 0 }, nextShot: 0, lock: 0 }
}
// Ordered channel validation. Ammo here is independent of the shooter's HUD.
export function holdSpecial(p, m, tick) {
  const kit = p.special
  if (m.key === 'stow') {
    kit.held = 0
    p.wielding = false
    return true
  }
  const id = m.key === 'KeyQ' ? HEADHUNTER : m.key === 'KeyX' ? TOUR : 0
  if (!id || (tick < kit.lock && id !== HEADHUNTER) || kit.held === id || (!kit.rounds && id === HEADHUNTER))
    return false
  if (id === TOUR && !kit.tour) {
    if (p.stock.points < chamber.cost) return false
    p.stock.points = 0
    kit.tour = chamberGuns[TOUR].size
  }
  kit.held = id
  p.wielding = true
  p.reloadAt = 0
  p.castEnd = m.tick + Math.floor(chamberGuns[id].draw * HZ)
  return true
}
export function authorizeShot(p, m, tick) {
  const k = p.special
  if (
    m.gun !== k?.held ||
    m.tick < p.castEnd ||
    m.tick < k.nextShot ||
    (tick < k.lock && m.gun !== HEADHUNTER)
  )
    return false
  if (m.gun === HEADHUNTER) {
    if (k.rounds < 1) return false
    k.rounds--
    if (!k.nextQ) k.nextQ = tick + chamber.q.cooldown * HZ
  } else if (m.gun === TOUR) {
    if (k.tour < 1) return false
    k.tour--
  } else return false
  k.nextShot = m.tick + Math.floor(HZ / chamberGuns[m.gun].rps)
  return true
}

export class ChamberKit {
  constructor(power) {
    this.power = power
    this.g = power.g
    this.devices = new Map()
    this.fields = []
    this.pool = { e: [], c: [], slow: [] }
    this.reset()
  }
  get dm() {
    return this.g.dm
  }
  get owner() {
    return this.dm?.me?.id ?? 0
  }
  get authority() {
    return this.dm?.practice || this.dm?.room?.host
  }
  get spec() {
    return chamberGuns[this.active]
  }
  // Headhunter can be drawn during recovery without removing the lock for other guns.
  get lock() {
    return this.active === HEADHUNTER ? 0 : this.warpTime
  }
  get busy() {
    return !!(this.active || this.placing || this.lock)
  }
  get anchor() {
    return this.devices.get(uid(this.owner, 'e'))
  }
  get inRange() {
    return !!this.anchor && dist(this.anchor.p, this.g.p) <= chamber.e.radius
  }
  get scoped() {
    return this.active === TOUR && this.g.aim > 0.55
  }
  get zoom() {
    return this.spec?.ads.zoom[this.level] || 1
  }
  ensure() {
    if (this.rigs) return
    this.rigs = chamberWeapons(this.g.view)
    this.card = card(this.g.view)
    this.ring = placementRing()
    this.g.scene.add(this.ring)
    this.hideView()
  }
  hideView() {
    if (this.rigs)
      this.rigs[HEADHUNTER].root.visible =
        this.rigs[TOUR].root.visible =
        this.card.visible =
        this.ring.visible =
          false
  }
  reset(keepWorld = false) {
    if (!keepWorld) {
      for (const d of this.devices.values()) this.release(d)
      for (const d of this.fields) this.release(d)
      this.devices.clear()
      this.fields.length = 0
    }
    this.hideView()
    Object.assign(this, {
      active: 0,
      placing: '',
      tour: 0,
      level: 0,
      warpTime: 0,
      slow: 0,
      shotAge: 10,
      shot: 0,
      cool: 0,
      queued: false,
      notice: '',
      noticeTime: 0,
      waiting: 0,
    })
  }
  release(d) {
    d.mesh.visible = false
    this.pool[d.type].push(d.mesh)
  }
  obtain(type, p) {
    let mesh = this.pool[type].pop()
    if (!mesh) {
      mesh = type === 'slow' ? fieldMesh() : equipment(type)
      this.g.scene.add(mesh)
    }
    mesh.visible = true
    mesh.position.copy(p)
    mesh.position.y += 0.032
    mesh.scale.setScalar(1)
    return mesh
  }
  removeOwner(id) {
    for (const [k, d] of this.devices)
      if (d.id === id) {
        this.release(d)
        this.devices.delete(k)
      }
  }
  message(text) {
    this.notice = text
    this.noticeTime = 1.3
  }
  cancel() {
    this.g.cancelInspect()
    if (this.g.reload) this.dm?.emit('cancelReload')
    this.g.reload = 0
    this.g.zoom = this.g.buffered = false
    this.g.aim = this.g.aimTime = this.g.kick = this.g.kickSide = this.g.spread = 0
    this.level = 0
    this.g.recoilTime = 10
  }
  stow() {
    if (!this.active && !this.placing) return
    if (this.active) this.dm?.emit('power', { key: 'stow' })
    this.active = 0
    this.placing = ''
    this.queued = false
    this.power.cast = 0
    this.cancel()
    this.hideView()
  }
  action(key) {
    const g = this.g,
      s = this.power.stock
    if (key === 'AltFire') {
      if (this.placing) {
        this.stow()
        return true
      }
      if (this.active) {
        if (!this.lock) g.zoom = true
        return true
      }
      return false
    }
    if (key === 'KeyZ' && this.active === TOUR) {
      this.level = 1 - this.level
      fx.click()
      return true
    }
    if (!['KeyQ', 'KeyC', 'KeyE', 'KeyX', 'KeyG'].includes(key)) return false
    if ((this.warpTime && key !== 'KeyQ') || (this.waiting && key !== 'KeyG')) return true
    if (key === 'KeyG') {
      let best = -Infinity,
        chosen
      const dir = V(0, 0, -1).applyQuaternion(g.aimQuaternion())
      for (const d of this.devices.values())
        if (d.id === this.owner) {
          const distance = dist(g.p, d.p)
          if (distance > 18) continue
          const aim = sensor
            .copy(d.p)
            .setY(d.p.y + 0.26)
            .sub(g.p)
            .normalize()
            .dot(dir)
          const score = aim * 2 + Math.max(0, 1 - distance / 18)
          if ((aim > 0.35 || distance < 5.5) && score > best) {
            best = score
            chosen = d
          }
        }
      if (!chosen) this.message('Đến gần hoặc nhắm vào thiết bị để thu hồi')
      else {
        this.send('recall', chosen.type)
        this.power.windup(chosen.type === 'c' ? 0.75 : 0.7)
      }
      return true
    }
    if (key === 'KeyE' && this.anchor) {
      if (s.timers.e > 0) this.message('Neo đang hồi')
      else if (!this.inRange) this.message('Ngoài bán kính 18 m')
      else if (g.jump || g.vy) this.message('Cần chạm đất để dịch chuyển')
      else {
        this.stow()
        this.cancel()
        this.power.windup(0.12)
        this.send('teleport', 'e')
      }
      return true
    }
    if (key === 'KeyC' || key === 'KeyE') {
      const type = key === 'KeyC' ? 'c' : 'e'
      if (this.placing === type) {
        this.stow()
        return true
      }
      if (this.devices.has(uid(this.owner, type))) this.message(keyLabel('KeyG') + ' · Thu hồi thiết bị')
      else if (s.timers[type] > 0) this.message('Đang hồi · ' + Math.ceil(s.timers[type]) + ' s')
      else {
        this.stow()
        this.cancel()
        this.ensure()
        this.placing = type
        this.power.windup(chamber[type].draw)
        fx.latch()
      }
      return true
    }
    const id = key === 'KeyQ' ? HEADHUNTER : TOUR
    if (this.active === id) {
      this.stow()
      return true
    }
    if (id === HEADHUNTER && !s.q) {
      this.message('Hết đạn Headhunter')
      return true
    }
    if (id === TOUR && !this.tour) {
      if (s.points < chamber.cost) {
        this.message('Cần ' + chamber.cost + ' điểm')
        return true
      }
      s.points = 0
      this.tour = chamberGuns[TOUR].size
    }
    this.cancel()
    this.ensure()
    this.hideView()
    this.placing = ''
    this.queued = false
    this.active = id
    this.shot = 0
    this.shotAge = 10
    this.power.windup(this.spec.draw)
    this.dm?.emit('power', { key })
    if (id === TOUR) fx.drawOperator()
    else fx.latch()
    return true
  }
  placement() {
    return destination(this.g.p, V(0, 0, -1).applyQuaternion(this.g.aimQuaternion()), this.placing)
  }
  send(action, type, point) {
    const data = { action, type, point: point?.toArray(), from: this.g.p.toArray() }
    this.waiting = 0.8
    if (this.dm.practice) this.command(this.dm.me, data)
    else this.dm.emit('device', data)
  }
  // Only the room host (or local range) drives device lifecycle events.
  command(p, m) {
    if (!this.authority || p.agent !== CHAMBER || !p.hp || !['c', 'e'].includes(m.type)) return
    const k = (p.special ??= startKit()),
      type = m.type,
      d = this.devices.get(uid(p.id, type))
    const definition = chamber[type],
      tick = this.dm.tick
    const event = { id: p.id, type, life: p.life }
    if (m.action === 'place' && !d && tick >= k.ready[type] && pos(m.point) && pos(m.from)) {
      const at = V(...m.point),
        origin = V(...m.from)
      if (
        origin.distanceTo(p.pos) > 3.5 ||
        !visible(p.pos, origin) ||
        dist(at, origin) > definition.range + 0.05 ||
        !validFloor(at, type) ||
        !visible(origin, sensor.copy(at).setY(at.y + 0.12))
      )
        return
      this.notify({ ...event, action: 'place', point: at.toArray(), hp: definition.hp })
    } else if (m.action === 'recall' && d && !d.teleport) {
      const time = Math.max(0, (k.ready[type] - tick) / HZ) || chamber.recall
      k.ready[type] = tick + Math.ceil(time * HZ)
      this.notify({ ...event, action: 'remove', time, reason: 'recall' })
    } else if (
      m.action === 'teleport' &&
      type === 'e' &&
      d &&
      !d.teleport &&
      tick >= k.ready.e &&
      dist(p.pos, d.p) <= chamber.e.radius + 0.1
    ) {
      const feet = p.pos.y - 1.63 + 0.51 * p.crouch
      if (Math.abs(feet - floorAt(p.pos.x, p.pos.z, feet + 0.09)) > 0.13) return
      d.teleport = 0.1
      k.lock = tick + Math.ceil(1.3 * HZ)
      k.ready.e = tick + chamber.e.cooldown * HZ
    }
  }
  notify(m) {
    this.apply(m)
    if (!this.dm.practice) this.dm.room.send({ ...m, op: 'chamber', epoch: this.dm.epoch })
  }
  apply(m) {
    const g = this.g,
      key = uid(m.id, m.type),
      local = m.id === this.owner
    const old = this.devices.get(key),
      s = this.power.stock
    if (m.action === 'slow') {
      if (!pos(m.point)) return
      const p = V(...m.point)
      const mesh = this.obtain('slow', p)
      mesh.material.uniforms.age.value = m.age || 0
      this.fields.push({ mesh, type: 'slow', p, age: m.age || 0 })
      return
    }
    if (!['e', 'c'].includes(m.type)) return
    if (local) this.waiting = 0
    if (m.action === 'place' && pos(m.point)) {
      if (old) this.release(old)
      const p = V(...m.point),
        mesh = this.obtain(m.type, p)
      this.devices.set(key, { ...m, p, mesh, age: m.age || 0, watch: -1, wind: 0 })
      if (local && m.type === 'c') s.c = 0
      if (!m.restore) fx.latch()
    } else if (old && m.action === 'remove') {
      this.release(old)
      this.devices.delete(key)
      if (local) {
        s.timers[m.type] = m.time
        if (m.type === 'c') s.c = 0
        if (m.reason === 'destroy') this.message('Thiết bị bị phá')
      }
    } else if (old && m.action === 'watch') {
      old.watch = m.target
      old.wind = 0
      if (old.watch !== -1 && (local || old.watch === this.owner)) {
        this.message(local ? 'Bẫy phát hiện đối thủ' : 'Bẫy sắp kích hoạt')
        fx.click()
      }
    } else if (old && m.action === 'warp') {
      const p = this.dm.byId?.get(m.id) || this.dm.me
      if (!p?.hp || p.life !== m.life) return
      const target = old.p.clone().setY(old.p.y + 1.63 - 0.51 * p.crouch)
      g.effects.spark(p.pos, 0xffc14c, 14)
      g.effects.spark(target, 0xffdb80, 20)
      p.pos.copy(target)
      if (local) {
        g.p.copy(target)
        g.ground = old.p.y
        g.velocity.set(0, 0, 0)
        g.jump = g.vy = g.jumpBuffer = 0
        g.syncCamera()
        this.warpTime = 1.2
        s.timers.e = chamber.e.cooldown
      } else {
        p.frames.length = 0
        p.shown = 0
        p.warpUntil = this.dm.tick + Math.ceil(HZ * 0.24)
        p.warpTarget = target.clone()
        p.m.root.position.copy(old.p)
      }
      fx.dash()
    }
  }
  snapshot() {
    return [
      ...Array.from(this.devices.values(), (d) => ({
        action: 'place',
        type: d.type,
        id: d.id,
        life: d.life,
        point: d.p.toArray(),
        age: d.age,
        hp: d.hp,
        restore: true,
      })),
      ...this.fields.map((d) => ({ action: 'slow', point: d.p.toArray(), age: d.age })),
    ]
  }
  slowAt(point) {
    const p = point.clone()
    p.y = floorAt(p.x, p.z, p.y)
    this.notify({ action: 'slow', point: p.toArray() })
  }
  damage(origin, dir, limit, owner, gun) {
    if (!this.devices.size) return false
    let target,
      best = Math.min(limit, gun === 2 || gun === 5 ? 2.18 : 80)
    shot.set(origin, dir)
    for (const d of this.devices.values()) {
      if (owner === d.id) continue
      ball.center.copy(d.p)
      ball.center.y += 0.28
      ball.radius = 0.305
      if (!shot.intersectSphere(ball, point)) continue
      const distance = point.distanceTo(origin)
      if (distance < best) {
        target = d
        best = distance
      }
    }
    if (!target) return false
    const spec = shotSpec(gun)
    target.hp -= spec ? damageAt(spec, 'body', best) : gun === 4 ? 18 : 50
    this.g.effects.spark(target.p, 0xf6b348, 7)
    if (target.hp <= 0) this.drop(target, 'destroy')
    return true
  }
  drop(d, reason) {
    const time = chamber[d.type].cooldown
    const p = this.dm.byId?.get(d.id) ?? this.dm.me
    if (p?.special) p.special.ready[d.type] = this.dm.tick + time * HZ
    this.notify({ action: 'remove', type: d.type, id: d.id, life: d.life, time, reason })
  }
  scan(d, dt) {
    if (d.age < chamber.c.arm) return
    const eye = sensor.copy(d.p).setY(d.p.y + 0.38)
    const candidates = this.dm.practice ? this.dm.targets : this.dm.players
    let target,
      best = Infinity
    for (const p of candidates) {
      if (!p || !p.hp || p.id === d.id || p.shield > 0) continue
      if (d.watch !== -1 && p.id !== d.watch) continue
      const distance = eye.distanceTo(p.pos)
      if (
        distance > best ||
        (d.watch === -1 && distance > chamber.c.scan) ||
        this.power.blocks(eye, p.pos) ||
        !visible(eye, p.pos)
      )
        continue
      target = p
      best = distance
    }
    if ((target?.id ?? -1) !== d.watch) {
      this.notify({ id: d.id, life: d.life, action: 'watch', type: 'c', target: target?.id ?? -1 })
    } else if (target) {
      d.wind += dt
      if (d.wind >= chamber.c.warn) {
        this.slowAt(target.pos)
        this.drop(d, 'trigger')
      }
    }
  }
  step(dt) {
    const g = this.g,
      dm = this.dm,
      own = g.agent === CHAMBER
    if (!dm?.me) return
    if (!own && !this.devices.size && !this.fields.length && !this.slow && !this.authority) return
    if (this.authority && !dm.practice)
      for (const p of dm.players) {
        const k = p.special
        if (k?.nextQ && dm.tick >= k.nextQ) {
          k.rounds = Math.min(chamber.q.capacity, k.rounds + 1)
          k.nextQ = k.rounds < chamber.q.capacity ? dm.tick + chamber.q.cooldown * HZ : 0
        }
      }
    if (own) {
      this.shotAge += dt
      for (const name of ['warpTime', 'noticeTime', 'cool', 'waiting'])
        this[name] = Math.max(0, this[name] - dt)
      if (this.placing) {
        const at = this.placement()
        this.ring.visible = !!at
        if (at) this.ring.position.copy(at).setY(at.y + 0.038)
      }
      if (this.queued && g.hp > 0 && !dm.blocked && !this.power.cast && !this.lock) {
        this.queued = false
        this.fire()
      }
    }
    for (const d of this.devices.values()) {
      d.age += dt
      if (this.authority) {
        if (d.type === 'c') this.scan(d, dt)
        if (d.teleport > 0 && (d.teleport -= dt) <= 0)
          this.notify({ action: 'warp', id: d.id, life: d.life, type: d.type })
      }
      d.mesh.rotation.y = d.age * (d.watch === -1 ? 1.1 : 9)
      const scale = Math.min(1, d.age * 4) * (d.watch === -1 ? 1 : 1.14 + 0.16 * Math.sin(d.age * 24))
      d.mesh.scale.setScalar(scale)
    }
    this.slow = 0
    for (let i = this.fields.length - 1; i >= 0; i--) {
      const d = this.fields[i]
      d.age += dt
      if (d.age >= chamber.slow.duration) {
        this.release(d)
        this.fields.splice(i, 1)
        continue
      }
      d.mesh.material.uniforms.age.value = d.age
      d.mesh.scale.setScalar(Math.min(1, d.age * 6))
      if (dist(g.p, d.p) <= chamber.slow.radius && Math.abs(g.p.y - d.p.y) < 2.5) this.slow = 1
    }
  }
  fire() {
    const g = this.g,
      s = this.power.stock
    if (!this.busy) return false
    if (this.lock || this.waiting) return true
    if (this.power.cast) {
      this.queued = true
      return true
    }
    if (this.placing) {
      const at = this.placement()
      if (!at) {
        this.message('Vị trí không hợp lệ')
        return true
      }
      const type = this.placing
      this.stow()
      g.fire = false
      this.power.windup(chamber[type].recovery)
      this.send('place', type, at)
      return true
    }
    if (this.cool || !this.active) return true
    const gun = this.active,
      spec = this.spec,
      ads = g.aim > 0.95,
      pistol = gun === HEADHUNTER
    if (pistol) {
      if (!s.q) return true
      s.q--
      if (!s.timers.q) s.timers.q = chamber.q.cooldown
    } else {
      if (!this.tour) return true
      this.tour--
      g.zoom = false
    }
    this.cool = 1 / spec.rps
    this.shotAge = 0
    g.stats.shots++
    const cone = (spreadDegrees(spec, g, ads) * Math.PI) / 180
    const angle = Math.random() * Math.PI * 2,
      r = Math.sqrt(Math.random()) * Math.tan(cone)
    const dir = V(r * Math.cos(angle), r * Math.sin(angle), -1)
      .normalize()
      .applyQuaternion(g.aimQuaternion())
    const { part, end, target } = g.trace(g.p, dir, g.rivals, spec)
    const origin = V(ads ? 0 : 0.14, -0.09, -0.63)
      .applyQuaternion(g.camera.quaternion)
      .add(g.p)
    g.effects.trail(origin, end, pistol ? 0xffc746 : 0xff8c29)
    if (!target) g.effects.spark(end, 0xffbb4f, 6)
    if (pistol) fx.headhunter()
    else fx.operator(g)
    g.lastCone = (cone * 180) / Math.PI
    g.dm.shot(dir, part, end, gun, ads)
    if (pistol) {
      const [side, up] = spray(1, this.shot++, 0, g.spread, g.kick, 0, ads)
      const damp = (1 - g.aim * 0.18) * (1 - g.crouch * 0.34)
      g.recoilTime = 0
      g.recoilDamp = damp
      g.kick += up * damp
      g.kickSide += side * damp
      g.shove = 1
      g.roll = Math.max(-1, Math.min(1, side * 80))
      g.viewPunch = Math.min(1.8, g.viewPunch + 0.42 + up * 5.2)
      g.viewRoll = Math.max(-1.1, Math.min(1.1, g.viewRoll + side * 3.4))
      g.syncCamera()
      g.spread = Math.min(1, g.spread + 0.5)
    } else g.viewPunch = 0.9
    if (!(pistol ? s.q : this.tour)) {
      this.stow()
      g.fire = false
      g.swap = g.swapDuration = pistol ? 0.5 : 1
    }
    return true
  }
  hint() {
    if (this.noticeTime) return this.notice
    if (this.lock) return 'Dịch chuyển'
    if (this.placing && !this.ring.visible) return 'Nhắm vào mặt đất trống'
    if (this.placing) return 'Bắn để đặt ' + (this.placing === 'c' ? 'bẫy' : 'neo') + ' · Chuột phải để hủy'
    if (this.anchor && this.inRange && !this.power.stock.timers.e) return keyLabel('KeyE') + ' · Dịch chuyển'
    if (this.devices.has(uid(this.owner, 'c')) || this.anchor) return keyLabel('KeyG') + ' · Nhắm để thu hồi'
    return ''
  }
  pose() {
    return poseChamber(this.g, this)
  }
}
