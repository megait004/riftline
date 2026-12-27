import { readFileSync } from 'node:fs'
const rate = 48000
const bytes = readFileSync('assets/gaia-shot.pcm')
export const shot = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2)

// Audition the very same PCM embedded in the game, solo and at the rifle's fire rate.
export function shotDemo() {
  const data = new Float32Array(rate * 3)
  for (const t of [0.035, 0.94, ...Array.from({ length: 6 }, (_, i) => 1.67 + i / 9.75)]) {
    const start = Math.round(t * rate)
    for (let i = 0; i < shot.length; i++) data[start + i] += shot[i]
  }
  const samples = Int16Array.from(data, (x) => Math.round(Math.max(-32767, Math.min(32767, x * 0.77))))
  const header = Buffer.from(readFileSync('assets/fire.wav').subarray(0, 44))
  header.writeUInt32LE(samples.byteLength + 36, 4)
  header.writeUInt32LE(samples.byteLength, 40)
  return Buffer.concat([header, Buffer.from(samples.buffer)])
}
