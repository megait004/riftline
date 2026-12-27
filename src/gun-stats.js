// Weapon slots are separate from network hit IDs (3..5 are abilities/heavy melee).
import { BASE_RUN, gunSpec } from './valor-spec.js'

const [vandal, sheriff, operator] = [gunSpec.vandal, gunSpec.sheriff, gunSpec.operator]
const box = (r) => [r.head, r.body, r.legs]

export const VANDAL = 0,
  SHERIFF = 1,
  KNIFE = 2,
  OP = 3,
  OP_HIT = 6
const normalDraw = vandal.equip
export const guns = [
  {
    name: 'VANDAL',
    title: 'Vandal · Carbon',
    maker: 'Teknika',
    type: 'Súng trường',
    credits: 2900,
    length: 127.99,
    auto: true,
    penetration: 'medium',
    rps: vandal.fireRate,
    run: BASE_RUN * vandal.move,
    equip: normalDraw,
    reload: vandal.reload,
    size: vandal.mag,
    stock: vandal.reserve,
    damage: box(vandal.damage[0]),
    headMultiplier: 4,
    legMultiplier: 0.85,
    crouchMultiplier: 0.85,
    hip: [0.25, 0.2125, 3.25, 2.7625],
    penalties: [0.4, 3, 6, 10],
    recoil: (0.6 * Math.PI) / 180,
    ads: { zoom: [1.25], rps: 8.775, run: 4.104, speedRatio: 0.76, spread: [0.1575, 0.114375, 3.6075, 3.046875] },
  },
  {
    name: 'SHERIFF',
    title: 'Sheriff · Old West',
    maker: 'Frontier',
    type: 'Súng lục',
    credits: 800,
    length: 42.53,
    auto: false,
    penetration: 'high',
    rps: sheriff.fireRate,
    run: BASE_RUN * sheriff.move,
    equip: normalDraw,
    reload: sheriff.reload,
    size: sheriff.mag,
    stock: sheriff.reserve,
    damage: box(sheriff.damage[0]),
    far: box(sheriff.damage[1]),
    falloff: sheriff.damage[0].to,
    headMultiplier: 2.9,
    legMultiplier: 0.85,
    crouchMultiplier: 0.75,
    hip: [0.25, 0.19, 2.75, 2.06],
    penalties: [0.5, 1.2, 3, 7],
    recoil: Math.atan((34.68 * Math.tan(Math.PI / 5)) / 360),
  },
  {
    name: 'PRIME',
    size: 1,
    stock: 0,
    rate: 0.48,
    reload: 1,
    damage: 75,
    run: 6.38,
    equip: [0.32, 0.32, 0.32],
    auto: true,
  },
  {
    name: 'OPERATOR',
    title: 'Operator',
    maker: 'Teknika',
    type: 'Súng bắn tỉa',
    credits: 4700,
    length: 172.25,
    scopeLength: 46.86,
    auto: false,
    penetration: 'high',
    rps: operator.fireRate,
    run: BASE_RUN * operator.move,
    equip: operator.equip,
    reload: operator.reload,
    size: operator.mag,
    stock: operator.reserve,
    damage: box(operator.damage[0]),
    headMultiplier: 1.7,
    legMultiplier: 0.8,
    crouchMultiplier: 0.9,
    hip: [5, 4.5, 5, 4.5],
    penalties: [7.5, 10, 15, 15],
    recoil: (3.75 * Math.PI) / 180,
    ads: { zoom: [2.5, 5], rps: 0.6, run: 3.694, speedRatio: 0.72, spread: [0, 0, 0, 0] },
  },
]
export const shotSpec = (id) => (id === OP_HIT ? guns[OP] : id === VANDAL || id === SHERIFF ? guns[id] : null)
export function interval(spec, ads = false) {
  return 1 / (ads && spec.ads ? spec.ads.rps : spec.rps)
}
export function drawTime(id, previous, quick) {
  return guns[id].equip[previous === KNIFE ? 2 : quick ? 1 : 0]
}
export function damageAt(spec, part, meters, retained = 1) {
  const row = spec.far && meters >= spec.falloff ? spec.far : spec.damage
  return Math.max(1, Math.floor(row[part === 'head' ? 0 : part === 'leg' ? 2 : 1] * retained))
}
export function movementSpeed(spec, aim) {
  return spec.run + ((spec.ads?.run ?? spec.run) - spec.run) * aim
}
// Values are degrees. Use the supplied rounded crouch values, rather than
// multiplying a second time after applying the stance multiplier.
export function spreadDegrees(spec, state, ads = false) {
  const a = ads && spec.ads ? spec.ads.spread : spec.hip
  const sliding = !!(state.agent && state.dash)
  const crouched = sliding || state.crouch >= 0.5
  const i = crouched ? 1 : 0
  const base = a[i] + (a[i + 2] - a[i]) * state.spread
  if (state.jump > 0 || state.vy !== 0) return base + spec.penalties[3]
  if (sliding) return base + spec.penalties[0]
  if (state.speed < 0.05) return base
  const top = ads && spec.ads ? spec.ads.run : spec.run
  const walking = state.keys.has('ShiftLeft') || state.keys.has('ShiftRight')
  const mode = crouched ? 0 : walking ? 1 : 2
  const max = top * (crouched ? 0.49 : walking ? 0.54 : 1)
  return base + spec.penalties[mode] * Math.min(1, state.speed / max)
}
export function timeToKill(damage, hp, rps) {
  const bullets = Math.ceil(hp / damage)
  return { bullets, seconds: (bullets - 1) / rps }
}
