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
// Keep the seven individually measured clips distinct, including both overkills.
export const cues = Array.from({ length: 7 }, (_, i) => {
  const cue = readCue(i + 1)
  if (!cue?.length) throw Error('Missing Gaia sound ' + (i + 1))
  return cue
})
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
