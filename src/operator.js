import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import asset from '../assets/operator.json'

export const OP = 3
// Viewmodel timing, independent of the firing cooldown retained across swaps.
export const OP_BOLT_END = 1.31
// Hit ids 3–5 already describe the two ultimates and the heavy knife.
export const OP_HIT = 6
export const opStats = {
  name: 'OPERATOR',
  size: 5,
  stock: 10,
  rate: 1.55,
  reload: 2.65,
  damage: 150,
  recoil: 0.069,
}
export const opDamage = (part) => (part === 'head' ? 255 : part === 'leg' ? 120 : opStats.damage)
export const opCredit = asset.credit
const unpack = (s, Type) => new Type(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer)
let material, pieces, remote
function load() {
  if (pieces) return
  const map = new T.TextureLoader().load('data:image/webp;base64,' + asset.atlas)
  map.colorSpace = T.SRGBColorSpace
  map.flipY = false
  material = new T.MeshPhongMaterial({ map, shininess: 18, specular: 0x383f49 })
  pieces = {}
  for (const [name, part] of Object.entries(asset.parts)) {
    const g = new T.BufferGeometry()
    g.setAttribute(
      'position',
      new T.BufferAttribute(
        Float32Array.from(unpack(part.p, Int16Array), (v) => v * 0.0001),
        3,
      ),
    )
    g.setAttribute('uv', new T.BufferAttribute(unpack(part.uv, Uint16Array), 2, true))
    g.setIndex(new T.BufferAttribute(unpack(part.idx, Uint16Array), 1))
    g.computeVertexNormals()
    pieces[name] = g
  }
}
export function remoteOperator(parent) {
  load()
  remote ??= mergeGeometries(Object.values(pieces))
  const mesh = new T.Mesh(remote, material)
  mesh.position.set(-0.095, 0.43, 0.185)
  mesh.rotation.y = Math.PI
  mesh.scale.setScalar(0.86)
  mesh.visible = false
  parent.add(mesh)
  return mesh
}
export function operator(chassis, clip, bolt) {
  load()
  chassis.add(new T.Mesh(pieces.body, material))
  bolt.add(new T.Mesh(pieces.bolt, material))
  const magazine = new T.Mesh(pieces.clip, material)
  magazine.position.set(0, 0.121, 0.115)
  clip.add(magazine)
}
export function scopeStrength(g) {
  return g.gun === OP && !g.power.ult && !g.power.cast && !g.dash && !(g.agent && g.boost)
    ? T.MathUtils.smoothstep(g.aim, 0.48, 0.82)
    : 0
}
