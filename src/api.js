import { clamp, visible as sightline } from './arena.js'
import { regions, stance } from './hitboxes.js'
import { createRecorder } from './recorder.js'
import { HZ } from './replication.js'
import { SHERIFF } from './gun-stats.js'
import { V } from './mesh.js'

let match = () => null
const listeners = new Map()
const session = () => match()?.dm || null
const DEG = Math.PI / 180,
  LEAD = 2 / HZ
const held = new Set(),
  timers = new Map(),
  until = new Map()
let lock = null,
  trigger = null,
  scope = null

function look(id) {
  const dm = session()
  return dm?.byId?.get(id) || dm?.players?.find((p) => p.id === id)
}

export function publish(event, data) {
  const set = listeners.get(event)
  if (!set) return
  for (const fn of set)
    try {
      fn(data)
    } catch (err) {
      console.error(err)
    }
}

function view(dm, p) {
  return {
    id: p.id,
    name: p.name,
    agent: p.agent,
    gun: p.gun,
    life: p.life,
    kills: p.kills,
    deaths: p.deaths,
    hp: p.hp,
    shield: p.shield,
    pos: [p.pos.x, p.pos.y, p.pos.z],
    yaw: p.yaw,
    pitch: p.pitch,
    crouch: p.crouch,
    alive: p.hp > 0,
    visible:
      !!p.hp && (p === dm.me || (!dm.game.power.blocks(dm.me.pos, p.pos) && sightline(dm.me.pos, p.pos))),
    velocity: [p.vx || 0, p.vz || 0],
  }
}

function state() {
  const dm = session()
  if (!dm) return null
  const room = dm.room
  return {
    tick: dm.tick,
    time: dm.game.time,
    me: dm.me ? view(dm, dm.me) : null,
    players: dm.players.map((p) => view(dm, p)),
    camera: camera(),
    room: room && {
      id: room.id,
      host: room.host,
      mode: room.mode,
      code: room.code,
      peers: room.links.size,
      status: room.status,
    },
    stats: { ...dm.game.stats },
  }
}

function camera() {
  const c = match()?.camera
  if (!c) return null
  return {
    pos: [c.position.x, c.position.y, c.position.z],
    yaw: c.rotation.y,
    pitch: c.rotation.x,
    fov: c.fov,
    aspect: c.aspect,
  }
}

function players() {
  const dm = session()
  return dm ? dm.players.map((p) => view(dm, p)) : []
}

function me() {
  const dm = session()
  return dm?.me ? view(dm, dm.me) : null
}

// The same three boxes combat.js traces, in world space.
function hitboxes(id) {
  const p = look(id)
  if (!p) return null
  const [base, scale] = stance(p.pos.y, p.crouch)
  return regions.map(([part, h, w, d]) => ({
    part,
    center: [p.pos.x, base + scale * h, p.pos.z],
    half: [w, scale * d, w],
  }))
}

function visible(id) {
  const dm = session(),
    p = look(id)
  return (
    !!p && !!p.hp && (p === dm.me || (!dm.game.power.blocks(dm.me.pos, p.pos) && sightline(dm.me.pos, p.pos)))
  )
}

// Camera assist for the coach overlay. combat.js calls it inside syncCamera
// before the rotation is written, so a locked shot follows the correction.
function aimAt(target, opt = {}) {
  if (!target || (target.id == null && (target.yaw == null || target.pitch == null)))
    throw new TypeError('riftline.aim.lock(target) needs {id, part} or {yaw, pitch}')
  const state = {
    target,
    opt: { strength: 0.28, maxRadPerTick: 0.018, fovDeg: 6, visible: true, lead: false, tremor: 0, skip: 0, ...opt },
    tick: -1,
  }
  lock = state
  const handle = {
    update(next = state.target, more = {}) {
      state.target = next
      Object.assign(state.opt, more)
      lock = state
      return handle
    },
    release() {
      if (lock === state) lock = null
    },
    get active() {
      return lock === state
    },
  }
  return handle
}

function aimRelease() {
  lock = null
}

