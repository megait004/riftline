import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import asset from '../assets/sheriff.json'

export const sheriffCredit = asset.credit
let pieces, material, remote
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
export function remoteSheriff(root) {
  load()
  remote ??= mergeGeometries(Object.values(pieces))
  const gun = new T.Mesh(remote, material)
  gun.position.set(-0.105, 0.48, 0.3)
  gun.rotation.y = Math.PI
  root.add(gun)
  return gun
}
export function sheriff(root) {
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
  return { barrel, clip, hammer, trigger }
}
const smooth = (a, b, t) => T.MathUtils.smootherstep(t, a, b)
export function cycleSheriff(g, m, t, kick) {
  const open = smooth(0.1, 0.28, t) - smooth(0.71, 0.86, t)
  const reach = smooth(0.18, 0.38, t) - smooth(0.7, 0.91, t)
  const load = smooth(0.36, 0.57, t) - smooth(0.57, 0.72, t)
  const seat = smooth(0.64, 0.7, t) - smooth(0.7, 0.76, t)
  // Break at the source model's underbarrel hinge. The drum, hammer and
  // trigger have separate pivots, so no detachable pistol mag or slide.
  m.root.position.x -= open * 0.058
  m.root.position.y += open * 0.124 + seat * 0.018
  m.root.position.z -= open * 0.128
  m.root.rotation.x += 0.58 * open - 0.18 * seat
  m.root.rotation.y += open * 0.29
  m.root.rotation.z -= open * 0.42
  m.barrel.rotation.x = -1.19 * open
  const index = g.ammo[1].mag + 1 - smooth(0, 0.105, g.recoilTime)
  m.clip.rotation.z = (-index * Math.PI) / 3 + 2 * Math.PI * smooth(0.28, 0.65, t)
  m.clip.position.z = 0.038 + 0.036 * load
  m.hammer.rotation.x =
    -0.72 * (smooth(0.06, 0.13, g.recoilTime) - smooth(0.17, 0.24, g.recoilTime)) - 0.43 * open
  m.trigger.rotation.x = kick * 0.31
  g.grasp(m, true, reach, kick, 0, 0, g.nade.motion / 0.34, 0)
}
