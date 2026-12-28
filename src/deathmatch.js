import { startKit, authorizeShot } from './chamber.js'
import { CHAMBER, HEADHUNTER, TOUR } from './abilities.js'
import { skinIndex } from './finishes.js'
import { scorePortraits, killRow } from './skill-bar.js'
import { acceptPower } from './ability-host.js'
import { jet, neon, stock, award, abilityDamage, ultCost } from './abilities.js'
import { Mesh, RingGeometry } from 'three'
import { V, group, box, mat, pack } from './mesh.js'
import { elevation, floorAt, visible, clamp } from './arena.js'
import { fx } from './sound.js'
import { halo } from './impact.js'
import { chat, chatText } from './chat.js'
import { OP, OP_HIT, guns, shotSpec, interval, damageAt, drawTime } from './gun-stats.js'

const $ = (id) => document.getElementById(id)
import { HZ, MOTION, PROTOCOL, STRIDE, encode, receive, remember, interpolate } from './replication.js'
import { keyLabel } from './keymap.js'
import { publish } from './api.js'
const triple = (v, max = 27) =>
  Array.isArray(v) && v.length === 3 && v.every((n) => Number.isFinite(n) && Math.abs(n) <= max)
const weapons = [
  guns[0].name,
  guns[1].name,
  'PRIME',
  'PHI DAO',
  'TIA ĐIỆN',
  'PRIME',
  guns[OP].name,
  'HEADHUNTER',
  'TOUR DE FORCE',
]
const clean = (s) =>
  typeof s === 'string'
    ? s
        .replace(/[^\p{L}\p{N} ._-]/gu, '')
        .trim()
        .slice(0, 16)
    : ''
function damage(gun, part, meters, retained, burst) {
  if (gun === 5 || gun === 2) return gun === 5 ? 100 : 75
  if (gun === 3 || gun === 4) return abilityDamage(gun, part, meters, burst)
  return damageAt(shotSpec(gun), part, meters, retained)
}

const goal = 40,
  seconds = 540,
  respawn = 1.5
// Each spawn faces a route into the arena. Score alternatives against live
// opponents at respawn time so players don't reappear in the same firefight.
export const points = [
  [0, 19],
  [-14, 15],
  [16, 14],
  [-16, -11],
  [15, -15],
  [0, -19],
  [-5, 0],
  [5, 4],
  [-17, -4],
  [17, -4],
  [-10, -18],
  [8, -18],
  [-16, 8],
  [14, 9],
  [1, 6],
  [-2, -9],
  [-16, 18],
  [16, 19],
  [-13, -5],
  [18, 3],
  [-8, 16],
  [5, -8],
].map(([x, z]) => V(x, 1.58 + elevation(z), z))
const dist2 = (p, q) => (p.x - q.x) ** 2 + (p.z - q.z) ** 2

function makePickup(parent) {
  const root = group(parent),
    light = mat(0x4effba, true),
    rim = mat(0x073b38, true)
  for (const [w, h] of [
    [0.55, 0.19],
    [0.19, 0.55],
  ]) {
    box(root, 0, 0, 0, w + 0.055, h + 0.055, 0.1, rim)
    box(root, 0, 0, 0, w, h, 0.12, light)
  }
  pack(root, false, false)
  root.visible = false
  return root
}

