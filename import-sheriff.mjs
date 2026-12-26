// Offline import of the supplied GLB. Bake rigid rig sections in camera coordinates.
import { readFile, writeFile } from 'node:fs/promises'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'
globalThis.self = globalThis
globalThis.createImageBitmap = async (blob) => ({ blob })
await MeshoptSimplifier.ready
const bytes = await readFile(process.argv[2] || 'arcane_sheriff.glb')
const { scene, parser } = await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
  '',
)
const model = scene.getObjectByName('Object_6') || scene.getObjectByProperty('isSkinnedMesh', true)
const texture = await sharp(Buffer.from(await model.material.map.image.blob.arrayBuffer()))
  .resize(768)
  .webp({ quality: 88 })
  .toBuffer()
const geo = model.geometry
const { position, uv, skinIndex, normal } = geo.attributes
const groups = { body: [], barrel: [], cylinder: [], hammer: [], trigger: [] }
const budget = { body: 770, barrel: 780, cylinder: 600, hammer: 138, trigger: 54 }
const tri = geo.index.array
for (let i = 0; i < tri.length; i += 3) {
  const name = model.skeleton.bones[skinIndex.getX(tri[i])].name
  const id = name.startsWith('Mag_Holder')
    ? 'cylinder'
    : name.startsWith('Mag_Rotator') || name.startsWith('Charging')
      ? 'barrel'
      : name.startsWith('Hammer')
        ? 'hammer'
        : name.startsWith('Trigger')
          ? 'trigger'
          : 'body'
  groups[id].push(tri[i], tri[i + 1], tri[i + 2])
}
const pack = (a) => Buffer.from(a.buffer).toString('base64')
const parts = {}
let count = 0
const scale = 0.4253 / (geo.boundingBox.max.x - geo.boundingBox.min.x)
for (const [id, indices] of Object.entries(groups)) {
  const [reduced] = MeshoptSimplifier.simplifyWithAttributes(
    new Uint32Array(indices),
    position.array,
    3,
    uv.array,
    2,
    [0.025, 0.025],
    null,
    budget[id] * 3,
    0.018,
    ['Permissive'],
  )
  const lookup = new Map(),
    p = [],
    n = [],
    tex = []
  const idx = Uint16Array.from(reduced, (k) => {
    if (!lookup.has(k)) {
      lookup.set(k, lookup.size)
      p.push(
        ...[position.getZ(k), position.getY(k) - 0.0686, 0.055 - position.getX(k)].map((x) =>
          Math.round(x * 10000 * scale),
        ),
      )
      n.push(...[normal.getZ(k), normal.getY(k), -normal.getX(k)].map((x) => Math.round(x * 127)))
      tex.push(Math.round(uv.getX(k) * 65535), Math.round(uv.getY(k) * 65535))
    }
    return lookup.get(k)
  })
  parts[id] = {
    p: pack(new Int16Array(p)),
    n: pack(new Int8Array(n)),
    uv: pack(new Uint16Array(tex)),
    idx: pack(idx),
  }
  count += idx.length / 3
  console.log(id, indices.length / 3, '->', idx.length / 3)
}
if (count > 2900 || !count) throw Error('Unexpected topology')
const data = JSON.stringify({ credit: parser.json.asset.extras, parts, atlas: texture.toString('base64') })
await writeFile('assets/sheriff.json', data)
console.log({ count, bytes: data.length, texture: texture.length })
