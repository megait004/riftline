import { sheriffTempo, inspectDuration } from './viewmodel.js'
import { finishSelector, skinIndex } from './finishes.js'
import * as T from 'three'
import { group } from './mesh.js'
import { frontier, cartridges, remoteFrontier } from './frontier.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import asset from '../assets/sheriff.json'

export const sheriffCredit = asset.credit
let pieces, material
const unpack = (x, type) => new type(Uint8Array.from(atob(x), (c) => c.charCodeAt(0)).buffer)
function load() {
  if (pieces) return
  const map = new T.TextureLoader().load('data:image/webp;base64,' + asset.atlas)
  map.flipY = false
  map.colorSpace = T.SRGBColorSpace
  material = new T.MeshPhongMaterial({ map, shininess: 22, specular: 0x393746, side: T.DoubleSide })
  pieces = {}
  for (const [key, part] of Object.entries(asset.parts)) {
    const g = new T.BufferGeometry()
    g.setAttribute(
      'position',
      new T.BufferAttribute(
        Float32Array.from(unpack(part.p, Int16Array), (n) => n * 0.0001),
        3,
      ),
    )
    g.setAttribute('normal', new T.BufferAttribute(unpack(part.n, Int8Array), 3, true))
    g.setAttribute('uv', new T.BufferAttribute(unpack(part.uv, Uint16Array), 2, true))
    g.setIndex(new T.BufferAttribute(unpack(part.idx, Uint16Array), 1))
    pieces[key] = g
  }
}
// Both world meshes share their geometry across players. Keep the original
// authored Arcane pivot, with the same length and muzzle plane as Old West.
let remoteArcane
export function remoteSheriff(parent) {
  load()
  const root = group(parent)
  const west = remoteFrontier(root)
  remoteArcane ??= mergeGeometries(Object.values(pieces))
  const classic = new T.Mesh(remoteArcane, material)
  const bounds = new T.Box3().setFromObject(west)
  if (!remoteArcane.boundingBox) remoteArcane.computeBoundingBox()
  const { min, max } = remoteArcane.boundingBox
  const scale = (bounds.max.z - bounds.min.z) / (max.z - min.z)
  classic.scale.setScalar(scale)
  classic.position.z = bounds.min.z - min.z * scale
  root.position.set(-0.105, 0.48, 0.3)
  root.rotation.y = Math.PI
  root.add(classic)
  const finish = finishSelector(1, [west])
  root.setSkin = (skin) => {
    root.skin = skinIndex(skin)
    finish(root.skin === 2)
    classic.visible = root.skin === 1
    west.visible = !classic.visible
  }
  root.setSkin(2)
  return root
}
function arcane(root) {
  load()
  function pivot(parent, name, y, z) {
    const joint = new T.Group()
    joint.position.set(0, y, z)
    const mesh = new T.Mesh(pieces[name], material)
    mesh.position.set(0, -y, -z)
    joint.add(mesh)
    parent.add(joint)
    return joint
  }
  root.add(new T.Mesh(pieces.body, material))
  const barrel = pivot(root, 'barrel', -0.034, 0.055 - 0.135)
  const clip = pivot(barrel, 'cylinder', 0, 0.055 - 0.097)
  clip.position.sub(barrel.position)
  const hammer = pivot(root, 'hammer', -0.004, 0.055 - 0.022)
  const trigger = pivot(root, 'trigger', -0.033, 0.055 - 0.071)
  return { body: root, barrel, clip, hammer, trigger }
}
const smooth = (a, b, t) => T.MathUtils.smootherstep(t, a, b)

