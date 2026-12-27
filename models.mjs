// Offline conversion of the four supplied GLBs into compact, game-space meshes.
import fs from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
import { resolve } from 'node:path'
globalThis.self = globalThis
globalThis.createImageBitmap = async (blob) => ({ blob })
await MeshoptSimplifier.ready
const V = (...p) => new T.Vector3(...p)
const pack = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64')
const out = { textures: {}, parts: {}, credits: [] }
// Re-exported GLBs (Blender) can drop asset.extras; keep the previous credit.
const previous = fs.existsSync('assets/models.json')
  ? JSON.parse(fs.readFileSync('assets/models.json', 'utf8'))
  : null
const names = {
  prime: 'karambit_prime_valorant',
  gaia: 'gaia_vandal_red',
  jett: 'jett__valorant',
  neon: 'neon__valorant',
}
for (const [key, name] of Object.entries(names)) {
  const bytes = fs.readFileSync(resolve(process.argv[2] || '.', name + '.glb'))
  const { scene, parser } = await new GLTFLoader().parseAsync(
    bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
    '',
  )
  out.credits.push(parser.json.asset.extras || previous?.credits?.[out.credits.length] || {})
  const actor = key === 'jett' || key === 'neon'
  const bone = (name) => bones.get(name)
  const bones = new Map(),
    meshes = []
  scene.updateMatrixWorld(true)
  scene.traverse((o) => {
    if (o.isBone) bones.set(o.name.replace(/_\d+$/, ''), o)
    if (o.isMesh) meshes.push(o)
  })
  const pos = (b) => b.getWorldPosition(V())
  const center = actor ? pos(bone('Pelvis')) : null
  function point(start, end, target) {
    const a = bone(start),
      b = bone(end),
      d = pos(b).sub(pos(a)).normalize()
    const rot = new T.Quaternion().setFromUnitVectors(d, target.normalize())
    a.quaternion.copy(
      a.parent
        .getWorldQuaternion(new T.Quaternion())
        .invert()
        .multiply(rot)
        .multiply(a.getWorldQuaternion(new T.Quaternion())),
    )
    scene.updateMatrixWorld(true)
  }
  const rest = new Map(),
    inverse = new Map()
  if (actor) {
    for (const [name, b] of bones) inverse.set(name, b.matrixWorld.clone().invert())
    for (const o of meshes)
      rest.set(
        o,
        Array.from({ length: o.geometry.attributes.position.count }, (_, j) =>
          o.getVertexPosition(j, V()).applyMatrix4(o.matrixWorld),
        ),
      )
  }
  if (actor)
    for (const [side, sign] of [
      ['L_', 1],
      ['R_', -1],
    ]) {
      point(side + 'Shoulder', side + 'Elbow', sign > 0 ? V(0.007, -0.225, 0.268) : V(-0.135, -0.3, 0.13))
      point(side + 'Elbow', side + 'Hand', sign > 0 ? V(-0.21, 0.093, 0.17) : V(0.153, 0.127, 0.198))
      point(side + 'Hand', side + 'Index1', V(-sign * 0.03, 0.023, 0.096))
    }
  // The supplied rigs contain stray distant influences (e.g. toe on a hand).
  // Blend bind-pose points along the shoulder, elbow and wrist in model space.
  function pose(v) {
    const x = Math.abs(v.x - center.x),
      y = v.y,
      side = v.x < center.x ? 'R_' : 'L_'
    if (y < 0.82 || y > 1.81 || x < 0.14) return v
    const blend = T.MathUtils.smoothstep
    const strength =
      blend(x, y > 1.54 ? 0.14 : 0.22, y > 1.54 ? 0.22 : 0.288) *
      blend(y, 0.82, 0.94) *
      (1 - blend(y, 1.69, 1.81))
    const warp = (joint) =>
      v
        .clone()
        .applyMatrix4(inverse.get(side + joint))
        .applyMatrix4(bone(side + joint).matrixWorld)
    const arm = warp('Shoulder')
      .lerp(warp('Elbow'), 1 - blend(y, 1.328, 1.435))
      .lerp(warp('Hand'), 1 - blend(y, 1.108, 1.18))
    return v.lerp(arm, strength)
  }
  const parts = (out.parts[key] = [])
  for (const o of meshes) {
    const g = o.geometry,
      m = o.material
    const tex = m.map || m.emissiveMap
    const id = m.name
    if (tex && !out.textures[id]) {
      const blob = Buffer.from(await tex.image.blob.arrayBuffer())
      out.textures[id] = (
        await sharp(blob)
          .resize({ width: actor ? 1024 : 1536, withoutEnlargement: true })
          .webp({ quality: 88 })
          .toBuffer()
      ).toString('base64')
    }
    const raw = g.attributes.position
    const points = new Float32Array(raw.count * 3)
    for (let j = 0; j < raw.count; j++) {
      const v = actor ? pose(rest.get(o)[j]) : o.getVertexPosition(j, V()).applyMatrix4(o.matrixWorld)
      if (actor) v.set(v.x - center.x, v.y + 0.012, v.z - center.z).multiplyScalar(0.835)
      if (key === 'gaia') v.set((v.z + 219.153) * 0.82, (v.y - 7.838) * 0.74, (89.101 - v.x) * 0.77)
      if (key === 'prime') v.set(-(v.y + 0.018) * 0.45, (v.x - 0.033) * 0.45, (v.z + 0.009) * 0.55)
      v.toArray(points, 3 * j)
    }
    let idx = new Uint32Array(g.index.array)
    if (actor && idx.length > 1200) {
      // Hands and face carry most of the silhouette up close, so lock their
      // vertices and spend the triangle budget on the body instead.
      const lock = new Uint8Array(raw.count)
      const anchors = ['L_Hand', 'R_Hand', 'Head', 'L_Elbow', 'R_Elbow']
      const range = { Head: 0.14, 'L_Hand': 0.16, 'R_Hand': 0.16, 'L_Elbow': 0.09, 'R_Elbow': 0.09 }
      for (let j = 0; j < raw.count; j++) {
        const v = o.getVertexPosition(j, V()).applyMatrix4(o.matrixWorld)
        for (const name of anchors) {
          const b = bone(name)
          if (b && v.distanceTo(pos(b)) < range[name]) {
            lock[j] = 1
            break
          }
        }
      }
      const target = Math.floor((idx.length * (idx.length > 20000 ? 0.085 : 0.26)) / 3) * 3
      idx = MeshoptSimplifier.simplify(idx, points, 3, target, 0.03, ['Permissive'], lock)[0]
    }
    const order = new Map(),
      p = [],
      uv = []
    const compact = Uint16Array.from(idx, (k) => {
      if (!order.has(k)) {
        order.set(k, order.size)
        p.push(...points.subarray(k * 3, k * 3 + 3))
        if (tex) uv.push(g.attributes.uv.getX(k), g.attributes.uv.getY(k))
      }
      return order.get(k)
    })
    console.log(key, id, idx.length / 3)
    parts.push({
      id,
      clip: key === 'gaia' && ['Object_4', 'Object_5'].includes(o.name),
      p: pack(new Float32Array(p)),
      uv: pack(new Float32Array(uv)),
      index: pack(compact),
    })
  }
}
fs.writeFileSync('assets/models.json', JSON.stringify(out))
