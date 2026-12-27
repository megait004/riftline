// Angular quantities in the shot model use degrees. Three.js camera angles use radians.
import { RECOIL_BIAS, RECOIL_RUNNING, recoilSpec } from './valor-spec.js'
export const DEG = Math.PI / 180
export const BASE_HFOV = 103
export const MOUSE_UNIT = 0.07 * DEG
export const RESET_TIME = 0.38
// Pattern, tail, ceiling and recovery come straight from the shipped recoil
// table; the shot model keeps its own ADS and bloom tuning on top.
const rifle = recoilSpec.vandal
export const VANDAL_PROFILE = Object.freeze({
  pitch: rifle.pattern,
  tail: rifle.tail,
  ceiling: rifle.ceiling,
  running: RECOIL_RUNNING,
  ads: 0.7,
  decay: rifle.recoveryTau,
  bias: RECOIL_BIAS,
  bloom: 0.35,
  limit: 3,
})
const clip = (x, hi = 1) => Math.min(hi, Math.max(0, x))

export function verticalFov(horizontal, aspect) {
  return (2 * Math.atan(Math.tan((horizontal * DEG) / 2) / Math.max(0.1, aspect))) / DEG
}
export function worldFov(aspect, zoom, amount) {
  const hfov = BASE_HFOV * (1 + amount * (1 / zoom - 1))
  // Cap the vertical field at the square viewport value on portrait devices.
  return verticalFov(hfov, Math.max(1, aspect))
}
// First-person ADS is a timed pose. Reverse the curve from its current
// amount when a player taps/represses RMB during a transition.
function adsCurve(t, entering) {
  const d = entering ? 0.15 : 0.1
  if (t >= d) return 1
  if (t <= 0) return 0
  const x = (t + 0.0002507493) / (d + 0.0002507493)
  const y0 = 0.00049364567
  const start = (entering ? 10.56258 : 17.132683) * (d + 0.0002507493)
  const end = entering ? 0 : 2.0017579 * (d + 0.0002507493)
  return clip(y0 + (1 - y0) * x * x * (3 - 2 * x) + x * (1 - x) * ((1 - x) * start - x * end))
}
export function advanceADS(g, entering, dt) {
  const duration = entering ? 0.15 : 0.1
  if (g.aim === Number(entering)) {
    g.aimDirection = entering
    g.aimTime = duration
    return g.aim
  }
  if (g.aimDirection !== entering) {
    const value = entering ? g.aim : 1 - g.aim
    let lo = 0,
      hi = duration
    for (let i = 0; i < 12 && value > 0; i++) {
      const mid = (lo + hi) * 0.5
      if (adsCurve(mid, entering) < value) lo = mid
      else hi = mid
    }
    g.aimTime = lo
    g.aimDirection = entering
  }
  g.aimTime = Math.min(duration, g.aimTime + dt)
  const v = adsCurve(g.aimTime, entering)
  return entering ? v : 1 - v
}

// Horizontal target after n shots. Each shot adds only the change in
// target so the mouse compensation already made by the player is retained.
export function yawTarget(n) {
  if (n <= 5) return 0
  if (n <= 12) return ((n - 5) * 1.6) / 7
  const phase = (n - 13) % 14
  const sign = phase < 7 ? 1 : -1
  return sign * 1.6 * (1 - 2 * clip(((phase % 7) - 3) / 3))
}
export function rifleImpulse(index, runError = 0, ads = false, current = 0) {
  const p = VANDAL_PROFILE
  const scale = 1 + (p.running - 1) * runError
  const rise = scale * (p.pitch[index] ?? p.tail)
  const mult = DEG * (ads ? p.ads : 1)
  const free = Math.max(0, p.ceiling * scale - current / DEG)
  return [(yawTarget(index + 1) - yawTarget(index)) * mult, Math.min(rise, free) * mult]
}
export function recoverAngle(kick, elapsed, dt, interval) {
  if (!kick || elapsed <= interval) return kick
  const time = Math.min(dt, elapsed - interval)
  const b = VANDAL_PROFILE.bias * DEG
  return Math.sign(kick) * Math.max(0, (Math.abs(kick) + b) * Math.exp(-time / VANDAL_PROFILE.decay) - b)
}
export function absorb(kick, input) {
  return kick * input < 0 ? Math.sign(input) * Math.min(Math.abs(input), Math.abs(kick)) : 0
}
export function updateAccuracy(g, dt) {
  const top = 5.4
  if (g.speed <= top * 0.275 + 1e-8) {
    g.movePenalty = g.moveError = 0
    return
  }
  const crouch = g.keys.has('ControlLeft') && g.speed <= top * 0.34 + 1e-8
  const walk = (g.keys.has('ShiftLeft') || g.keys.has('ShiftRight')) && g.speed <= top * 0.52 + 1e-8
  g.movePenalty = crouch ? 0.4 : walk ? 3 : 6
  g.moveError = clip(g.moveError + dt / 0.06)
}
export function rifleBloom(count, age, interval) {
  if (count < 3 || age >= RESET_TIME) return 0
  const maximum = Math.min(VANDAL_PROFILE.limit, (count - 2) * VANDAL_PROFILE.bloom)
  return maximum * clip((RESET_TIME - age) / (RESET_TIME - interval))
}
// Degrees the shot is thrown off by walking, sliding or leaving the ground.
export function movementError(g) {
  return g.jump > 0 || g.vy !== 0 ? 10 : g.agent && g.dash ? 0.4 : g.movePenalty * g.moveError
}
export function rifleSpread(g, ads = false) {
  const bloom = rifleBloom(g.shotCount, g.recoilTime, 1 / (ads ? 8.775 : 9.75))
  const cone = (0.25 + bloom) * (1 - 0.15 * g.crouch)
  const movement = movementError(g)
  return movement + (ads ? Math.max(0, cone * 1.15 - 0.13) : cone)
}
// The Skirmish weapon animation peaks after 26 ms, then returns over 104 ms.
export function weaponPulse(age) {
  if (age < 0 || age >= 0.13) return 0
  return age < 0.026 ? age / 0.026 : ((0.13 - age) / 0.104) ** 2
}

// The Operator firing curve has no ballistic climb. Its first-person
// camera pop starts at 3 * 1.25 degrees and returns over 1/12 s.
export function settleOperator(kick, age, dt) {
  const left = 1 / 12 - age
  return left <= 0 ? 0 : (kick * left) / (left + dt)
}
