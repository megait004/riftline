// Run offline with Bun alongside the three supplied GLBs. No runtime GLTF parsing.
import fs from 'node:fs'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptSimplifier as simplify } from 'meshoptimizer'
import sharp from 'sharp'
globalThis.self = globalThis
globalThis.createImageBitmap = async (blob) => ({ blob })
await simplify.ready
const V = (...p) => new T.Vector3(...p)
const pack = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64')
const result = { textures: {}, parts: { chamber: [] }, gear: {}, credits: [] }
for (const [key, name] of Object.entries({
  chamber: 'chamber_valorant_3d_model.glb',
  pistol: 'chamber_pistol.glb',
  tour: 'valorant_chamber_tour_de_force_sniper.glb',
})) {
  const { scene, parser } = await new GLTFLoader().parseAsync(
    Uint8Array.from(fs.readFileSync(name)).buffer,
    '',
  )
  result.credits.push(parser.json.asset.extras)
  const actor = key === 'chamber',
    pistol = key === 'pistol'
  const meshes = [],
    bones = {}
  scene.traverse((o) => {
    if (o.isMesh && (!actor || o.isSkinnedMesh)) meshes.push(o)
    if (o.isBone) bones[o.name.replace(/^mixamorig/, '').replace(/_\d+$/, '')] = o
  })
  scene.updateMatrixWorld(true)
  const pos = (b) => b.getWorldPosition(V())
  const buckets = new Map()
  if (actor) {
    const bend = (a, b, target) => {
      const bone = bones[a],
        axis = pos(bones[b]).sub(pos(bone)).normalize()
      const q = new T.Quaternion().setFromUnitVectors(axis, target.normalize())
      bone.quaternion.copy(
        bone.parent
          .getWorldQuaternion(new T.Quaternion())
          .invert()
          .multiply(q)
          .multiply(bone.getWorldQuaternion(new T.Quaternion())),
      )
      scene.updateMatrixWorld(true)
    }
    for (const left of [true, false]) {
      const side = left ? 'Left' : 'Right'
      bend(side + 'Arm', side + 'ForeArm', left ? V(0.24, -0.18, 0.055) : V(0.14, -0.27, 0.046))
      bend(side + 'ForeArm', side + 'Hand', left ? V(0.2, 0.06, 0.22) : V(0.18, 0.12, -0.08))
      bend(side + 'Hand', side + 'HandIndex1', V(0.1, 0.03, 0.005))
    }
  }
  let total = 0,
    kept = 0
  for (const m of meshes) {
    const g = m.geometry,
      mat = m.material,
      a = g.attributes
    const id = actor
      ? mat.name.includes('Hair')
        ? 'hair'
        : mat.name.includes('Glass')
          ? 'glass'
          : 'fabric'
      : key
    const bucket = buckets.get(id) ?? { p: [], v: [], i: [] }
    buckets.set(id, bucket)
    if (actor && mat.map && !result.textures[id]) {
      const texture = Buffer.from(await mat.map.image.blob.arrayBuffer())
      result.textures[id] = (
        await sharp(texture)
          .resize({ width: id === 'hair' ? 384 : 1024, withoutEnlargement: true })
          .webp({ quality: 88 })
          .toBuffer()
      ).toString('base64')
    }
    const n = a.position.count,
      dim = actor ? 2 : 3
    const points = new Float32Array(n * 3),
      attrs = new Float32Array(n * dim)
    for (let j = 0; j < n; j++) {
      const v = m.getVertexPosition(j, V()).applyMatrix4(m.matrixWorld)
      if (actor) v.set(-(v.z + 1.092), v.y + 0.003, v.x + 0.015).multiplyScalar(0.87)
      else if (pistol) v.set(-v.z, v.y - 0.95, v.x - 0.49).multiplyScalar(0.335)
      else v.set(v.z, v.y - 5.52, -v.x - 10).multiplyScalar(0.034)
      v.toArray(points, j * 3)
      if (actor) {
        attrs[j * 2] = a.uv.getX(j)
        attrs[j * 2 + 1] = a.uv.getY(j)
      } else {
        const rgb = pistol
          ? new T.Color(
              {
                Black: 0x20212d,
                Gold: 0xffb832,
                White: 0xefe6d7,
                White_Emission: 0xffe396,
                Blue_Emission: 0x80fdff,
              }[mat.name] || 0x343444,
            )
          : new T.Color().fromBufferAttribute(a.color, j)
        if (!pistol && rgb.r < 0.02) rgb.set(0x201927)
        rgb.toArray(attrs, j * 3)
      }
    }
    let idx = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: n }, (_, j) => j)
    total += idx.length / 3
    const frac = actor ? (n > 15000 ? 0.082 : 0.25) : pistol ? 0.29 : 0.176
    if (idx.length > 240) {
      const weights = actor ? [0.032, 0.032] : [0.19, 0.19, 0.19]
      idx = simplify.simplifyWithAttributes(
        idx,
        points,
        3,
        attrs,
        dim,
        weights,
        null,
        Math.max(72, 3 * Math.floor((idx.length * frac) / 3)),
        actor ? 0.02 : 0.04,
        ['Permissive'],
      )[0]
    }
    kept += idx.length / 3
    const lut = new Map()
    for (const j of idx) {
      if (!lut.has(j)) {
        lut.set(j, bucket.p.length / 3)
        bucket.p.push(...points.subarray(j * 3, j * 3 + 3))
        bucket.v.push(...attrs.subarray(j * dim, j * dim + dim))
      }
      bucket.i.push(lut.get(j))
    }
  }
  for (const [id, b] of buckets) {
    if (actor)
      result.parts.chamber.push({
        id,
        p: pack(Float32Array.from(b.p)),
        uv: pack(Float32Array.from(b.v)),
        index: pack(Uint16Array.from(b.i)),
      })
    else
      result.gear[key] = {
        p: pack(Int16Array.from(b.p, (n) => Math.round(n * 20000))),
        color: pack(Uint8Array.from(b.v, (n) => Math.round(Math.min(1, n) * 255))),
        index: pack(Uint16Array.from(b.i)),
      }
  }
  console.log(key, total, '->', kept)
}
fs.writeFileSync('assets/chamber.json', JSON.stringify(result))
