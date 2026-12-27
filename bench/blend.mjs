import { existsSync } from 'node:fs'
const N = 1 << 20
const ROUNDS = 40
if (!existsSync('bench/blend.wasm')) {
  const r = Bun.spawnSync(['bunx', '-p', 'assemblyscript', 'asc', 'bench/blend.ts', '-O3', '--noAssert', '--runtime', 'stub', '-o', 'bench/blend.wasm'])
  if (r.exitCode) throw new Error(r.stderr.toString())
}
const a = new Float32Array(N), b = new Float32Array(N), jsOut = new Float32Array(N)
for (let i = 0; i < N; i++) { a[i] = Math.random(); b[i] = Math.random() }
const blendJs = (a, b, out) => { for (let i = 0; i < out.length; i++) out[i] = a[i] * b[i] + a[i] * 0.5 - b[i] * 0.25 }
let t = performance.now()
for (let i = 0; i < ROUNDS; i++) blendJs(a, b, jsOut)
const jsMs = (performance.now() - t) / ROUNDS
const { instance } = await WebAssembly.instantiate(await Bun.file('bench/blend.wasm').arrayBuffer(), {})
const mem = instance.exports.memory
const need = N * 4 * 3
if (mem.buffer.byteLength < need) mem.grow(Math.ceil((need - mem.buffer.byteLength) / 65536))
const aPtr = 0, bPtr = N * 4, outPtr = N * 8
new Float32Array(mem.buffer, aPtr, N).set(a)
new Float32Array(mem.buffer, bPtr, N).set(b)
instance.exports.blend(aPtr, bPtr, outPtr, N)
t = performance.now()
for (let i = 0; i < ROUNDS; i++) instance.exports.blend(aPtr, bPtr, outPtr, N)
const wasmMs = (performance.now() - t) / ROUNDS
const wasmOut = new Float32Array(mem.buffer, outPtr, N)
let diff = 0
for (let i = 0; i < N; i++) diff = Math.max(diff, Math.abs(jsOut[i] - wasmOut[i]))
console.log(`${N} elements, ${ROUNDS} rounds`)
console.log(`js   ${jsMs.toFixed(2)} ms/round  ${(N / jsMs / 1e3).toFixed(1)} M elem/s`)
console.log(`wasm ${wasmMs.toFixed(2)} ms/round  ${(N / wasmMs / 1e3).toFixed(1)} M elem/s  (${(jsMs / wasmMs).toFixed(2)}x)`)
console.log('max abs diff', diff.toExponential(2))

