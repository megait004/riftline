import { visible as sightline } from './arena.js'
import { regions, stance } from './hitboxes.js'
import { createRecorder } from './recorder.js'

let match = () => null
const listeners = new Map()
const session = () => match()?.dm || null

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
  const dm = session(),
    p = dm?.byId.get(id)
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
    p = dm?.byId.get(id)
  return (
    !!p && !!p.hp && (p === dm.me || (!dm.game.power.blocks(dm.me.pos, p.pos) && sightline(dm.me.pos, p.pos)))
  )
}

function on(event, fn) {
  if (typeof fn !== 'function') throw new TypeError('riftline.on(event, fn) needs a function')
  let set = listeners.get(event)
  if (!set) listeners.set(event, (set = new Set()))
  set.add(fn)
  return () => set.delete(fn)
}

export const api = { version: 1, state, players, me, camera, hitboxes, visible, on }
api.record = createRecorder(api, () => match())

export function install(get) {
  match = get
  window.riftline = api
}
