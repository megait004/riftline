// Convert supplied SFX once, before building. Keeps first-kill playback synchronous.
import { chromium } from 'playwright'
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
const dir = process.argv[2]
if (!dir) throw Error('Provide the folder containing the supplied Gaia MP3 effects')
const names = await readdir(dir)
const browser = await chromium.launch({ headless: true, channel: 'chrome' })
try {
  const p = await browser.newPage()
  for (let i = 1; i <= 7; i++) {
    const name = names.find((n) => new RegExp('^gaias-vengeance-vandal-' + i + 'kills?[.]mp3$', 'i').test(n))
    if (!name) continue
    const raw = await readFile(resolve(dir, name))
    const result = await p.evaluate(async (input) => {
      const ac = new OfflineAudioContext(1, 24000, 24000)
      const clip = await ac.decodeAudioData(Uint8Array.from(atob(input), (c) => c.charCodeAt(0)).buffer)
      const mix = new Float32Array(clip.length)
      for (let c = 0; c < clip.numberOfChannels; c++) {
        const data = clip.getChannelData(c)
        for (let j = 0; j < mix.length; j++) mix[j] += data[j] / clip.numberOfChannels
      }
      let peak = 0
      for (const v of mix) peak = Math.max(peak, Math.abs(v))
      const first = mix.findIndex((v) => Math.abs(v) > 0.012 * peak)
      const start = Math.max(0, first - 120)
      const data = mix.subarray(start)
      const pcm = Int16Array.from(data, (v) => Math.round((v * 0.9 * 32767) / peak))
      const energy = Array.from({ length: Math.ceil(mix.length / 2400) }, (_, i) =>
        Math.round(
          10 *
            Math.log10(1e-12 + mix.subarray(i * 2400, (i + 1) * 2400).reduce((n, v) => n + v * v, 0) / 2400),
        ),
      )
      let str = ''
      const bytes = new Uint8Array(pcm.buffer)
      for (let i = 0; i < bytes.length; i += 8192) str += String.fromCharCode(...bytes.subarray(i, i + 8192))
      return { secs: clip.duration, start, peak, energy, encoded: btoa(str) }
    }, raw.toString('base64'))
    const { encoded, ...summary } = result
    console.log(name, summary)
    if (summary.peak < 0.001 || summary.secs > 8) throw Error('Expected a single audible kill effect')
    await writeFile('assets/gaia-' + i + '.pcm', Buffer.from(encoded, 'base64'))
  }
} finally {
  await browser.close()
}
