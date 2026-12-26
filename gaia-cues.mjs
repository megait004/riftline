import { readFileSync, existsSync } from 'node:fs'
const rate = 24000
export const recorded = []
function readCue(i) {
  const path = 'assets/gaia-' + i + '.pcm'
  if (!existsSync(path)) return null
  recorded.push(i)
  const bytes = readFileSync(path)
  return new Int16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2)
}
// Keep each supplied cue at its own rate. For empty slots make variations
// of the player's first effect, with different playback speeds and space.
const first = readCue(1)
if (!first) throw Error('Import the first Gaia effect before building.')
function variation(speed, reflections) {
  const out = new Int16Array(
    Math.ceil(first.length / speed) + Math.ceil(rate * (reflections.at(-1)?.[0] || 0)),
  )
  const taps = [[0, 1], ...reflections].map(([t, gain]) => [Math.round(t * rate), gain])
  for (let i = 0; i < out.length; i++) {
    let signal = 0
    for (const [offset, gain] of taps) {
      const x = (i - offset) * speed
      if (x < 0 || x >= first.length) continue
      const n = Math.floor(x)
      signal += gain * (first[n] + ((first[n + 1] || 0) - first[n]) * (x - n))
    }
    out[i] = Math.max(-31600, Math.min(31600, Math.round(signal)))
  }
  return out
}
export const cues = [
  first,
  readCue(2) ?? variation(1.073, [[0.072, 0.115]]),
  readCue(3) ??
    variation(1.157, [
      [0.048, 0.14],
      [0.123, 0.09],
    ]),
  readCue(4) ??
    variation(1.262, [
      [0.095, 0.18],
      [0.178, 0.1],
    ]),
  readCue(5) ??
    variation(1.375, [
      [0.071, 0.21],
      [0.16, 0.135],
      [0.27, 0.07],
    ]),
  readCue(6) ??
    variation(1.49, [
      [0.094, 0.23],
      [0.185, 0.145],
      [0.33, 0.09],
    ]),
  readCue(7) ??
    variation(1.61, [
      [0.085, 0.23],
      [0.174, 0.17],
      [0.29, 0.11],
      [0.44, 0.07],
    ]),
]
export function preview() {
  const out = new Int16Array(cues.reduce((n, c) => n + c.length + rate * 0.19, 0))
  let pos = 0
  for (const cue of cues) {
    out.set(cue, pos)
    pos += cue.length + rate * 0.19
  }
  const header = Buffer.alloc(44)
  header.write('RIFF')
  header.writeUInt32LE(36 + out.byteLength, 4)
  header.write('WAVEfmt ', 8)
  header.writeUInt32LE(16, 16)
  header.writeUInt16LE(1, 20)
  header.writeUInt16LE(1, 22)
  header.writeUInt32LE(rate, 24)
  header.writeUInt32LE(2 * rate, 28)
  header.writeUInt16LE(2, 32)
  header.writeUInt16LE(16, 34)
  header.write('data', 36)
  header.writeUInt32LE(out.byteLength, 40)
  return Buffer.concat([header, Buffer.from(out.buffer)])
}
