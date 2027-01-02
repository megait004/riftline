import { clamp } from './arena.js'
export const HZ = 128,
  STEP = 1 / HZ
// Wire layout. Bump PROTOCOL with any stride or field change so mismatched
// builds drop each other's packets instead of reading garbage.
export const PROTOCOL = 2,
  STRIDE = 15,
  MOTION = 10
const angular = (a, b, f) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * f

// Ring history is indexed by the host's fixed ticks. Never rewind into a previous life.
export function remember(p, tick) {
  const h = p.history[tick % 48]
  h.tick = tick
  h.life = p.life
  h.pos.copy(p.pos)
  h.crouch = p.crouch
}
export function encode(dm) {
  const { room, me, tick, epoch, game, players } = dm
  if (!room.host) {
    // Direct peer motion. Epoch and spawn counters reject delayed packets.
    dm.local.set([
      epoch,
      tick,
      me.pos.x,
      me.pos.y,
      me.pos.z,
      game.camera.rotation.y,
      game.camera.rotation.x,
      game.crouch,
      me.life,
      game.aim,
    ])
    return dm.local
  }
  const a = dm.world[players.length]
  a[0] = epoch
  a[1] = tick
  a[2] = game.time
  a[3] = dm.delay
  let i = 4
  for (const p of players) {
    const h = p.history[(tick - 1) % 48],
      moving = h.tick === tick - 1 && h.life === p.life
    a[i++] = p.id
    a[i++] = p.life
    a[i++] = p.pos.x
    a[i++] = p.pos.y
    a[i++] = p.pos.z
    a[i++] = p.yaw
    a[i++] = p.pitch
    a[i++] = p.crouch
    a[i++] = p.shield
    a[i++] = p.hp
    a[i++] = p.gun
    a[i++] = p.agent
    a[i++] = p.ads ? 1 : 0
    a[i++] = moving ? (p.pos.x - h.pos.x) * HZ : 0
    a[i++] = moving ? (p.pos.z - h.pos.z) * HZ : 0
  }
  return a
}
function queue(b, t, x, y, z, yaw, pitch, crouch) {
  if (
    !b.hp ||
    t <= b.received ||
    Math.abs(x) > 21.1 ||
    Math.abs(z) > 23.1 ||
    y < 0.95 ||
    // Updraft can start on the 2.775 m cargo or immediately after a jump.
    y > 10.6 ||
    Math.abs(pitch) > 1.9 ||
    Math.abs(yaw) > 1e5 ||
    crouch < 0 ||
    crouch > 1
  )
    return
  b.received = t
  const a = b.buffers[b.next++ % 16]
  a[1] = t
  a[2] = x
  a[3] = y
  a[4] = z
  a[5] = yaw
  a[6] = pitch
  a[7] = crouch
  if (b.frames.length >= 12) b.frames.shift()
  b.frames.push(a)
}
export function receive(dm, id, a) {
  if (
    !dm.me ||
    dm.finished ||
    a[0] !== dm.epoch ||
    !a.every(Number.isFinite) ||
    !Number.isSafeInteger(a[1]) ||
    a[1] < 0
  )
    return
  const t = a[1]
  if (dm.room.host || id !== 0) {
    const p = dm.byId.get(id)
    if (!p || p === dm.me || a.length !== MOTION || a[8] !== p.life) return
    // Each browser has its own tick counter. Reset the interpolation timeline
    // when switching between a direct stream and the host's fallback.
    if (p.relayed) {
      p.frames.length = 0
      p.shown = 0
      p.received = -1
      p.relayed = false
    }
    if (t <= p.received) return
    if (p.warpUntil > dm.tick && Math.hypot(p.warpTarget.x - a[2], p.warpTarget.z - a[4]) > 3) return
    queue(p, t, a[2], a[3], a[4], a[5], a[6], a[7])
    if (p.received !== t) return
    p.ads = a[9] >= 0.82
    p.directAt = dm.tick
  } else {
    if (id !== 0 || a.length < 4 + STRIDE || (a.length - 4) % STRIDE || t <= dm.hostTick) return
    dm.hostTick = t
    dm.game.time = clamp(a[2], 0, 540)
    dm.delay = clamp(a[3], 0, 3)
    for (let i = 4; i < a.length; i += STRIDE) {
      const p = dm.byId.get(a[i])
      if (!p || p.life !== a[i + 1]) continue
      if (p !== dm.me) {
        p.shield = a[i + 8]
        // Let the reliable hit/spawn events own life transitions. A snapshot
        // can arrive first and must not swallow the death event or revive a victim.
        if (p.hp > 0 && a[i + 9] > 0 && t > (p.lastDamageAt ?? -1)) p.hp = a[i + 9]
        p.gun = a[i + 10]
        p.agent = a[i + 11]
        p.ads = a[i + 12] === 1
        p.vx = a[i + 13]
        p.vz = a[i + 14]
        if (p.id !== 0) {
          if (dm.tick - p.directAt < 12) continue
          if (!p.relayed) {
            p.frames.length = 0
            p.shown = 0
            p.received = -1
            p.relayed = true
          }
        }
        queue(p, t, a[i + 2], a[i + 3], a[i + 4], a[i + 5], a[i + 6], a[i + 7])
      }
    }
  }
}
export function interpolate(b, dt) {
  b.flash = Math.max(0, b.flash - dt)
  const frames = b.frames
  if (!frames.length) return
  const latest = frames.at(-1)[1]
  // Keep a small jitter buffer. Catch up without replaying stale packets.
  const gap = latest - b.shown
  b.shown = Math.min(
    latest,
    Math.max(latest - 4, b.shown + dt * HZ * clamp(1 + (gap - 2) * 0.09, 0.82, 1.22)),
  )
  while (frames.length > 1 && frames[1][1] <= b.shown) frames.shift()
  const a = frames[0],
    n = frames[1] || a
  const k = clamp((b.shown - a[1]) / Math.max(1, n[1] - a[1]), 0, 1)
  const lerp = (i) => a[i] + k * (n[i] - a[i])
  b.yaw = angular(a[5], n[5], k)
  b.pitch = lerp(6)
  const speed = Math.min(1, Math.hypot(b.pos.x - lerp(2), b.pos.z - lerp(4)) / (dt * 3.8))
  b.pos.set(lerp(2), lerp(3), lerp(4))
  b.crouch = lerp(7)
  const rig = b.m
  rig.root.position.set(b.pos.x, b.pos.y - 1.63 + 0.51 * b.crouch, b.pos.z)
  rig.root.rotation.y = b.yaw + Math.PI
  rig.rig.scale.y = 1 - 0.31 * b.crouch
  b.pace += dt * speed * 12
  rig.legs[0].rotation.x = Math.sin(b.pace) * 0.51 * speed
  rig.legs[1].rotation.x = -rig.legs[0].rotation.x
  rig.engine?.sync(rig.legs)
  rig.body.rotation.x = -clamp(lerp(6) * 0.6, -0.5, 0.5) - b.stun
  // Brief flinch so a hit reads on the body, not only in the HUD.
  b.flinch = Math.max(0, (b.flinch || 0) - dt)
  const flinch = b.flinch / 0.15
  rig.body.rotation.x -= flinch * 0.34
  rig.body.rotation.z = flinch * 0.19 * (b.hitSide || 1)
  rig.body.position.z = -flinch * 0.055
  b.swing = Math.max(0, b.swing - dt)
  rig.body.rotation.y = b.swing ? Math.sin((b.swing * Math.PI) / 0.32) * 0.85 : 0
  rig.flare.visible = b.flash > 0 && !rig.knife.visible
  b.marked = Math.max(0, b.marked - dt)
  b.stun = Math.max(0, b.stun - dt)
}