// A tapered sliver follows the tip through a spin. It lives in the trigger
// pivot's local plane, so camera movement cannot smear the scenery.
function spinTrail(joint) {
  const points = [],
    colors = [],
    indices = []
  for (let i = 0; i <= 18; i++) {
    const t = i / 18,
      a = 0.278 - t * 1.46
    for (const side of [-1, 1]) {
      const r = 0.299 + side * 0.006 * (1 - t)
      points.push(0, r * Math.sin(a), -r * Math.cos(a))
      colors.push(1, 0.92, 0.77, 0.29 * (1 - t) ** 2)
    }
    const k = i * 2
    if (i) indices.push(k - 2, k - 1, k, k, k - 1, k + 1)
  }
  const geom = new T.BufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geom.setAttribute('color', new T.Float32BufferAttribute(colors, 4))
  geom.setIndex(indices)
  const streak = new T.Mesh(
    geom,
    new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  )
  streak.material.forceSinglePass = true
  streak.visible = false
  joint.add(streak)
  return streak
}
export function sheriff(parent) {
  // Only the revolver rotates around the trigger during a spin, never the wrist.
  const joint = group(parent, 0, -0.082, -0.019)
  const mount = group(joint, 0, 0.082, 0.019)
  const west = frontier(mount),
    classic = arcane(group(mount))
  classic.body.visible = false
  const finish = finishSelector(1, [west.body, west.clip, west.hammer, west.trigger, west.loader])
  const select = (skin) => {
    finish(skin === 2)
    classic.body.visible = skin === 1
    west.body.visible = skin !== 1
  }
  select(2)
  return { ...west, west, classic, joint, streak: spinTrail(joint), select }
}
const turn = 2 * Math.PI
const windowAt = (v, a, b, c, d) => smooth(a, b, v) - smooth(c, d, v)
const spinAt = (v, start, end, n) => turn * n * T.MathUtils.clamp((v - start) / (end - start), 0, 1)
export function cycleSheriff(g, m, t, kick) {
  const classic = g.options.sheriffSkin === 1,
    rig = classic ? m.classic : m.west
  m.select(g.options.sheriffSkin)
  m.barrel = rig.barrel
  m.clip = rig.clip
  m.hammer = rig.hammer
  m.trigger = rig.trigger
  const p = m.root.position,
    r = m.root.rotation
  const idx = (g.ammo?.[1]?.mag ?? 0) + 1 - smooth(0, 0.095, g.recoilTime)
  const reduced = g.options.reduced
  const progress = g.swap ? 1 - g.swap / g.swapDuration : 1
  const draw = g.swap && g.swapDuration > 0.35 && !reduced
  const y = g.inspectGun ? (inspectDuration[1] - g.inspectGun) * sheriffTempo : 0
  const rel = t * 2.25
  const reach = windowAt(rel, 0.035, 0.23, 0.37, 0.59) + windowAt(rel, 0.77, 0.92, 1.11, 1.26)
  const opened = windowAt(rel, 0.21, 0.42, 1.66, 1.85)
  const eject = windowAt(rel, 0.34, 0.52, 0.63, 0.91)
  const stuff = windowAt(rel, 0.65, 0.95, 1.22, 1.46)
  const slap = windowAt(rel, 1.41, 1.58, 1.69, 1.9)
  const dip = windowAt(rel, 0, 0.27, 0.34, 0.57)
  const present = windowAt(rel, 0.04, 0.39, 1.8, 2.19)
  const drawLift = draw ? windowAt(progress, 0, 0.22, 0.51, 0.86) : 0
  const show = windowAt(y, 0, 0.24, 7.79, 8.53)
  const first = windowAt(y, 0, 0.37, 0.99, 1.49)
  const sweep = windowAt(y, 1.19, 1.69, 2.31, 2.69)
  const sweepBack = windowAt(y, 2.6, 3.11, 4.04, 4.48)
  const inspectOpen = windowAt(y, 4.64, 4.93, 5.71, 5.95)
  const inspectLoad = windowAt(y, 4.86, 5.115, 5.32, 5.56)
  const roll = windowAt(y, 5.99, 6.48, 7.46, 7.91)
  const open = Math.max(opened, inspectOpen)
  const showRound = windowAt(y, 4.9, 5.14, 5.47, 5.72)
  const tip = windowAt(y, 4.45, 4.745, 4.86, 5.13) + windowAt(y, 5.45, 5.68, 5.8, 6.05)
  const catchGun = windowAt(rel, 1.67, 1.87, 1.94, 2.23) + windowAt(y, 5.79, 6.02, 6.05, 6.28)
  const toss = reduced ? 0 : windowAt(y, 0.96, 1.24, 1.28, 1.62) + windowAt(y, 4.11, 4.45, 4.51, 4.73)
  const low = reduced ? 0 : windowAt(y, 1.53, 2.05, 2.18, 2.48) + windowAt(y, 2.58, 2.9, 3.11, 3.49)
  const spinning = draw
    ? windowAt(progress, 0, 0.07, 0.41, 0.49)
    : windowAt(y, 0, 0.05, 1.075, 1.12) +
      windowAt(y, 1.22, 1.28, 2.52, 2.57) +
      windowAt(y, 2.64, 2.7, 4.45, 4.49)
  const spin = draw
    ? spinAt(progress, 0, 0.44, 1)
    : spinAt(y, 0, 1.12, 5) - spinAt(y, 1.22, 2.57, 6) + spinAt(y, 2.64, 4.49, 8)
  const s = reduced ? 0.67 : 1
  const compact = Math.min(1, g.camera.aspect)
  p.x +=
    compact *
    (0.031 * drawLift +
      0.085 * toss +
      0.088 * low +
      0.094 * roll -
      0.093 * present +
      0.038 * dip +
      0.017 * slap -
      0.065 * inspectOpen -
      0.067 * sweepBack +
      0.027 * stuff)
  p.y +=
    -0.061 * eject +
    0.078 * toss -
    0.06 * low -
    0.106 * roll -
    0.103 * tip -
    0.27 * (1 - smooth(0, draw ? 0.18 : 0.85, progress)) +
    0.093 * drawLift +
    0.002 * present -
    0.031 * dip -
    0.048 * slap +
    0.043 * show +
    0.086 * first -
    0.078 * sweepBack -
    0.062 * sweep -
    0.023 * showRound
  p.z -= 0.07 * present + 0.083 * drawLift + 0.164 * show + 0.028 * inspectOpen
  r.x +=
    0.45 * drawLift +
    0.45 * catchGun +
    0.07 * showRound -
    0.14 * present -
    1.31 * eject +
    0.4 * stuff -
    1.34 * slap +
    0.28 * show +
    0.44 * first -
    0.44 * sweepBack -
    0.17 * roll -
    1.51 * tip
  r.y +=
    compact *
    (0.41 * dip -
      0.23 * eject -
      0.43 * stuff +
      0.24 * slap +
      0.42 * drawLift +
      0.57 * show -
      0.66 * tip -
      1.02 * showRound +
      0.345 * roll +
      0.42 * sweepBack)
  r.z +=
    -0.1 * present +
    0.22 * eject -
    0.68 * stuff +
    0.15 * slap -
    0.29 * drawLift -
    0.77 * showRound +
    0.83 * roll -
    (reduced ? 0.23 : 2.48) * sweepBack
  // The explicit inspect gesture stays legible with reduced effects.
  // Shorter bursts without a trail, camera shake or toss.
  m.joint.rotation.x = reduced
    ? spinAt(y, 0, 1.12, 3) - spinAt(y, 1.22, 2.57, 3) + spinAt(y, 2.64, 4.49, 4)
    : spin
  m.streak.visible = !reduced && spinning > 0.07
  m.streak.scale.y = y >= 1.22 && y <= 2.57 ? -1 : 1
  m.streak.material.opacity = spinning
  m.loose = spinning * s
  m.present = Math.max(present, show)
  m.reachBarrel = rel < 0.7 && !!g.reload
  m.loading = !classic && (inspectLoad > 0 || (rel >= 0.7 && rel < 1.32))
  m.single = inspectLoad > 0
  m.withdraw =
    Math.max(show, drawLift, windowAt(rel, 0.43, 0.67, 0.725, 0.98), windowAt(rel, 1.19, 1.34, 1.65, 2.1)) *
    (1 - inspectLoad)
  m.fan = (1 - smooth(0.021, 0.085, g.recoilTime)) * s * (1 - present)
  if (classic) {
    rig.barrel.rotation.x = -1.19 * open
    rig.clip.position.z = 0.038 + 0.032 * stuff
  } else {
    rig.barrel.rotation.z = 1.83 * open
    rig.barrel.position.x = -0.041 * open
    rig.clip.position.z = 0.012 * windowAt(rel, 0.39, 0.49, 0.57, 0.66)
  }
  rig.clip.rotation.z =
    (-idx * Math.PI) / 3 + turn * (smooth(0.55, 1.05, rel) + (reduced ? 0 : 4 * smooth(6.34, 7.08, y)))
  if (!classic) cartridges(rig, g.reload ? rel - 0.48 : -1, open, y)
  rig.hammer.rotation.x =
    -0.78 *
    (windowAt(g.recoilTime, 0.05, 0.11, 0.19, 0.28) + 0.52 * open + 0.9 * windowAt(y, 7.48, 7.75, 7.82, 7.97))
  rig.trigger.rotation.x = kick * 0.4
  g.grasp(m, true, Math.max(reach, inspectLoad), kick, m.fan, 0, 0)
}