export class Deathmatch {
  constructor(game, room) {
    this.game = game
    this.room = room
    this.players = []
    this.byId = new Map()
    this.kits = game.kits ??= Array.from({ length: 12 }, () => makePickup(game.scene))
    this.kitIndex = 0
    this.epoch = PROTOCOL
    this.tick = 0
    this.hostTick = -1
    this.delay = 0
    this.local = new Float32Array(MOTION)
    this.world = Array.from({ length: 9 }, (_, n) => new Float32Array(4 + n * STRIDE))
    this.wait = this.notice = 0
    this.finished = false
    this.running = false
    this.message = ''
    this.metrics = room.metrics()
    this.place = 1
    game.time = seconds
    this.hide()
    this.rank()
    room.connect(this)
  }
  get blocked() {
    return !this.me || this.finished || !!this.delay || !this.me.hp
  }
  identity() {
    const g = this.game
    return {
      agent: g.agent,
      primary: g.primary,
      opSkin: +(g.options.opSkin === 1),
      rifleSkin: skinIndex(g.options.rifleSkin),
      sheriffSkin: skinIndex(g.options.sheriffSkin),
      name: clean(g.options.nickname),
    }
  }
  name(p) {
    return p === this.me ? 'BẠN' : p.name
  }
  sendChat(text) {
    const body = chatText(text)
    if (!body) return
    chat.line('BẠN', body, true)
    this.room.send({ op: 'chat', epoch: this.epoch, text: body })
  }
  hide() {
    fx.stopOperator(this.game)
    for (const p of this.players) fx.stopOperator(p)
    $('dmBoard').hidden = $('dmLife').hidden = $('roundMsg').hidden = true
    for (const kit of this.kits) kit.visible = false
  }
  initHost() {
    this.add({ id: 0, ...this.identity() })
    this.spawn(this.me, points[0])
    this.rank()
  }
  add(data) {
    const g = this.game,
      id = data.id
    if (!Number.isSafeInteger(id) || id < 0 || this.byId.has(id) || this.players.length >= 8) return
    const p = {
      id,
      name: clean(data.name) || 'Player ' + (id + 1),
      agent: data.agent === CHAMBER ? CHAMBER : +(data.agent === 1),
      opSkin: +(data.opSkin === 1),
      rifleSkin: skinIndex(data.rifleSkin),
      sheriffSkin: skinIndex(data.sheriffSkin),
      primary: data.primary === OP ? OP : 0,
      kills: 0,
      deaths: 0,
      life: 0,
      hp: 0,
      pos: V(),
      history: Array.from({ length: 48 }, () => ({ pos: V() })),
      buffers: Array.from({ length: 16 }, () => new Float32Array(8)),
      frames: [],
      next: 0,
    }
    if (id === this.room.id) {
      this.me = p
      p.pos = g.p
    } else {
      const slot = g.pool.find((o) => !o.busy)
      if (!slot) return
      slot.busy = true
      p.slot = slot
      slot.glow ??= halo(slot.m.root, 0x94efff, 1)
      slot.glow.visible = false
      p.m = slot.m
      p.m.select(p.agent)
      p.m.sniper.setSkin(p.opSkin)
      p.m.rifle.setSkin(p.rifleSkin)
      p.m.pistol.setSkin(p.sheriffSkin)
      if (!slot.guard) {
        slot.guard = new Mesh(new RingGeometry(0.45, 0.49, 28), mat(0x7befed, true))
        slot.guard.rotation.x = -Math.PI / 2
        slot.guard.position.y = 0.035
        p.m.root.add(slot.guard)
      }
      p.guard = slot.guard
      g.rivals.push(p)
      g.warmSpawn?.(p.agent)
    }
    this.players.push(p)
    this.byId.set(id, p)
    return p
  }
  describe(p) {
    const { id, name, agent, primary, gun, life, kills, deaths, hp, shield, wait, yaw } = p
    return {
      id,
      name,
      agent,
      primary,
      opSkin: p.opSkin,
      rifleSkin: p.rifleSkin,
      sheriffSkin: p.sheriffSkin,
      gun,
      life,
      kills,
      deaths,
      hp,
      shield,
      wait,
      yaw,
      point: p.pos.toArray(),
      points: p.stock.points,
      signature: p.stock.needed,
      wind: p === this.me ? this.game.power.prime + this.game.power.window : p.wind,
      rush: p === this.me ? this.game.dash : p.rush,
      ultLeft: Math.max(0, p.ult - this.tick),
      wielding: p.wielding,
      held: p.special?.held || 0,
    }
  }
  spawn(p, point, state) {
    const g = this.game
    g.power.kit.removeOwner(p.id)
    Object.assign(p, {
      hp: 150,
      shield: 2,
      wait: 0,
      death: 0,
      stun: 0,
      marked: 0,
      swing: 0,
      flash: 0,
      life: p.life + 1,
      gun: p.primary,
      crouch: 0,
      pitch: 0,
      pace: 0,
      ads: false,
      vx: 0,
      vz: 0,
      yaw: Math.atan2(point.x, point.z),
      shown: 0,
      received: -1,
      directAt: -Infinity,
      relayed: false,
      lastDamageAt: -1,
      warpUntil: 0,
      lastOp: -Infinity,
      lastShot: -Infinity,
      fireGap: 0,
      equippedAt: 0,
      reloadAt: 0,
      ammo: guns.map((g) => ({ mag: g.size, reserve: g.stock })),
      lastGun: -1,
      special: p.agent === CHAMBER ? startKit() : null,
      stock: stock(p.agent, state?.points ?? p.stock?.points ?? (this.running ? 0 : ultCost)),
      primeAt: -Infinity,
      steerUntil: 0,
      lastTurn: -Infinity,
      castEnd: 0,
      beamLeft: neon.beam.count,
      beamLast: -Infinity,
      wielding: false,
      wind: 0,
      rush: 0,
      aura: 0,
      volleyTick: -1,
      trailClock: 0,
      ult: 0,
      blades: 0,
      strafe: p.id % 2 ? 1 : -1,
    })
    if (state) {
      for (const prop of ['life', 'kills', 'deaths', 'gun', 'hp', 'shield', 'wait', 'yaw'])
        p[prop] = state[prop]
    }
    if (state) {
      p.stock.needed = state.signature || 0
      p.wind = state.wind || 0
      p.rush = state.rush || 0
      p.ult = state.ultLeft ? this.tick + state.ultLeft : 0
      p.aura = (state.ultLeft || 0) / HZ
      p.wielding = !!state.wielding
      if (p.special) p.special.held = state.held || 0
    }
    p.hudFrame?.classList.toggle('down', !p.hp)
    p.frames.length = 0
    if (p === this.me) {
      g.resetLife(true)
      g.power.stock = { ...p.stock }
      g.hp = Math.min(100, p.hp)
      g.armor = Math.max(0, p.hp - 100)
      g.ground = elevation(point.z)
      g.yaw = p.yaw
      this.wait = this.notice = 0
    } else {
      const m = p.m
      p.slot.glow.visible = false
      m.equip(p.special?.held || (p.wielding ? -1 : p.gun))
      m.root.visible = !!p.hp
      m.rig.rotation.set(0, 0, 0)
      m.rig.position.set(0, 0, 0)
      m.rig.scale.setScalar(1)
      m.body.rotation.set(0, 0, 0)
      m.flare.visible = m.dazed.visible = false
      m.root.rotation.y = p.yaw + Math.PI
      m.root.position.set(point.x, state ? point.y - 1.63 + 0.51 * p.crouch : elevation(point.z), point.z)
      p.guard.visible = p.shield > 0
    }
    p.pos.set(point.x, state ? point.y : 1.63 + elevation(point.z), point.z)
    p.start = p.pos.clone()
    if (p === this.me) g.syncCamera()
    publish('respawn', { id: p.id, tick: this.tick, pos: p.pos.toArray() })
  }
  reset() {
    this.epoch++
    this.game.time = seconds
    this.running = this.players.length > 1
    this.delay = this.running ? 2.5 : 0
    this.kitIndex = 0
    this.hide()
    this.game.power.reset()
    this.game.stats = { kills: 0, head: 0, shots: 0, hits: 0 }
    this.game.gaiaCount = this.game.gaiaTime = 0
    $('feed').replaceChildren()
    this.players.forEach((p, i) => {
      p.kills = p.deaths = 0
      p.stock = null
      this.spawn(p, points[[0, 5, 1, 4, 2, 3, 6, 7][i]])
    })
    this.rank()
    this.sync()
  }
  sync(to) {
    const data = {
      op: 'sync',
      epoch: this.epoch,
      tick: this.tick,
      time: this.game.time,
      delay: this.delay,
      players: this.players.map((p) => this.describe(p)),
      kits: this.kits.flatMap((k, i) => (k.visible ? [[i, k.position.x, k.position.z, k.life]] : [])),
    }
    const send = (packet) =>
      to === undefined ? this.room.send(packet) : this.room.links.get(to)?.send(packet)
    send(data)
    // Keep a crowded map below the reliable channel's 8 KiB packet limit.
    for (const item of this.game.power.kit.snapshot()) send({ ...item, op: 'chamber', epoch: this.epoch })
    const zones = this.game.power.snapshot()
    for (let i = 0; i < zones.length; i += 8)
      send({ op: 'zones', epoch: this.epoch, zones: zones.slice(i, i + 8) })
  }
  join(id, m) {
    if (this.finished || this.byId.has(id)) return
    const p = this.add({
      id,
      agent: m.agent,
      name: m.name,
      primary: m.primary,
      opSkin: m.opSkin,
      rifleSkin: m.rifleSkin,
      sheriffSkin: m.sheriffSkin,
    })
    if (!p) return
    if (this.players.length === 2) return this.reset()
    this.spawn(p, this.location(p))
    this.room.send({ op: 'arrive', entry: this.describe(p), epoch: this.epoch }, id)
    this.sync(id)
    this.rank()
  }
  depart(id) {
    const p = this.byId.get(id)
    if (!p || p === this.me || this.finished) return
    this.room.notify(p.name + ' đã rời phòng.')
    this.remove(p)
    if (this.room.host) {
      this.room.send({ op: 'left', id, epoch: this.epoch })
      if (this.players.length === 1) return this.reset()
    }
    this.rank()
  }
  remove(p) {
    this.game.power.kit.removeOwner(p.id)
    fx.stopOperator(p)
    p.slot.busy = p.m.root.visible = false
    this.byId.delete(p.id)
    this.players.splice(this.players.indexOf(p), 1)
    const list = this.game.rivals
    list.splice(list.indexOf(p), 1)
  }
  load(m) {
    if (!Array.isArray(m.players) || m.players.length > 8 || !m.players.some((p) => p.id === this.room.id))
      return
    const g = this.game
    for (const p of [...g.rivals]) this.remove(p)
    this.byId.clear()
    g.power.reset()
    this.players = []
    this.hide()
    g.time = m.time
    this.delay = m.delay
    this.epoch = m.epoch
    this.hostTick = m.tick
    this.running = m.players.length > 1
    g.stats = { kills: 0, head: 0, shots: 0, hits: 0 }
    g.gaiaCount = g.gaiaTime = 0
    $('feed').replaceChildren()
    for (const row of m.players) {
      const p = this.add(row)
      if (p) this.spawn(p, V(...row.point), row)
    }
    for (const [i, x, z, life] of m.kits) this.drop(i, x, z, life)
    this.room.synced()
    this.rank()
  }
  location(player) {
    let best = -Infinity,
      pick
    for (const point of points) {
      let nearest = 24 * 24,
        seen = 0
      for (const p of this.players)
        if (p !== player && p.hp > 0) {
          const d = dist2(point, p.pos)
          nearest = Math.min(nearest, d)
          if (d < 900 && visible(point, p.pos)) seen++
        }
      const score =
        Math.sqrt(nearest) -
        seen * 5 -
        (nearest < 49 ? 30 : 0) -
        (dist2(point, player.pos) < 25 ? 10 : 0) +
        Math.random() * 6
      if (score > best) {
        best = score
        pick = point
      }
    }
    return pick
  }
  receive(id, a) {
    receive(this, id, a)
  }
  emit(op, data = {}) {
    if (!this.me || this.finished) return
    const m = { ...data, op, id: this.me.id, epoch: this.epoch, life: this.me.life, tick: this.tick }
    if (op === 'equip')
      publish('equip', { id: this.me.id, gun: m.gun, quick: m.quick === true, tick: this.tick })
    else if (op === 'power') publish('ability', { id: this.me.id, key: m.key, tick: this.tick })
    if (op === 'equip') {
      this.me.gun = m.gun
      this.me.primary = this.game.primary
    } else if (op === 'skin') {
      this.me.opSkin = m.opSkin
      this.me.sheriffSkin = m.skin
      this.me.rifleSkin = m.rifleSkin
    } else if (op !== 'reload' && op !== 'cancelReload' && op !== 'steer') this.me.shield = 0
    if (this.room.host) this.handle(this.me, m)
    else this.room.send(m)
  }
  shot(dir, part, end, gun, ads = false, burst = false) {
    const m = {
      gun,
      burst,
      ads,
      dir: dir.toArray(),
      from: this.game.p.toArray(),
      seen: Math.max(0, this.hostTick - 2),
    }
    this.emit('shot', m)
    publish('shot', { ...m, id: this.me?.id ?? 0, tick: this.tick })
  }
  command(id, m) {
    if (this.finished) return
    if (this.room.host) {
      if (m.op === 'hello') return this.join(id, m)
      if (m.op === 'chat') {
        const p = this.byId.get(id),
          body = chatText(m.text)
        if (!p || !body) return
        chat.line(p.name, body)
        this.room.send({ op: 'chat', name: p.name, text: body }, id)
        return
      }
      const p = this.byId.get(id)
      if (p && (m.life === p.life || m.op === 'skin') && m.epoch === this.epoch) this.handle(p, { ...m, id })
      return
    }
    if (id !== 0) return
    if (m.op === 'chat') {
      const body = chatText(m.text)
      if (body) chat.line(clean(m.name) || 'Player', body)
      return
    }
    if (m.op === 'sync') return this.load(m)
    if (m.epoch !== this.epoch || !this.me) return
    if (m.op === 'chamber') return this.game.power.kit.apply(m)
    if (m.op === 'zones' && Array.isArray(m.zones) && m.zones.length <= 8)
      return this.game.power.restore(m.zones)
    if (m.op === 'arrive') {
      const p = this.add(m.entry)
      if (p) this.spawn(p, V(...m.entry.point), m.entry)
      this.rank()
      return
    }
    if (m.op === 'left') return this.depart(m.id)
    if (m.op === 'end') {
      this.game.time = m.time
      this.finish()
      return
    }
    if (m.op === 'heal') return this.heal(m.id, m.kit)
    if (m.op === 'hit') return this.applyHit(m)
    const p = this.byId.get(m.id)
    if (!p) return
    if (m.op === 'spawn') return this.spawn(p, V(...m.point), m)
    if (p !== this.me && (m.life === p.life || m.op === 'skin')) this.play(p, m)
  }
  handle(p, m) {
    if (m.op === 'skin') {
      if (m.skin !== skinIndex(m.skin)) return
      if (p !== this.me) this.play(p, m)
      this.room.send(
        {
          op: 'skin',
          epoch: this.epoch,
          id: p.id,
          life: p.life,
          skin: m.skin,
          rifleSkin: p.rifleSkin,
          opSkin: p.opSkin,
        },
        p.id,
      )
      return
    }
    // For guests, ordered messages carry the tick at which the action began.
    // Complete reloads on that timeline even when packets arrive together.
    if (p !== this.me) {
      if (!Number.isSafeInteger(m.tick) || m.tick < 0) return
      if (p.reloadAt && m.tick >= p.reloadAt) {
        const a = p.ammo[p.gun],
          n = Math.min(guns[p.gun].size - a.mag, a.reserve)
        a.mag += n
        a.reserve -= n
        p.reloadAt = 0
      }
      if (m.op === 'reload') {
        const a = p.ammo[p.gun]
        if (m.gun === p.gun && a.mag < guns[p.gun].size && a.reserve > 0 && !p.reloadAt) {
          p.reloadAt = m.tick + Math.ceil(guns[p.gun].reload * HZ)
        }
        return
      }
      if (m.op === 'cancelReload') p.reloadAt = 0
    }
    if (m.op === 'equip' && [0, 1, 2, OP].includes(m.gun)) {
      if (p !== this.me) p.equippedAt = m.tick + Math.floor(drawTime(m.gun, p.gun, m.quick === true) * HZ)
      p.reloadAt = 0
      p.gun = m.gun
      if (p.special) p.special.held = 0
      if (m.gun === 0 || m.gun === OP) p.primary = m.gun
      p.wielding = false
      if (p !== this.me) this.play(p, m)
      this.room.send({ op: 'equip', epoch: this.epoch, id: p.id, life: p.life, gun: m.gun }, p.id)
      return
    }
    if (!p.hp || this.delay > 0) return
    if (m.op === 'device') {
      this.game.power.kit.command(p, m)
      return
    }
    if (m.op === 'shot') return this.resolve(p, m)
    if (m.op === 'steer') {
      if (
        p.agent ||
        m.tick > p.steerUntil ||
        m.tick - p.lastTurn < 4 ||
        !triple(m.dir, 1.01) ||
        Math.abs(V(...m.dir).length() - 1) > 0.01
      )
        return
      p.lastTurn = m.tick
    } else if (m.op === 'power') {
      if (!acceptPower(p, m, this.tick)) return
      if (['KeyC', 'KeyQ', 'KeyX', 'resume'].includes(m.key)) p.reloadAt = 0
    } else return
    p.shield = 0
    if (p !== this.me) this.play(p, m)
    this.room.send(m, p.id)
  }
  play(p, m) {
    const g = this.game
    if (m.op === 'skin') {
      p.opSkin = +(m.opSkin === 1)
      p.rifleSkin = skinIndex(m.rifleSkin)
      p.m.sniper.setSkin(p.opSkin)
      p.m.rifle.setSkin(p.rifleSkin)
      p.sheriffSkin = skinIndex(m.skin)
      p.m.pistol.setSkin(p.sheriffSkin)
    } else if (m.op === 'equip') {
      publish('equip', { id: p.id, gun: m.gun, quick: m.quick === true, tick: this.tick })
      p.gun = m.gun
      p.wielding = false
      p.m.equip(m.gun)
      p.swing = p.flash = 0
    } else if (m.op === 'steer') {
      g.power.steer(p.id, V(...m.dir))
    } else if (m.op === 'power') {
      if (p.agent === CHAMBER) {
        publish('ability', { id: p.id, key: m.key, tick: this.tick })
        p.special.held = m.key === 'KeyQ' ? HEADHUNTER : m.key === 'KeyX' ? TOUR : 0
        p.wielding = !!p.special.held
        p.m.equip(p.special.held || p.gun)
        return
      }
      publish('ability', { id: p.id, key: m.key, tick: this.tick })
      if (m.key === 'KeyX' || m.key === 'resume') {
        p.wielding = true
        p.m.equip(-1)
        if (m.key === 'KeyX') p.aura = p.agent ? neon.beam.duration : Infinity
        fx.pulse(!!p.agent, true)
      } else if (m.key === 'stow') {
        p.wielding = false
        p.m.equip(p.gun)
      } else if (m.key === 'prime') p.wind = jet.dash.prepare + jet.dash.window
      else if (m.key === 'slide' || m.key === 'dash' || (m.key === 'KeyQ' && !p.agent)) {
        p.wind = 0
        p.rush = m.key === 'slide' ? neon.sprint.slide : m.key === 'dash' ? jet.dash.time : jet.lift.time
        fx.dash()
      } else if (m.key === 'KeyC' || m.key === 'KeyQ')
        g.power.project(m.key, p.agent, V(...m.p), V(...m.dir), true, p.id)
    } else if (m.op === 'shot') {
      publish('shot', { id: p.id, gun: m.gun, from: m.from, dir: m.dir, tick: this.tick, seen: m.seen })
      if (m.gun === 2 || m.gun === 5) {
        p.swing = 0.32
        fx.slice()
        return
      }
      p.flash = 0.068
      publish('flash', { id: p.id, pos: p.m.flare.getWorldPosition(V()).toArray(), v: 1 })
      p.marked = 0.82
      const dx = p.pos.x - g.p.x,
        dz = p.pos.z - g.p.z,
        dist = Math.hypot(dx, dz)
      const pan = clamp((Math.cos(g.yaw) * dx - Math.sin(g.yaw) * dz) / Math.max(1, dist), -1, 1)
      if (m.gun === OP_HIT || m.gun === TOUR) fx.operator(p, true, pan, dist)
      else if (m.gun === HEADHUNTER) fx.trigger(true, true, pan, dist)
      else if (m.gun >= 3) fx.pulse(m.gun === 4)
      else fx.trigger(!!m.gun, true, pan, dist)
      g.effects.trail(p.m.flare.getWorldPosition(V()), V(...m.end), m.gun === 4 ? 0x73f9ff : 0xffa853)
    }
  }
  resolve(p, m) {
    const { gun } = m
    if (
      !Number.isInteger(gun) ||
      !weapons[gun] ||
      !triple(m.from) ||
      !triple(m.dir, 1.01) ||
      !Number.isSafeInteger(m.tick) ||
      !Number.isSafeInteger(m.seen)
    )
      return
    const origin = V(...m.from),
      dir = V(...m.dir)
    if (Math.abs(dir.length() - 1) > 0.01 || origin.distanceTo(p.pos) > 5.6 || !visible(origin, p.pos)) return
    const special = gun === HEADHUNTER || gun === TOUR
    if (p.special && ((this.tick < p.special.lock && gun !== HEADHUNTER) || (!special && p.special.held)))
      return
    const ult = gun === 3 || gun === 4
    if (special) {
      if (p.agent !== CHAMBER || p.special.held !== gun) return
    } else if (ult) {
      if (
        !p.wielding ||
        m.tick < p.castEnd ||
        gun !== 3 + p.agent ||
        this.tick > p.ult + 8 ||
        !p.ult ||
        (gun === 3 && p.blades <= 0)
      )
        return
    } else if ((gun === OP_HIT ? OP : gun === 5 ? 2 : gun) !== p.gun) return
    // Limit bursts by sender tick and host time. Five Jett knives can share a tick.
    const spec = shotSpec(gun)
    const burst = gun === 3 && m.burst === true
    const gap = spec
      ? Math.floor(HZ * interval(spec, m.ads === true))
      : [0, 0, 60, Math.floor(HZ / jet.knives.rate), Math.floor(HZ / neon.beam.rate), 99][gun]
    if (
      (!(burst && p.volleyTick === m.tick) && m.tick - p.lastShot < (p.lastGun === gun ? p.fireGap : 0)) ||
      (gun === OP_HIT && this.tick - p.lastOp < gap - 24)
    )
      return
    if (special) {
      if (!authorizeShot(p, m, this.tick)) return
    } else if (p !== this.me && spec) {
      if (m.tick < p.equippedAt || p.reloadAt || !p.ammo[p.gun].mag) return
      p.ammo[p.gun].mag--
    }
    p.fireGap = gap
    if (gun === OP_HIT) p.lastOp = this.tick
    if (gun === 3) {
      p.blades--
      p.volleyTick = burst ? m.tick : -1
    }
    if (gun === 4) {
      const dt = (m.tick - p.beamLast) / HZ
      const left = Math.min(
        neon.beam.count,
        p.beamLeft + Math.max(0, dt - neon.beam.regenDelay) * neon.beam.regen,
      )
      if (left < 1 || (dt > neon.beam.regenDelay && left < neon.beam.min)) return
      p.beamLeft = left - 1
      p.beamLast = m.tick
    }
    p.lastShot = m.tick
    p.lastGun = gun
    p.shield = 0
    const seen = p === this.me ? this.tick : clamp(m.seen, this.tick - 40, this.tick)
    const targets = []
    for (const other of this.players)
      if (other !== p && other.hp > 0 && !other.shield) {
        const h = other.history[seen % 48]
        const pos = p !== this.me && h.tick === seen && h.life === other.life ? h : other
        targets.push({ player: other, hp: other.hp, pos: pos.pos, crouch: pos.crouch })
      }
    let { part, end, closest, target, retained } = this.game.trace(origin, dir, targets, spec)
    const event = { op: 'shot', epoch: this.epoch, id: p.id, life: p.life, gun, end: end.toArray() }
    if (p !== this.me) this.play(p, event)
    this.room.send(event, p.id)
    if (this.game.power.kit.damage(origin, dir, closest, p.id, gun)) return
    if (!target || !this.running || ((gun === 2 || gun === 5) && closest > 2.18)) return
    do {
      const victim = target.player
      const hp = Math.max(0, victim.hp - damage(gun, part, closest, retained, burst))
      const hit = {
        op: 'hit',
        epoch: this.epoch,
        attacker: p.id,
        victim: victim.id,
        part,
        gun,
        dmg: Math.max(0, victim.hp - hp),
        hp,
        pos: end.toArray(),
        tick: this.tick,
        kit: this.kitIndex % this.kits.length,
        burst,
      }
      if (!hit.hp) this.kitIndex++
      this.applyHit(hit)
      if (gun !== 4 || this.finished) break
      targets.splice(targets.indexOf(target), 1)
      ;({ part, end, closest, target, retained } = this.game.trace(origin, dir, targets))
    } while (target)
  }
  applyHit(m) {
    const g = this.game,
      attacker = this.byId.get(m.attacker),
      victim = this.byId.get(m.victim)
    if (!attacker || !victim || !victim.hp) return
    // Every client gets the same hit so killfeeds, health bars and API
    // listeners agree instead of guessing from the shooter's report.
    if (this.room.host) this.room.send(m)
    victim.hp = m.hp
    victim.lastDamageAt = m.tick
    if (attacker === this.me) g.confirmHit(victim, m.part === 'head', V(...m.pos), m.gun)
    if (victim === this.me) {
      g.hp = Math.min(100, m.hp)
      g.armor = Math.max(0, m.hp - 100)
      g.damage = 0.49
      g.attackAngle = Math.atan2(attacker.pos.x - g.p.x, g.p.z - attacker.pos.z)
      fx.hurt()
    }
    publish('hit', {
      attacker: attacker.id,
      victim: victim.id,
      part: m.part,
      gun: m.gun,
      dmg: m.dmg || 0,
      hp: m.hp,
      pos: m.pos,
      tick: m.tick,
    })
    if (m.hp) return
    g.power.kit.removeOwner(victim.id)
    if (m.gun === TOUR && this.room.host) g.power.kit.slowAt(victim.pos)
    if (victim === this.me) g.cancelOperatorCycle()
    attacker.kills++
    victim.deaths++
    if (victim.slot) victim.slot.glow.visible = false
    victim.wait = respawn
    victim.death = 0
    award(attacker.stock, 3)
    award(victim.stock, 0)
    publish('kill', {
      attacker: attacker.id,
      victim: victim.id,
      part: m.part,
      gun: m.gun,
      tick: m.tick,
      kills: attacker.kills,
      deaths: victim.deaths,
    })
    if (m.gun === 3 && !m.burst) attacker.blades = jet.knives.count
    if (attacker.agent === 1 && attacker.ult > this.tick) {
      attacker.ult = this.tick + HZ * neon.beam.duration
      attacker.aura = neon.beam.duration
    }
    const ammo = attacker === this.me ? g.ammo : attacker.ammo
    if (m.gun === OP_HIT) ammo[OP].mag = Math.min(guns[OP].size, ammo[OP].mag + 2)
    if (m.gun === 0 || m.gun === 1) ammo[m.gun].mag = guns[m.gun].size
    if (attacker === this.me) {
      g.power.credit(true, m.gun, m.burst)
    }
    if (victim === this.me) {
      g.power.credit(false)
      this.killer = this.name(attacker)
      this.notice = 0
      g.clearControls()
      g.gaiaCount = g.gaiaTime = g.aim = g.damage = g.hit = g.ribbon = g.reload = 0
      g.syncCamera()
    }
    this.drop(m.kit, victim.pos.x, victim.pos.z, 6)
    const line = killRow(
      attacker,
      victim,
      this.me,
      this.name(attacker),
      this.name(victim),
      m.gun === 0 && attacker.rifleSkin === 1 ? 'GAIA' : weapons[m.gun],
      m.gun,
      m.part === 'head',
    )
    line.life = 3
    const feed = $('feed')
    feed.append(line)
    while (feed.childElementCount > 4) feed.firstElementChild.remove()
    this.rank()
    if (this.room.host && attacker.kills >= goal) this.finish()
  }
  drop(i, x, z, life) {
    const kit = this.kits[i]
    if (!kit) return
    kit.visible = true
    kit.life = life
    kit.floor = floorAt(x, z)
    kit.position.set(x, kit.floor + 0.63, z)
  }
  heal(id, i) {
    const p = this.byId.get(id)
    if (!p || !p.hp || !this.kits[i]) return
    this.kits[i].visible = false
    p.hp = 150
    if (p === this.me) {
      const g = this.game
      g.hp = 100
      g.armor = 50
      g.damage = 0
      this.notice = 0.95
      fx.click()
    }
  }
  pickups(dt) {
    const g = this.game
    for (const [i, kit] of this.kits.entries())
      if (kit.visible) {
        kit.life -= dt
        if (kit.life <= 0) {
          kit.visible = false
          continue
        }
        kit.position.y = kit.floor + 0.66 + 0.055 * Math.sin(this.tick / 32)
        kit.rotation.y = Math.atan2(g.p.x - kit.position.x, g.p.z - kit.position.z)
        kit.scale.setScalar(Math.min(1, kit.life * 2))
        if (this.room.host)
          for (const p of this.players) {
            if (
              !p.hp ||
              p.hp >= 150 ||
              dist2(p.pos, kit.position) > 1.45 ||
              Math.abs(p.pos.y - kit.position.y) > 1.65 ||
              !visible(p.pos, kit.position)
            )
              continue
            this.room.send({ op: 'heal', epoch: this.epoch, id: p.id, kit: i })
            this.heal(p.id, i)
            break
          }
      }
  }
  rank() {
    this.standings = [...this.players].sort((a, b) => b.kills - a.kills || a.deaths - b.deaths || a.id - b.id)
    this.place = this.standings.indexOf(this.me) + 1
    const rival = this.standings.find((p) => p !== this.me)
    $('blue').textContent = this.me?.kills || 0
    $('red').textContent = rival?.kills || 0
    $('dmLeader').textContent = rival?.name || 'CHỜ'
    $('dmRank').textContent = this.place ? '#' + this.place : '–'
    $('dmSize').textContent = this.players.length
    if (this.me)
      $('dmScore').title =
        'Hạng ' + this.place + ' / ' + this.players.length + ' · Mục tiêu 40 mạng · ' + keyLabel('Tab')
    scorePortraits(this.standings, this.me, rival)
    this.table($('dmTable'))
  }
  table(node) {
    node.replaceChildren()
    const row = (cells, me) => {
      const div = document.createElement('div')
      if (me) div.className = 'mine'
      for (const value of cells) {
        const cell = document.createElement('span')
        cell.textContent = value
        div.append(cell)
      }
      node.append(div)
    }
    row(['Hạng', 'Người chơi', 'Hạ', 'Chết'])
    this.standings.forEach((p, i) => row([i + 1, this.name(p), p.kills, p.deaths], p === this.me))
  }
  finish() {
    if (this.finished) return
    const g = this.game
    this.finished = true
    if (this.room.host) {
      this.room.post({ kind: 'finished', value: true })
      this.room.send({ op: 'end', epoch: this.epoch, time: g.time })
    }
    this.rank()
    const top = this.standings[0]
    this.won = top === this.me
    this.tied =
      top.kills === this.me.kills &&
      top.deaths === this.me.deaths &&
      this.standings.some((p) => p !== this.me && p.kills === top.kills && p.deaths === top.deaths)
    if (this.tied) this.won = false
    g.end = 2.1
    g.clearControls()
    this.wait = 0
    this.hide()
    const panel = $('roundMsg')
    panel.hidden = false
    panel.children[0].textContent = 'DEATHMATCH  /  ' + (g.time <= 0 ? 'HẾT GIỜ' : '40 MẠNG')
    panel.children[1].textContent = this.tied ? 'ĐỒNG HẠNG' : this.won ? 'CHIẾN THẮNG' : 'HẠNG ' + this.place
    panel.children[1].style.color = this.won ? 'var(--aqua)' : '#ffb094'
    panel.children[2].textContent = this.me.kills + ' hạ gục  ·  ' + this.me.deaths + ' lần chết'
    fx.win(this.won)
  }

