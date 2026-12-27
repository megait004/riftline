// Offline conversion of the supplied Sketchfab GLB and isolated first shot.
import { readFile, writeFile } from 'node:fs/promises'
import { MeshoptSimplifier } from 'meshoptimizer'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import sharp from 'sharp'
import { chromium } from 'playwright'

const [glb, audio] = process.argv.slice(2)
globalThis.self = globalThis
globalThis.createImageBitmap = async (blob) => ({ blob })
await MeshoptSimplifier.ready
const bytes = await readFile(glb)
const { scene, parser } = await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
  '',
)
const pack = (a) => Buffer.from(a.buffer).toString('base64')
const layout = [
  null, // Standalone decorative cartridge outside the weapon.
  [0, 0, 512, 840],
  [512, 256, 128, 88],
  [640, 256, 128, 126],
  [512, 0, 256, 318],
  [512, 384, 128, 76],
  [640, 384, 128, 186],
]
const images = [],
  meshes = []
scene.traverse((o) => {
  if (o.isMesh) meshes.push(o)
})
const groups = {}
let total = 0,
  original = 0
for (const o of meshes) {
  const geo = o.geometry
  const id = parser.associations.get(o.material).materials
  original += geo.index.count / 3
  if (!layout[id]) continue
  const [left, top, size, target] = layout[id]
  const texture = Buffer.from(await o.material.map.image.blob.arrayBuffer())
  const input = await sharp(texture).resize(size, size).png().toBuffer()
  images.push({ input, left, top })
  const { position: p, uv } = geo.attributes
  const [indices] = MeshoptSimplifier.simplifyWithAttributes(
    new Uint32Array(geo.index.array),
    p.array,
    3,
    uv.array,
    2,
    [0.008, 0.008],
    null,
    target * 3,
    0.03,
    ['Permissive'],
  )
  console.log(o.name, geo.index.count / 3, '->', indices.length / 3)
  total += indices.length / 3
  const part = id === 2 ? 'clip' : id === 3 ? 'bolt' : 'body'
  const dst = (groups[part] ??= { pos: [], uv: [], idx: [] })
  const remap = new Map()
  for (const k of indices) {
    if (!remap.has(k)) {
      remap.set(k, dst.pos.length / 3)
      // Convert the source's +X stock, +Z up to camera space, 0.1 mm units.
      const scale = 0.0071
      dst.pos.push(
        ...[(p.getY(k) - 1.46) * scale, (p.getZ(k) - 16.25) * scale, (p.getX(k) - 17) * scale].map((x) =>
          Math.round(x * 10000),
        ),
      )
      dst.uv.push(
        Math.round(((left + uv.getX(k) * size) / 768) * 65535),
        Math.round(((top + uv.getY(k) * size) / 512) * 65535),
      )
    }
    dst.idx.push(remap.get(k))
  }
}
if (total > 2100 || !groups.clip || !groups.bolt) throw Error('Unexpected model or triangle count: ' + total)
const atlas = await sharp({ create: { width: 768, height: 512, channels: 3, background: '#292d35' } })
  .composite(images)
  .webp({ quality: 82 })
  .toBuffer()
const parts = Object.fromEntries(
  Object.entries(groups).map(([key, g]) => [
    key,
    { p: pack(new Int16Array(g.pos)), uv: pack(new Uint16Array(g.uv)), idx: pack(new Uint16Array(g.idx)) },
  ]),
)
const json = JSON.stringify({ credit: parser.json.asset.extras, parts, atlas: atlas.toString('base64') })
await writeFile('assets/operator.json', json)
console.log({ original, total, atlas: atlas.length, packed: json.length })
const browser = await chromium.launch({ headless: true, channel: 'chrome' })
try {
  const page = await browser.newPage()
  const result = await page.evaluate(
    async (s) => {
      const rate = 32000
      const ac = new OfflineAudioContext(1, rate, rate)
      const clip = await ac.decodeAudioData(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer)
      const mix = new Float32Array(Math.floor(rate * 3.58))
      for (let c = 0; c < clip.numberOfChannels; c++) {
        const data = clip.getChannelData(c)
        for (let k = 0; k < mix.length; k++) mix[k] += data[k] / clip.numberOfChannels
      }
      const start = mix.findIndex((x) => Math.abs(x) > 0.023) - 72
      if (start < rate || start > 1.4 * rate) throw Error('Unexpected first shot')
      let peak = 0
      for (const x of mix) peak = Math.max(peak, Math.abs(x))
      const pcm = Int16Array.from(mix.subarray(start), (v, i) =>
        Math.round(((30000 * v) / peak) * Math.min(1, i / 45, (mix.length - start - i - 1) / 3900)),
      )
      const bytes = new Uint8Array(pcm.buffer)
      let str = ''
      for (let k = 0; k < bytes.length; k += 8192) str += String.fromCharCode(...bytes.subarray(k, k + 8192))
      return { start: start / rate, length: pcm.length / rate, encoded: btoa(str) }
    },
    (await readFile(audio)).toString('base64'),
  )
  console.log('first shot', result.start, result.length)
  await writeFile('assets/operator.pcm', Buffer.from(result.encoded, 'base64'))
} finally {
  await browser.close()
}
