import { jet, neon } from './abilities.js'
import { guns, VANDAL } from './gun-stats.js'
const runSpeed = guns[VANDAL].run
import { walk, clamp, floorAt, elevation, BODY_RADIUS } from './arena.js'

// Fixed-step ground friction and acceleration. Reverse input actively brakes;
// letting go coasts briefly. Air control cannot erase takeoff momentum.
export function movePlayer(g, wish, limit, dt) {
  if (dt <= 0) return
  const v = g.velocity
  const x = g.p.x,
    z = g.p.z
  const feet = (g.ground ?? elevation(z)) + g.jump
  const airborne = g.jump > 0 || g.vy !== 0 || g.power.ascent > 0
  if (g.dash) {
    const rate = g.agent ? neon.sprint.meters / neon.sprint.slide : jet.dash.meters / jet.dash.time
    const step = Math.min(g.dash, dt) * rate * (g.power.shock || g.power.kit?.slow ? 0.5 : 1)
    walk(g.p, g.dir.x * step, g.dir.z * step, BODY_RADIUS, feet)
    g.dash = Math.max(0, g.dash - dt)
    v.set(0, 0, 0)
  } else {
    const air = g.jump > 0 || g.vy > 0
    if (air && g.power.sprinting) v.clampLength(0, limit)
    const speed = v.length()
    if (!air && speed > 0) {
      const drag = Math.max(3.2, speed) * 10.5 * dt
      v.multiplyScalar(Math.max(0, speed - drag) / speed)
    }
    const cap = Math.max(limit, v.length())
    const target = wish.length() * limit
    if (target > 0) {
      wish.normalize()
      const remaining = target - v.dot(wish)
      const accel = air ? 7 : 84 * Math.max(1, limit / runSpeed)
      if (remaining > 0) v.addScaledVector(wish, Math.min(remaining, accel * dt))
      v.clampLength(0, cap)
    }
    walk(g.p, v.x * dt, v.z * dt, BODY_RADIUS, feet)
    // Keep the tangent component when sliding against a wall.
    v.set((g.p.x - x) / dt, 0, (g.p.z - z) / dt)
  }
  // Resolve the vertical landing in world space. Walking off an elevated
  // crate preserves altitude and starts a fall. Grounded feet follow stairs.
  const floor = floorAt(g.p.x, g.p.z, feet)
  const drop = feet - floor
  g.jump = airborne || drop > 0.1 ? Math.max(0, drop) : 0
  g.ground = floor
  g.speed = v.length()
  const strafe = (v.x * Math.cos(g.yaw) - v.z * Math.sin(g.yaw)) / runSpeed
  g.lean += (clamp(strafe, -1, 1) - g.lean) * (1 - Math.exp(-15 * dt))
  const stride = g.jump || g.vy > 0 ? 0 : Math.min(1.35, g.speed / runSpeed)
  g.stride += (stride - g.stride) * (1 - Math.exp(-18 * dt))
}
