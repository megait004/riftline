import { OP, OP_BOLT_END, operator } from './operator.js'
import { gaia } from './imported.js'
import * as T from 'three'
import { group, mat, tube, box, tex, decal, mesh } from './mesh.js'
import { bevel as B, plate, finish, rod, badge } from './craft.js'
const black = 0x0f1421,
  carbon = 0x222938,
  steel = 0x3a4859,
  light = 0x72818c,
  shell = 0xe1e7de,
  brass = 0xf79a32,
  orange = 0xf34a22,
  jade = 0x0d636c
const glow = mat(0x77ffdf, true),
  amber = mat(0xffb43a, true)
function pin(g, x, y, z, r = 0.005) {
  const s = Math.sign(x)
  const m = tube(g, x, y, z, r, r, 0.003, light, 12)
  m.rotation.z = Math.PI / 2
  tube(g, x + 0.00165 * s, y, z, r * 0.63, r * 0.63, 0.002, black, 6).rotation.z = Math.PI / 2
}
// Lacquered body with overlapping brass feathers and a vented barrel shroud.
function sidearm(g, slide) {
  B(g, 0, -0.095, 0.031, 0.046, 0.159, 0.066, black, 0.008).rotation.x = -0.27
  plate(
    g,
    0,
    [
      [-0.21, 0.005],
      [-0.206, -0.027],
      [-0.069, -0.044],
      [0.078, -0.044],
      [0.089, 0.014],
    ],
    0.053,
    carbon,
    0.005,
  )
  B(g, 0, -0.08, -0.032, 0.019, 0.008, 0.08, steel)
  B(g, 0, -0.058, -0.073, 0.022, 0.043, 0.011, steel).rotation.x = -0.3
  B(g, 0, -0.052, -0.039, 0.009, 0.03, 0.011, brass).rotation.x = 0.25
  rod(g, 0, 0.018, -0.144, 0.019, 0.196, black)
  rod(g, 0, 0.018, -0.235, 0.02, 0.015, brass)
  B(slide, 0, 0.019, -0.064, 0.062, 0.062, 0.294, steel, 0.01)
  B(slide, 0, 0.046, -0.063, 0.046, 0.014, 0.269, black, 0.004)
  B(slide, 0, 0.04, -0.086, 0.042, 0.02, 0.068, brass)
  B(slide, 0, 0.052, -0.086, 0.037, 0.005, 0.06, steel)
  B(slide, 0, 0.027, 0.074, 0.061, 0.045, 0.023, black, 0.004)
  B(slide, 0, 0.023, 0.086, 0.047, 0.031, 0.004, steel, 0.002)
  B(slide, 0, 0.023, 0.089, 0.042, 0.026, 0.003, carbon, 0.002)
  for (let i = 0; i < 4; i++) B(slide, 0, 0.015 + i * 0.005, 0.091, 0.032, 0.002, 0.002, black, 0.0005)
  B(slide, 0, 0.035, 0.091, 0.015, 0.002, 0.002, orange, 0.0005)
  rod(g, 0, -0.017, 0.089, 0.012, 0.007, black)
  rod(g, 0, -0.017, 0.093, 0.008, 0.004, steel)
  rod(g, 0, -0.017, 0.095, 0.004, 0.003, brass)
  const grip = group(g, 0, -0.095, 0.031)
  grip.rotation.x = -0.27
  B(grip, 0, -0.072, 0, 0.048, 0.014, 0.072, steel, 0.003)
  for (let i = 0; i < 6; i++)
    B(grip, -0.023, -0.008 - i * 0.009, 0.013, 0.004, 0.004, 0.027, steel, 0.001).rotation.x = -0.33
  for (let s of [-1, 1]) {
    plate(
      slide,
      s * 0.031,
      [
        [-0.207, 0.026],
        [-0.19, 0.044],
        [-0.057, 0.044],
        [-0.018, -0.002],
        [-0.197, -0.002],
      ],
      0.006,
      shell,
    )
    B(slide, 0.036 * s, 0.017, -0.173, 0.005, 0.04, 0.019, orange, 0.001).rotation.x = -0.55
    for (let i = 0; i < 6; i++)
      B(slide, 0.031 * s, 0.017, 0.061 - i * 0.011, 0.005, 0.043, 0.005, black, 0.001).rotation.x = -0.33
    B(slide, 0.022 * s, 0.06, 0.052, 0.018, 0.024, 0.034, carbon, 0.002)
    B(slide, 0.022 * s, 0.061, 0.07, 0.01, 0.011, 0.003, glow, 0.001)
    B(g, 0.029 * s, -0.022, -0.112, 0.006, 0.006, 0.096, jade, 0.001)
    pin(g, 0.031 * s, -0.021, 0.033)
  }
  B(slide, 0, 0.057, -0.18, 0.01, 0.02, 0.031, black, 0.001)
  B(slide, 0, 0.059, -0.164, 0.006, 0.011, 0.004, amber, 0.001)
}
function magazine(root, pistol) {
  const m = group(root)
  const w = pistol ? 0.036 : 0.054,
    h = pistol ? 0.143 : 0.204,
    d = pistol ? 0.049 : 0.083
  B(m, 0, 0, 0, w, h, d, carbon, 0.006)
  B(m, 0, h * 0.45, 0, w + 0.001, 0.016, d, light)
  B(m, 0, -h * 0.43, 0, w + 0.004, 0.018, d + 0.004, pistol ? jade : 0x912131)
  B(m, 0, -h * 0.52, 0, w + 0.009, 0.022, d + 0.014, black)
  B(m, 0, -h * 0.477, 0, w + 0.01, 0.005, d + 0.015, pistol ? orange : 0xf5c461, 0.001)
  rod(m, 0, h * 0.5, 0.002, 0.007, d * 0.89, brass)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      B(m, s * w * 0.5, -h * 0.024, (i - 1) * d * 0.274, 0.003, h * 0.65, d * 0.116, steel, 0.001)
    B(m, s * (w * 0.5 + 0.001), -h * 0.018, 0, 0.003, h * 0.4, d * 0.074, black, 0.001)
    for (let k = 0; k < 4; k++)
      box(m, s * (w * 0.5 + 0.003), -0.022 + k * 0.011, 0, 0.001, 0.005, 0.005, brass)
  }
  return finish(m)
}
export function weapon(parent, id) {
  const pistol = id === 1,
    sniper = id === OP
  const root = group(parent),
    chassis = group(root),
    bolt = group(root)
  let clip,
    detail = {}
  if (pistol) {
    sidearm(chassis, bolt)
    finish(chassis)
    finish(bolt)
    clip = magazine(root, true)
    badge(bolt, -0.0357, 0.018, -0.117, 0.072, 0.015, 'LYNX  // 12', '#162734')
  } else {
    clip = group(root)
    if (sniper) operator(chassis, clip, bolt)
    else detail = gaia(chassis, clip)
  }
  const flash = group(root, 0, pistol ? 0.018 : 0.002, sniper ? -1.012 : pistol ? -0.246 : -0.623)
  for (let i = 0; i < 7; i++) {
    const ray = group(flash)
    ray.rotation.z = (i * Math.PI * 2) / 7
    tube(ray, 0, 0.042, -0.059, 0.002, 0.029, 0.163, i % 2 ? amber : mat(0xfff2b9, true), 4).rotation.x =
      -0.94
  }
  rod(flash, 0, 0, -0.086, 0.028, 0.197, mat(0xfff8ce, true))
  finish(flash)
  flash.visible = false
  return { root, clip, bolt, flash, sniper, ...detail }
}
const smooth = (a, b, x) => T.MathUtils.smootherstep(x, a, b)
export function manipulate(game, m, t, gunKick, aspect) {
  const pistol = game.gun === 1,
    sniper = m.sniper
  // Separate keyframes for reach, extraction, the replacement mag, seat, rack and recovery.
  const present = smooth(0, 0.23, t) - smooth(0.76, 1, t)
  const travel = smooth(0.035, 0.24, t) - smooth(0.81, 0.985, t)
  const out = smooth(0.265, 0.482, t),
    incoming = smooth(0.505, 0.724, t)
  const pull = out - incoming,
    seat = smooth(0.705, 0.738, t) - smooth(0.738, 0.805, t)
  const rack = smooth(0.724, 0.822, t) - smooth(0.863, 0.971, t)
  const back = smooth(0.817, 0.864, t) - smooth(0.864, 0.893, t)
  const cant = smooth(0.19, 0.415, t) - smooth(0.65, 0.73, t)
  const compact = Math.min(1, aspect / 0.95)
  const lift = smooth(0.07, 0.26, t) - smooth(0.745, 0.98, t)
  m.root.position.x += present * (pistol ? 0.085 : 0.136) * compact + cant * 0.027 * compact - 0.038 * rack
  m.root.position.y += present * (pistol ? 0.113 : 0.084) + 0.018 * seat - 0.023 * rack
  m.root.position.z += present * (pistol ? -0.018 : 0.024) + 0.019 * back
  m.root.rotation.x += lift * (pistol ? 0.44 : 0.55) - 0.19 * cant + 0.047 * seat - 0.17 * rack
  m.root.rotation.y += present * 0.074 * compact - 0.103 * cant + 0.06 * rack
  m.root.rotation.z -= present * 0.72 + cant * 0.29 - 0.46 * rack
  const draw = game.swap / 0.32
  const flip = smooth(0.03, 0.64, draw)
  m.root.position.x += 0.056 * flip * compact
  m.root.rotation.z -= 0.24 * flip
  m.root.rotation.x += 0.72 * flip
  if (m.glow) m.glow.color.setScalar(1 + game.ribbon * 1.45 + gunKick * 0.4)
  const bend = sniper ? 0 : pistol ? -0.245 : 0.128
  m.clip.rotation.set(bend - 0.25 * pull, -0.25 * pull, 0.19 * pull)
  m.clip.position.set(
    -0.059 * pull,
    (sniper ? -0.121 : pistol ? -0.106 : -0.151) - pull * 0.738 + 0.015 * seat,
    (sniper ? -0.115 : pistol ? 0.036 : -0.084) -
      pull * 0.58 * bend +
      (-0.03 + 0.07 * smooth(0.435, 0.54, t)) * pull,
  )
  m.bolt.position.z = back * (pistol ? 0.054 : 0.085) + gunKick * (pistol ? 0.04 : 0.055)
  if (sniper) {
    const elapsed = game.recoilTime
    const lift = smooth(0.48, 0.69, elapsed) - smooth(1.14, OP_BOLT_END, elapsed)
    const stroke = smooth(0.68, 0.85, elapsed) - smooth(1.01, 1.17, elapsed)
    m.bolt.rotation.z = 0.96 * (lift + rack)
    m.bolt.position.z = 0.105 * (stroke + back)
    m.root.rotation.z -= 0.13 * lift
    m.root.position.y -= 0.014 * stroke
  }
  const charge = game.options.reduced
    ? 0
    : Math.max(Math.sin((Math.PI * game.nade.motion) / 0.34), game.ribbon * 0.55)
  game.grasp(
    m,
    pistol,
    travel,
    gunKick,
    sniper ? rack : Math.max(rack, Math.sin(draw * Math.PI)),
    m.bolt.position.z,
    game.nade.motion / 0.34,
    charge,
  )
}
