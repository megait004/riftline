import { readFileSync } from 'node:fs'
const rate = 48000
// Render once during the build. The only input is the project's own dry impact.
function render() {
  const raw = readFileSync('assets/fire.wav')
  const dry = new Int16Array(raw.buffer, raw.byteOffset + 44, (raw.length - 44) / 2)
  const frames = Math.round(0.76 * rate)
  const src = new Float32Array(frames)
  let seed = 183361,
    lo = 0,
    body = 0,
    high = 0,
    prev = 0
  const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2147483648 - 1
  const pi2 = 2 * Math.PI
  for (let i = 0; i < frames; i++) {
    const t = i / rate,
      r = noise()
    high += 0.62 * (r - high)
    body += 0.103 * (high - body)
    lo += 0.028 * (body - lo)
    // Short shock, body resonance and a softer clack as the bolt returns.
    const transient = (r * 0.63 + high * 0.57) * Math.exp(-t * 245)
    const dryShot = (dry[i + 174] || 0) / 32768
    const report = 1.24 * dryShot + 0.47 * (dryShot - prev)
    prev = dryShot
    const pressure = 0.64 * Math.sin(pi2 * (78 * t + 0.99 * (1 - Math.exp(-148 * t)))) * Math.exp(-t * 26)
    const air = (3.1 * lo + 1.41 * body + 0.29 * high) * Math.exp(-t * 29)
    const clack = Math.max(0, t - 0.061)
    const bolt =
      (r * 0.31 + Math.sin(pi2 * 1660 * clack) * 0.16) * Math.min(1, clack * 2100) * Math.exp(-clack * 201)
    src[i] = Math.tanh((transient + report + pressure + air + bolt) * 1.44) * Math.min(1, i / 9)
  }
  // Staggered early reflections and a low-passed outdoor tail. Each shot
  // has its own decay, independent of the cadence of the next round.
  const taps = [0.021, 0.038, 0.057, 0.079, 0.093].map((d) => new Float32Array(Math.round(d * rate)))
  const states = new Float32Array(taps.length)
  const pcm = new Int16Array(frames)
  for (let i = 0; i < frames; i++) {
    let room = 0
    for (let j = 0; j < taps.length; j++) {
      const line = taps[j],
        k = i % line.length
      states[j] += (line[k] - states[j]) * (0.19 - 0.025 * j)
      line[k] = src[i] + states[j] * (0.51 + 0.045 * j)
      room += states[j] * (0.188 - 0.01 * j)
    }
    const v = Math.tanh(1.14 * (src[i] + room))
    pcm[i] = Math.round(30700 * v * Math.min(1, (frames - i) / 3400))
  }
  return pcm
}
export const shot = render()

// Audition the very same PCM embedded in the game, solo and at the rifle's fire rate.
export function shotDemo() {
  const data = new Float32Array(rate * 3)
  for (const t of [0.035, 0.94, ...Array.from({ length: 6 }, (_, i) => 1.67 + 0.104 * i)]) {
    const start = Math.round(t * rate)
    for (let i = 0; i < shot.length; i++) data[start + i] += shot[i]
  }
  const samples = Int16Array.from(data, (x) => Math.round(Math.max(-32767, Math.min(32767, x * 0.77))))
  const header = Buffer.from(readFileSync('assets/fire.wav').subarray(0, 44))
  header.writeUInt32LE(samples.byteLength + 36, 4)
  header.writeUInt32LE(samples.byteLength, 40)
  return Buffer.concat([header, Buffer.from(samples.buffer)])
}
