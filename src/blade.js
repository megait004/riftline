import * as T from 'three'
import { riseAt } from './viewmodel.js'
import { group, V } from './mesh.js'
import { prime } from './imported.js'
import { halo } from './impact.js'
import { knifeHands } from './knife-hands.js'

const ring = V(-0.022, 0.098, 0)
const smooth = T.MathUtils.smootherstep
export function blade(parent) {
  const root = group(parent),
    hands = knifeHands(root)
  // Fixed pivot: unlike the old centre rotation, this keeps the ring
  // exactly on the index through release, the entire spin and the catch.
  const swivel = group(root),
    steel = group(swivel)
  steel.position.copy(ring).negate()
  const { edge, hinge } = prime(steel)
  // A karambit sits low in the fist: shrink the blade and lay it along the hand
  // instead of standing it upright in front of the glove.
  steel.scale.setScalar(0.62)
  steel.rotation.z = -0.85
  // Keep the ring on the index finger after shrinking: move the pivot by the
  // transformed ring offset instead of the original one.
  steel.position
    .copy(V(-0.022, 0.098, 0).multiplyScalar(0.62).applyEuler(new T.Euler(0, 0, -0.85)))
    .negate()
  const trail = slashTrail(root, edge)
  const glint = halo(edge, 0xb6cdff, 0.17)
  glint.position.set(-0.09, -0.186, 0.012)
  return { root, steel, swivel, hands, hinge, glint, trail, flash: group(root) }
}
// Cache a short ribbon along the moving edge. Record time in swing phase,
// not frame count, so a high refresh rate never shortens the visible trail.
function slashTrail(root, edge) {
  const n = 48,
    geo = new T.BufferGeometry(),
    times = new Float32Array(n)
  const positions = new T.BufferAttribute(new Float32Array(n * 6), 3)
  const colors = new T.BufferAttribute(new Float32Array(n * 6), 3)
  const indices = []
  for (let i = 0; i < n - 1; i++) {
    const k = 2 * i
    indices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3)
  }
  geo.setIndex(indices)
  geo.setAttribute('position', positions)
  geo.setAttribute('color', colors)
  const mesh = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      vertexColors: true,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
    }),
  )
  mesh.frustumCulled = false
  mesh.visible = false
  root.add(mesh)
  let size = 0
  const tip = V(),
    base = V()
  return (phase, show) => {
    if (!show || phase < times[0]) size = 0
    if (show) {
      while (size > 0 && phase - times[size - 1] > 0.2) size--
      size = Math.min(n, size + 1)
      times.copyWithin(1, 0, size - 1)
      positions.array.copyWithin(6, 0, (size - 1) * 6)
      times[0] = phase
      edge.localToWorld(tip.set(-0.098, -0.191, 0.004)).toArray(positions.array, 0)
      edge.localToWorld(base.set(-0.073, -0.173, 0.005)).toArray(positions.array, 3)
      for (let j = 0; j < size; j++) {
        const brightness = (1 - (phase - times[j]) / 0.145) ** 2 * (1 - smooth(phase, 0.23, 0.47))
        colors.setXYZ(2 * j, brightness * 0.73, brightness * 0.92, brightness)
        colors.setXYZ(2 * j + 1, 0, 0, 0)
      }
      positions.needsUpdate = colors.needsUpdate = true
      geo.setDrawRange(0, 6 * (size - 1))
    }
    mesh.visible = size > 1
  }
}
// Continuous Hermite curves in seconds. Spin angles are unwrapped so
// the motion doesn't reverse at +/- pi or depend on the frame rate.
// time, pin x/y/z, wrist roll, palm turn, blade spin, release, offhand drop
const rest = [0, 0.163, -0.236, -0.562, 0.06, -0.3, 0, 0, 0]
const draw = [
  [0, 0.18, -0.392, -0.59, -0.76, 0.35, -3.05, 0.1, 1],
  [0.16, 0.223, -0.012, -0.562, -0.88, 0.26, -2.37, 0.1, 1],
  [0.34, 0.227, 0.004, -0.544, -0.91, 0.04, -2.47, 0.06, 1],
  [0.45, 0.213, -0.003, -0.542, -0.98, 0.04, -2.37, 0.04, 1],
  [0.57, 0.214, -0.037, -0.55, -1.07, -0.19, -1.95, 0.06, 1],
  [0.76, 0.21, -0.039, -0.54, -1.01, -0.21, -1.99, 0.07, 1],
  [0.89, 0.168, -0.093, -0.54, -0.82, 0.06, -1.75, 0.9, 0.73],
  [1, 0.119, -0.248, -0.57, -0.15, 0.51, 0.2, 0.65, 0.19],
  [1.08, 0.155, -0.252, -0.579, 0.29, -0.14, 0.08, 0, 0.03],
  [1.16, ...rest.slice(1)],
]
const inspect = [
  rest,
  [0.075, 0.175, -0.268, -0.548, 0.05, -0.11, -0.15, 0.45, 0.46],
  [0.18, 0.21, -0.109, -0.53, -0.75, -0.14, 1.65, 1, 1],
  [0.28, 0.242, 0.021, -0.544, -1.02, 0.14, 2.76, 1, 1],
  [0.415, 0.238, 0.014, -0.55, -0.92, -0.38, 3.81, 0.36, 1],
  [0.63, 0.235, 0.012, -0.548, -0.9, -0.41, 3.77, 0.06, 1],
  [1.3, 0.237, 0.009, -0.55, -0.91, -0.34, 3.73, 0.08, 1],
  [1.65, 0.242, 0.016, -0.556, -0.89, -0.22, 3.72, 0.16, 1],
  [1.77, 0.207, 0.008, -0.564, -0.92, 0.41, 4.28, 0.79, 1],
  [1.94, 0.157, -0.148, -0.561, -0.41, 0.8, 5.77, 1, 1],
  [2.065, 0.126, -0.143, -0.549, 0.24, 0.48, 6.84, 0.15, 1],
  [2.18, 0.128, -0.134, -0.54, 0.22, 0.33, 6.72, 0, 1],
  [3.46, 0.13, -0.135, -0.545, 0.255, 0.22, 6.69, 0, 1],
  [3.58, 0.137, -0.109, -0.55, 0.39, 0.39, 6.75, 0.38, 1],
  [3.72, 0.175, -0.023, -0.583, -0.7, 0.64, 8.83, 1, 0.95],
  [3.85, 0.162, -0.117, -0.559, -0.81, 0.28, 11.3, 0.91, 0.51],
  [3.984, 0.15, -0.261, -0.589, 0.184, -0.18, 12.68, 0.06, 0.05],
  [4.08, ...rest.slice(1, 6), Math.PI * 4, 0, 0],
]
const scratch = new Float32Array(9)
function pose(keys, t) {
  let i = 1
  while (i < keys.length - 1 && t > keys[i][0]) i++
  const b = keys[i - 1],
    c = keys[i],
    a = keys[i - 2] || b,
    d = keys[i + 1] || c
  const span = c[0] - b[0],
    u = T.MathUtils.clamp((t - b[0]) / span, 0, 1)
  for (let j = 1; j < 9; j++) {
    const m = (x, y) => (x * y <= 0 ? 0 : (2 * x * y) / (x + y))
    const slope = (c[j] - b[j]) / span
    const begin = b === a ? 0 : m((b[j] - a[j]) / (b[0] - a[0]), slope)
    const end = c === d ? 0 : m(slope, (d[j] - c[j]) / (d[0] - c[0]))
    scratch[j] = b[j] + (c[j] - b[j]) * u * u * (3 - 2 * u) + span * u * (1 - u) * ((1 - u) * begin - u * end)
  }
  return scratch
}
export function wield(g, m, weight) {
  const { grip, free, follow } = m.hands
  const t = 1.16 - g.drawKnife,
    u = 4.08 - g.inspectKnife
  const [, x, y, z, roll, turn, spin, open, drop] = g.drawKnife
    ? pose(draw, t)
    : g.inspectKnife
      ? pose(inspect, u)
      : rest
  const stride = (g.stride * weight * g.options.vmBob) / 100
  const sway = (weight * g.options.vmSway) / 100
  const offsetX = g.options.vmX * 0.01,
    offsetY = g.options.vmY * 0.01,
    offsetZ = g.options.vmZ * 0.01
  const bob = Math.sin(g.walkTime),
    rise = riseAt(g.walkTime, g.options.vmStyle)
  const squeeze = Math.min(1, g.camera.aspect / 1.53)
  const phase = 1 - g.shotDelay / (g.heavy ? 0.79 : 0.48)
  const strike = smooth(phase, 0.05, 0.28) - smooth(phase, 0.42, 1)
  const windup = smooth(phase, 0, 0.06) - smooth(phase, 0.06, 0.17)
  const arc = Math.sin(strike * Math.PI)
  const forward = g.heavy ? 0.145 : 0.62
  const dir = g.heavy ? 1 : g.slash
  grip.position.set(
    (x + offsetX + stride * bob * 0.013 + windup * 0.068 - forward * strike) * squeeze - g.swayX * sway,
    y +
      0.021 * stride * rise +
      0.003 * weight * Math.sin(g.time * 2.4) +
      strike * 0.125 +
      arc * 0.093 * dir +
      offsetY +
      g.swayY * sway,
    z + offsetZ - 0.015 * stride * bob - (g.heavy ? 0.265 : 0.069) * strike + 0.055 * windup,
  )
  grip.rotation.set(
    -0.08 - 0.26 * strike,
    turn - 0.26 * windup + strike * (g.heavy ? 1.32 : 1.04),
    roll + 0.042 * stride * bob + 0.41 * windup + strike * (g.heavy ? 0.62 : 1.5 + 0.7 * dir),
    'YXZ',
  )
  m.swivel.position.copy(grip.position)
  const reverse = g.drawKnife ? 1 - smooth(t, 0.8, 1) : smooth(u, 0.18, 0.37) - smooth(u, 1.71, 1.96)
  m.swivel.rotation.set(0, Math.PI * (1 - reverse), 1.52 + spin + 1.31 * reverse, 'ZYX')
  m.swivel.quaternion.premultiply(grip.quaternion)
  const fold = 1 - smooth(t, 0.43, 0.57)
  m.hinge.rotation.z = -2.39 * fold
  m.hinge.position.z = 0.012 * fold
  const sparkle = Math.max(
    0,
    1 - Math.abs(t - 0.53) * 9,
    1 - Math.abs(u - 0.35) * 9,
    1 - Math.abs(u - 1.89) * 8,
    arc * 0.55,
  )
  m.glint.material.opacity = weight * (0.15 + sparkle * 0.82)
  m.glint.scale.setScalar(0.035 + 0.19 * sparkle)
  m.flash.visible = false
  g.effects.flashlight.intensity = 0
  free.position.set(
    (-0.215 + offsetX - 0.014 * bob * stride - 0.108 * strike) * squeeze,
    -0.175 + offsetY + 0.017 * stride * bob - 0.24 * drop - 0.252 * strike - 0.064 * arc,
    -0.576 + offsetZ,
  )
  free.rotation.set(0.13 + 0.09 * stride * bob, 0.25 + 0.24 * drop, 0.145 - 0.32 * strike, 'YXZ')
  follow(open, strike)
  m.trail(phase, weight && !g.heavy && phase > 0.055 && phase < 0.55)
}