export function steer(g) {
  const state = lock
  if (!state) return
  const dm = g.dm
  if (!dm || dm.blocked || g.end || g.hp <= 0) return aimRelease()
  if (state.tick === dm.tick) return
  state.tick = dm.tick
  const opt = state.opt,
    target = state.target
  let yaw, pitch
  if (target.id != null) {
    const p = look(target.id)
    if (!p || p.hp <= 0) return aimRelease()
    const prev = state.prev
    let px = p.pos.x,
      pz = p.pos.z
    if (opt.lead) {
      // Same two ticks the netcode rewinds, so a lead shot lands where the
      // target will be when the host resolves it.
      if (prev && dm.tick > prev.tick) {
        const dt = (dm.tick - prev.tick) / HZ
        px += ((p.pos.x - prev.x) / dt) * LEAD
        pz += ((p.pos.z - prev.z) / dt) * LEAD
      }
      state.prev = { x: p.pos.x, z: p.pos.z, tick: dm.tick }
    }
    const [base, scale] = stance(p.pos.y, p.crouch)
    const box = regions.find(([part]) => part === (target.part || 'body')) || regions[1]
    const point = V(px, base + scale * box[1], pz)
    if (opt.visible && !sightline(g.p, point)) return aimRelease()
    const dx = point.x - g.p.x,
      dy = point.y - g.p.y,
      dz = point.z - g.p.z
    yaw = Math.atan2(-dx, -dz)
    pitch = Math.atan2(dy, Math.hypot(dx, dz))
  } else {
    yaw = target.yaw
    pitch = target.pitch
  }
  const camYaw = g.yaw - g.kickSide,
    dYaw = Math.atan2(Math.sin(yaw - camYaw), Math.cos(yaw - camYaw))
  const dPitch = pitch - clamp(g.pitch + g.kick, -89 * DEG, 89 * DEG)
  const err = Math.hypot(dYaw, dPitch)
  if (!(err <= opt.fovDeg * DEG)) return aimRelease()
  if (err >= 1e-6 && !(opt.skip > 0 && Math.random() < opt.skip)) {
    const step = Math.min(err * opt.strength, opt.maxRadPerTick) / err
    g.yaw += dYaw * step
    g.pitch = clamp(g.pitch + dPitch * step, -89 * DEG, 89 * DEG)
  }
  if (opt.tremor > 0) {
    g.yaw += (Math.random() - 0.5) * 2 * opt.tremor
    g.pitch = clamp(g.pitch + (Math.random() - 0.5) * 2 * opt.tremor, -89 * DEG, 89 * DEG)
  }
}

function down(action) {
  const g = match()
  if (!g?.keys || g.end || typeof action !== 'string' || !action) return false
  g.keys.add(action)
  g.action(action)
  held.add(action)
  return true
}

function up(action) {
  clearTimeout(timers.get(action))
  timers.delete(action)
  until.delete(action)
  held.delete(action)
  match()?.keys.delete(action)
}

function press(action, opt = {}) {
  if (!down(action)) return false
  clearTimeout(timers.get(action))
  if (opt.ms > 0) timers.set(action, setTimeout(() => up(action), opt.ms))
  else if (opt.ticks > 0) until.set(action, (session()?.tick ?? 0) + opt.ticks)
  return true
}

function releaseDue() {
  const dm = session()
  if (!dm) return
  for (const [action, at] of until) if (dm.tick >= at) up(action)
}

function fire(ms = 0) {
  const g = match()
  if (!g?.pull || g.end || g.dm?.blocked) return false
  g.pull()
  clearTimeout(trigger)
  if (ms > 0) trigger = setTimeout(() => (g.fire = false), ms)
  else g.fire = false
  return true
}

function altFire(ms = 0) {
  const g = match()
  if (!g?.power || g.end || g.dm?.blocked) return false
  if (g.power.action('AltFire') || g.gun === SHERIFF) return true
  g.zoom = true
  clearTimeout(scope)
  if (ms > 0) scope = setTimeout(() => (g.zoom = false), ms)
  else g.zoom = false
  return true
}

// Pause, menus and a blurred window must not leave the overlay holding keys.
export function suspend() {
  aimRelease()
  for (const id of timers.values()) clearTimeout(id)
  timers.clear()
  until.clear()
  clearTimeout(trigger)
  clearTimeout(scope)
  const g = match()
  for (const action of held) g?.keys?.delete(action)
  held.clear()
  if (g) g.fire = g.zoom = false
}

const aim = { lock: aimAt, release: aimRelease }
const input = {
  press,
  release: up,
  tap: (action, ms = 40) => press(action, { ms }),
  hold: (action, on) => (on ? press(action) : up(action)),
  fire,
  altFire,
}

function on(event, fn) {
  if (typeof fn !== 'function') throw new TypeError('riftline.on(event, fn) needs a function')
  let set = listeners.get(event)
  if (!set) listeners.set(event, (set = new Set()))
  set.add(fn)
  return () => set.delete(fn)
}

export const api = { version: 1, state, players, me, camera, hitboxes, visible, on, aim, input }
api.record = createRecorder(api, () => match())
on('tick', releaseDue)

export function install(get) {
  match = get
  window.riftline = api
  window.addEventListener('blur', suspend)
}
