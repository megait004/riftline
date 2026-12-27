// Compares the same ray/hitbox kernel in JS and in WASM so the port decision is
// a measurement, not a preference: bun bench/raycast.mjs
import { existsSync } from 'node:fs'

const BOXES = 32
const RAYS = 20000
const ROUNDS = 20

if (!existsSync('bench/kernel.wasm')) {
  const build = Bun.spawnSync([
    'bunx',
    '-p',
    'assemblyscript',
    'asc',
    'bench/kernel.ts',
    '-O3',
    '--runtime',
    'stub',
    '-o',
    'bench/kernel.wasm',
  ])
  if (build.exitCode) throw new Error(build.stderr.toString())
}

const boxData = new Float32Array(BOXES * 6)
const rayData = new Float32Array(RAYS * 6)
for (let b = 0; b < BOXES; b++)
  for (let k = 0; k < 3; k++) {
    const lo = Math.random() * 60 - 30
    boxData[b * 6 + k] = lo
    boxData[b * 6 + 3 + k] = lo + 0.6 + Math.random() * 1.8
  }
for (let r = 0; r < RAYS; r++) {
  rayData[r * 6] = Math.random() * 40 - 20
  rayData[r * 6 + 1] = 1.6
  rayData[r * 6 + 2] = Math.random() * 40 - 20
  const yaw = Math.random() * 6.283,
    pitch = (Math.random() - 0.5) * 0.6
  rayData[r * 6 + 3] = Math.cos(yaw) * Math.cos(pitch)
  rayData[r * 6 + 4] = Math.sin(pitch)
  rayData[r * 6 + 5] = Math.sin(yaw) * Math.cos(pitch)
}

function nearestJs(rays, out, boxes) {
  for (let r = 0; r < out.length; r++) {
    const o = r * 6
    const ox = rays[o],
      oy = rays[o + 1],
      oz = rays[o + 2],
      dx = rays[o + 3],
      dy = rays[o + 4],
      dz = rays[o + 5]
    let best = -1
    for (let b = 0; b < boxes.length; b += 6) {
      let tmin = -1e9,
        tmax = 1e9,
        skip = false
      for (let axis = 0; axis < 3; axis++) {
        const origin = axis === 0 ? ox : axis === 1 ? oy : oz
        const dir = axis === 0 ? dx : axis === 1 ? dy : dz
        const lo = boxes[b + axis],
          hi = boxes[b + 3 + axis]
        if (Math.abs(dir) < 1e-6) {
          if (origin < lo || origin > hi) {
            skip = true
            break
          }
        } else {
          const inv = 1 / dir
          let t1 = (lo - origin) * inv,
            t2 = (hi - origin) * inv
          if (t1 > t2) {
            const swap = t1
            t1 = t2
            t2 = swap
          }
          if (t1 > tmin) tmin = t1
          if (t2 < tmax) tmax = t2
        }
      }
      if (!skip && tmax >= tmin && tmax > 0 && (best < 0 || tmin < best)) best = tmin < 0 ? 0 : tmin
    }
    out[r] = best
  }
}

const jsOut = new Float32Array(RAYS)
let t = performance.now()
for (let i = 0; i < ROUNDS; i++) nearestJs(rayData, jsOut, boxData)
const jsMs = (performance.now() - t) / ROUNDS

const { instance } = await WebAssembly.instantiate(await Bun.file('bench/kernel.wasm').arrayBuffer(), {
  env: { abort: () => { throw new Error('abort') } },
})
const mem = instance.exports.memory
const bytes = RAYS * 6 * 4 + BOXES * 6 * 4 + RAYS * 4
if (mem.buffer.byteLength < bytes) mem.grow(Math.ceil((bytes - mem.buffer.byteLength) / 65536))
const base = 0
const rayPtr = base
const boxPtr = rayPtr + RAYS * 6 * 4
const outPtr = boxPtr + BOXES * 6 * 4
new Float32Array(mem.buffer, rayPtr, RAYS * 6).set(rayData)
new Float32Array(mem.buffer, boxPtr, BOXES * 6).set(boxData)
const wasmOut = new Float32Array(mem.buffer, outPtr, RAYS)

instance.exports.nearest(rayPtr, RAYS, boxPtr, BOXES, outPtr)
t = performance.now()
for (let i = 0; i < ROUNDS; i++) instance.exports.nearest(rayPtr, RAYS, boxPtr, BOXES, outPtr)
const wasmMs = (performance.now() - t) / ROUNDS

let worst = 0
for (let r = 0; r < RAYS; r++) worst = Math.max(worst, Math.abs(jsOut[r] - wasmOut[r]))
const perRay = (ms) => ((ms * 1e6) / RAYS).toFixed(1)
console.log(`${RAYS} rays x ${BOXES} boxes, ${ROUNDS} rounds`)
console.log(`js   ${jsMs.toFixed(2)} ms/round  ${perRay(jsMs)} ns/ray`)
console.log(`wasm ${wasmMs.toFixed(2)} ms/round  ${perRay(wasmMs)} ns/ray  (${(jsMs / wasmMs).toFixed(2)}x)`)
console.log(`max abs diff ${worst.toExponential(2)}`)
console.log(`one shot = 1 ray = js ${(jsMs * 1000 / RAYS).toFixed(3)} us, wasm ${(wasmMs * 1000 / RAYS).toFixed(3)} us`)
