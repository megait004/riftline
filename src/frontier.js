import * as T from 'three'
import { group, box, tex, pack, V, mesh } from './mesh.js'
import { plate, rod, joint } from './craft.js'

const nickel = 0xc6c1bb,
  steel = 0x777680,
  dark = 0x484552,
  black = 0x17151d,
  brass = 0xffc36c
// Painted studio reflections, shared across all moving pieces. No environment pass.
const polished = new T.MeshMatcapMaterial({
  vertexColors: true,
  matcap: tex(128, 128, (c) => {
    const g = c.createLinearGradient(35, 0, 80, 128)
    for (const [at, tone] of [
      [0, '#454150'],
      [0.14, '#c3ccdc'],
      [0.26, '#fef8e7'],
      [0.31, '#81869a'],
      [0.44, '#a7adbb'],
      [0.48, '#575466'],
      [0.52, '#3e3944'],
      [0.61, '#6e6560'],
      [0.8, '#aca196'],
      [1, '#242434'],
    ])
      g.addColorStop(at, tone)
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
    for (const [x, y, w, h] of [
      [29, 49, 13, 30],
      [93, 28, 8, 26],
      [70, 99, 20, 4],
    ]) {
      c.save()
      c.translate(x, y)
      c.scale(w, h)
      const k = c.createRadialGradient(0, 0, 0, 0, 0, 1)
      k.addColorStop(0, '#ffffff')
      k.addColorStop(0.35, '#fff9eaaf')
      k.addColorStop(1, '#ffffff00')
      c.fillStyle = k
      c.fillRect(-1, -1, 2, 2)
      c.restore()
    }
  }),
})
function bake(g) {
  pack(g, false, false)
  for (const child of g.children) if (child.isMesh) child.material = polished
  return g
}
const step = Math.PI / 3
function frame(g, detail) {
  rod(g, 0, 0, -0.2, 0.018, 0.204, nickel, 16)
  rod(g, 0, -0.021, -0.195, 0.011, 0.176, steel, 10)
  box(g, 0, 0.016, -0.19, 0.014, 0.007, 0.206, steel)
  plate(
    g,
    0,
    [
      [-0.295, 0.018],
      [-0.29, 0.03],
      [-0.278, 0.03],
      [-0.265, 0.018],
    ],
    0.006,
    dark,
    0,
  )
  plate(
    g,
    0,
    [
      [-0.119, 0.015],
      [-0.094, 0.019],
      [0.013, 0.017],
      [0.022, 0.003],
      [0.018, -0.041],
      [0.047, -0.065],
      [0.025, -0.09],
      [-0.02, -0.077],
      [-0.02, 0.003],
      [-0.096, 0.003],
      [-0.096, -0.056],
      [-0.112, -0.044],
    ],
    0.035,
    steel,
    0.0025,
  )
  plate(
    g,
    0,
    [
      [-0.112, -0.047],
      [-0.081, -0.054],
      [-0.021, -0.052],
      [0.017, -0.052],
      [0.029, -0.072],
      [-0.047, -0.072],
      [-0.102, -0.064],
    ],
    0.034,
    nickel,
  )
  rod(g, 0, -0.024, -0.01, 0.032, 0.017, steel, 14)
  rod(g, 0, -0.024, 0.001, 0.028, 0.008, dark, 14)
  // The flared walnut grip and the steel backstrap share a single silhouette.
  const grip = [
    [0.003, -0.052],
    [0.039, -0.055],
    [0.047, -0.066],
    [0.051, -0.083],
    [0.061, -0.114],
    [0.074, -0.135],
    [0.096, -0.154],
    [0.101, -0.163],
    [0.098, -0.176],
    [0.091, -0.181],
    [0.077, -0.184],
    [0.022, -0.18],
    [0.013, -0.174],
    [0.011, -0.161],
    [0.018, -0.136],
    [0.013, -0.102],
    [-0.002, -0.079],
  ]
  plate(g, 0, grip, 0.03, nickel, 0.003)
  for (const sign of [-1, 1]) {
    plate(
      g,
      0.018 * sign,
      grip.map(([z, y]) => [(z - 0.04) * 0.94 + 0.04, (y + 0.12) * 0.91 - 0.12]),
      0.013,
      0x813d30,
      0.004,
    )
    if (detail) {
      for (let i = 0; i < 4; i++) {
        const z = 0.021 + i * 0.006
        joint(
          g,
          [sign * 0.0285, -0.095, z],
          [sign * 0.0285, -0.142, z + 0.018],
          0.0009,
          0.0014,
          i % 2 ? 0x833824 : 0xbd6038,
          3,
        )
      }
      for (const [z, y, r] of [
        [0.041, -0.12, 0.005],
        [0.006, -0.037, 0.004],
        [-0.077, -0.058, 0.003],
      ]) {
        joint(g, [0, y, z], [sign * 0.03, y, z], r, r, dark, 8)
        joint(g, [sign * 0.029, y, z], [sign * 0.031, y, z], r * 0.68, r * 0.68, nickel, 6)
      }
    }
    box(g, 0.012 * sign, 0.021, -0.002, 0.008, 0.011, 0.024, dark)
    if (detail) {
      // Rounded recoil shield, rear-sight notch and the two raised frame cheeks.
      mesh(g, new T.SphereGeometry(1, 12, 7), nickel, sign * 0.009, -0.024, 0.003).scale.set(
        0.022,
        0.033,
        0.016,
      )
      plate(
        g,
        sign * 0.011,
        [
          [0.001, 0.016],
          [0.017, 0.015],
          [0.024, 0.001],
          [0.022, -0.029],
          [0.015, -0.047],
          [0.004, -0.046],
        ],
        0.008,
        steel,
        0.003,
      )
      box(g, sign * 0.012, 0.021, 0.01, 0.006, 0.006, 0.002, 0xdedcd2)
      joint(g, [sign * 0.015, -0.017, 0.018], [sign * 0.021, -0.017, 0.018], 0.004, 0.004, black, 8)
    }
  }
  if (!detail) return
  for (const sign of [-1, 1]) {
    // Silver rim on the rear of the grip and a recessed pin in the cylinder latch.
    joint(g, [sign * 0.015, -0.081, 0.054], [sign * 0.015, -0.134, 0.077], 0.0016, 0.0016, steel, 5)
    joint(g, [sign * 0.02, -0.024, 0.008], [sign * 0.032, -0.024, 0.008], 0.006, 0.005, dark, 10)
    joint(g, [sign * 0.032, -0.024, 0.008], [sign * 0.033, -0.024, 0.008], 0.0036, 0.0036, nickel, 10)
  }
  rod(g, 0, 0, -0.302, 0.016, 0.004, dark)
  rod(g, 0, 0, -0.305, 0.012, 0.002, black)
  for (let j = 0; j < 3; j++) rod(g, 0, 0, -0.284 + j * 0.006, 0.0184, 0.002, steel)
  box(g, 0, 0.02, -0.064, 0.009, 0.002, 0.09, dark)
  for (let j = 0; j < 8; j++) box(g, 0, 0.02, -0.046 + j * 0.004, 0.021, 0.002, 0.001, nickel)
  const guard = [
    [0.012, -0.069],
    [-0.001, -0.106],
    [-0.022, -0.114],
    [-0.043, -0.11],
    [-0.057, -0.097],
    [-0.062, -0.069],
  ]
  for (let i = 1; i < guard.length; i++) {
    const [z, y] = guard[i - 1],
      [u, v] = guard[i]
    joint(g, [0, y, z], [0, v, u], 0.005, 0.005, steel, 6)
  }
}
function cylinder(g, detail) {
  rod(g, 0, 0, 0, 0.034, 0.074, 0xa9a4a2, detail ? 24 : 10)
  if (!detail) return
  for (const z of [-0.036, 0.034]) rod(g, 0, 0, z, 0.035, 0.004, steel, 24)
  rod(g, 0, 0, 0.038, 0.008, 0.004, nickel, 10)
  for (let i = 0; i < 6; i++) {
    const a = i * step,
      x = Math.sin(a),
      y = Math.cos(a)
    rod(g, x * 0.021, y * 0.021, 0.0375, 0.01, 0.003, black, 12)
    const groove = rod(g, x * 0.027, y * 0.027, -0.01, 0.008, 0.044, steel, 10)
    groove.scale.x *= 1.18
    groove.rotation.order = 'ZXY'
    groove.rotation.z = -a
    box(g, x * 0.034, y * 0.034, 0.02, 0.007, 0.001, 0.007, dark).rotation.z = -a
  }
}
let lod
export function remoteFrontier(root) {
  if (!lod) {
    lod = group()
    frame(lod, false)
    cylinder(group(lod, 0, -0.022, -0.059), false)
    bake(lod)
  }
  const gun = lod.clone()
  root.add(gun)
  return gun
}
export function frontier(parent) {
  const body = group(parent)
  frame(body, true)
  bake(body)
  const barrel = group(body, 0, -0.055, -0.059)
  const clip = group(barrel, 0, 0.033, 0)
  cylinder(clip, true)
  bake(clip)
  const hammer = group(body, 0, -0.009, 0.019)
  plate(
    hammer,
    0,
    [
      [-0.01, -0.01],
      [-0.012, 0.02],
      [0, 0.022],
      [0.008, 0.011],
      [0.029, 0.019],
      [0.032, 0.014],
      [0.01, 0.004],
      [0.006, -0.014],
    ],
    0.013,
    nickel,
  )
  for (let i = 0; i < 4; i++) box(hammer, 0, 0.014 + i * 0.0015, 0.014 + i * 0.004, 0.016, 0.004, 0.001, dark)
  bake(hammer)
  const trigger = group(body, 0, -0.065, -0.019)
  plate(
    trigger,
    0,
    [
      [0, 0],
      [-0.008, -0.015],
      [-0.006, -0.027],
      [-0.019, -0.035],
      [-0.008, -0.033],
      [0.002, -0.019],
      [0.007, 0],
    ],
    0.008,
    nickel,
  )
  bake(trigger)
  // One instanced mesh for all six cases, reused during extraction and seating.
  const shell = group()
  rod(shell, 0, 0, -0.018, 0.008, 0.036, brass, 10)
  rod(shell, 0, 0, 0.001, 0.0095, 0.003, brass, 12)
  rod(shell, 0, 0, 0.003, 0.005, 0.002, 0x935c37, 8)
  rod(shell, 0, 0, 0.004, 0.003, 0.001, nickel, 8)
  bake(shell)
  const cases = new T.InstancedMesh(shell.children[0].geometry, polished, 6)
  cases.frustumCulled = false
  body.add(cases)
  const loader = group(body)
  rod(loader, 0, 0, 0, 0.034, 0.023, black, 18)
  rod(loader, 0, 0, -0.011, 0.035, 0.004, steel, 18)
  rod(loader, 0, 0, 0.018, 0.017, 0.018, dark, 12)
  rod(loader, 0, 0, 0.027, 0.019, 0.005, brass, 12)
  bake(loader)
  loader.visible = cases.visible = false
  return { body, barrel, clip, hammer, trigger, cases, loader, round: V() }
}
const transform = new T.Object3D(),
  axis = V()