  step(dt) {
    const g = this.game
    if (!this.me || this.finished) return
    this.tick++
    // Cosmetics only travel on a change, never in the 128 Hz movement stream.
    const skin = skinIndex(g.options.sheriffSkin)
    const rifleSkin = skinIndex(g.options.rifleSkin)
    const opSkin = +(g.options.opSkin === 1)
    if (this.me.sheriffSkin !== skin || this.me.rifleSkin !== rifleSkin || this.me.opSkin !== opSkin)
      this.emit('skin', { skin, rifleSkin, opSkin })
    this.notice = Math.max(0, this.notice - dt)
    if (this.room.host && this.running && !this.delay) {
      g.time = Math.max(0, g.time - dt)
      if (!g.time) return this.finish()
    }
    this.delay = Math.max(0, this.delay - dt)
    if (!this.blocked) g.move(dt)
    else {
      g.syncCamera()
      g.power.update(dt)
    }
    // Peers see where the gun points, not the camera punch layered on top of it.
    this.me.yaw = g.yaw - g.kickSide
    this.me.pitch = clamp(g.pitch + g.kick, -Math.PI / 2, Math.PI / 2)
    this.me.crouch = g.crouch
    this.me.ads = g.aim >= 0.82
    if (!this.delay) {
      if (g.speed > 0.05 || g.jump) this.me.shield = 0
    }
    this.gap = 0
    for (const p of this.players) {
      if (!p.hp) {
        p.wait = Math.max(0, p.wait - dt)
        if (p !== this.me) g.fall(p, dt)
        if (this.room.host && !p.wait) {
          this.spawn(p, this.location(p))
          this.room.send({ op: 'spawn', epoch: this.epoch, ...this.describe(p) })
        }
        continue
      }
      if (p !== this.me) {
        interpolate(p, dt)
        g.power.remotePose(p, dt)
        this.gap = Math.max(this.gap, p.received - p.shown)
        if (this.room.host && dist2(p.pos, p.start) > 0.04) p.shield = 0
        p.guard.visible = p.shield > 0
      }
      if (!this.delay) p.shield = Math.max(0, p.shield - dt)
      if (this.room.host) remember(p, this.tick)
    }
    this.pickups(dt)
    if (this.running) this.room.snapshot(encode(this))
    if (this.tick % 32 === 0) this.metrics = this.room.metrics()
    publish('tick', { tick: this.tick, time: g.time })
  }
  hud() {
    const g = this.game,
      p = this.me
    const banner = this.finished
      ? ''
      : this.room.status ||
        (!this.running
          ? (this.room.mode === 'quick' ? 'ĐANG TÌM NGƯỜI CHƠI' : 'ĐANG CHỜ BẠN') +
            '  ·  ' +
            keyLabel('KeyI') +
            ' MỜI BẠN'
          : this.delay
            ? 'BẮT ĐẦU SAU  ' + Math.ceil(this.delay)
            : '')
    if ($('countIn').textContent !== banner) $('countIn').textContent = banner
    const info =
      this.finished || !p || !this.running || this.delay
        ? ''
        : !p.hp
          ? (this.killer || 'Đối thủ') + ' đã hạ bạn  ·  Hồi sinh sau ' + p.wait.toFixed(1) + 's'
          : this.notice
            ? 'Đã hồi đầy máu và giáp'
            : p.shield > 0
              ? 'Bảo vệ hồi sinh  ·  ' + p.shield.toFixed(1) + 's'
              : ''
    if (this.message !== info) {
      $('dmLife').hidden = !info
      $('dmLife').textContent = this.message = info
    }
    const ping = this.running ? this.metrics.rtt + ' ms' : '—'
    if ($('ping').textContent !== ping) $('ping').textContent = ping
    $('hud').classList.toggle('respawning', !!p && !p.hp)
  }
}
