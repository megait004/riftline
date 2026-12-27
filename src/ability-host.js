import { holdSpecial } from './chamber.js'
import { CHAMBER, jet, neon, ultCostFor, signatureKills } from './abilities.js'
import { HZ } from './replication.js'
import { Vector3 } from 'three'
const V = (...args) => new Vector3(...args)
const triple = (a, limit = 27) =>
  Array.isArray(a) && a.length === 3 && a.every((n) => Number.isFinite(n) && Math.abs(n) <= limit)
// The host advances independent charge / cast state. Cast timestamps on
// the sender's fixed-step timeline avoid rejecting a dash because of jitter.
export function acceptPower(p, m, tick) {
  if (!Number.isSafeInteger(m.tick) || m.tick < 0) return false
  if (p.agent === CHAMBER) return holdSpecial(p, m, tick)
  const key = m.key,
    a = p.stock
  if (key === 'KeyX') {
    if (a.points < ultCostFor(p.agent) || (p.ult > tick && (p.agent || p.blades))) return false
    a.points = 0
    p.ult = p.agent ? tick + HZ * neon.beam.duration : Number.MAX_SAFE_INTEGER
    p.blades = p.agent ? 0 : jet.knives.count
    p.wielding = true
    p.beamLast = -Infinity
    p.beamLeft = neon.beam.count
    p.castEnd = m.tick + Math.floor(HZ * (p.agent ? neon.beam.windup : jet.knives.windup))
  } else if (key === 'resume') {
    if (!p.ult || p.ult <= tick || p.wielding || (!p.agent && !p.blades)) return false
    p.wielding = true
    p.castEnd = m.tick + Math.floor(HZ * (p.agent ? 0.333 : 0.5))
  } else if (key === 'stow') {
    p.wielding = false
  } else if (key === 'dash') {
    const elapsed = (m.tick - p.primeAt) / HZ
    if (p.agent || elapsed < jet.dash.prepare || elapsed > jet.dash.prepare + jet.dash.window) return false
    p.primeAt = -Infinity
  } else if (key === 'slide' || key === 'prime') {
    if ((key === 'slide') !== !!p.agent || a.needed) return false
    a.needed = signatureKills
    if (!p.agent) p.primeAt = m.tick
  } else if (key === 'KeyC' || key === 'KeyQ') {
    const slot = key === 'KeyC' ? 'c' : 'q'
    if (
      !a[slot] ||
      !triple(m.p) ||
      !triple(m.dir, 1.01) ||
      V(...m.p).distanceTo(p.pos) > 5.6 ||
      Math.abs(V(...m.dir).length() - 1) > 0.01
    )
      return false
    a[slot]--
    if (key === 'KeyC' && !p.agent) p.steerUntil = m.tick + HZ * jet.smoke.flight
  } else return false
  return true
}