// Phase is relative to the ejector stroke. During inspect, seat only one
// cartridge. Keep all six instances allocated and never mutate game ammo.
export function cartridges(m, phase, open, inspect) {
  const { cases, loader, barrel, clip } = m
  const fly = phase >= 0 && phase < 0.38
  const loading = phase >= 0.38 && phase < 0.71
  cases.visible = open > 0.01 || fly
  loader.visible = loading
  if (!cases.visible) return
  const seat = T.MathUtils.smootherstep(phase, 0.38, 0.58)
  // The loader follows the cylinder axis back to the palm after seating.
  const offset = loading ? 0.187 * (1 - seat) : 0
  const base = axis.copy(clip.position).applyQuaternion(barrel.quaternion).add(barrel.position)
  if (loading) {
    loader.position.copy(base)
    loader.position.z += 0.056 + offset + 0.19 * T.MathUtils.smootherstep(phase, 0.59, 0.71)
  }
  cases.count = inspect && inspect < 4.94 ? 5 : 6
  for (let i = 0; i < 6; i++) {
    const a = step * i - clip.rotation.z - barrel.rotation.z
    const x = Math.sin(a),
      y = Math.cos(a)
    transform.position.set(x * 0.021, y * 0.021, 0.039 + offset).add(base)
    transform.rotation.set(0, 0, 0)
    if (fly) {
      const t = phase
      transform.position.x += (x * 0.54 - 0.13) * t
      transform.position.z += t * (1.52 + 0.27 * y - 4.65 * t)
      transform.position.y += t * (0.43 * y - 0.15)
      transform.rotation.set((i % 2 ? 1 : -1) * t * (8 + i), t * 5 * x, 0)
    } else if (inspect && i === 5) {
      transform.position.z += 0.185 * (1 - T.MathUtils.smootherstep(inspect, 4.97, 5.32))
    }
    if (i === 5) m.round.copy(transform.position)
    transform.updateMatrix()
    cases.setMatrixAt(i, transform.matrix)
  }
  cases.instanceMatrix.needsUpdate = true
}
