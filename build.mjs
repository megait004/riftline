import { mkdir, readFile, writeFile } from 'node:fs/promises'

import { shot as rifle, shotDemo } from './vandal-shot.mjs'
import { cues, preview, recorded } from './gaia-cues.mjs'

const testing = process.argv.includes('--test')
const result = await Bun.build({
  entrypoints: ['src/main.js'],
  target: 'browser',
  define: { __RIFT_TEST__: String(testing) },
  format: 'iife',
  minify: true,
  throw: true,
  plugins: testing
    ? [
        {
          name: 'test-controls',
          setup(build) {
            build.onLoad({ filter: /main\.js$/ }, async ({ path }) => ({
              contents:
                (await readFile(path, 'utf8')) +
                "\nimport {installFixture} from '../tests/fixture.js';installFixture(Match,Room);window.inspectMatch=()=>({game,phase,stats});",
              loader: 'js',
            }))
          },
        },
      ]
    : [],
})
const read = (file) => readFile(file, 'utf8')
const base64 = async (file) => (await readFile(file)).toString('base64')
const packages = ['@fontsource/barlow-condensed', '@fontsource/be-vietnam-pro', 'three']
let fonts = ''
for (const [face, id, weights] of [
  ['Display', 0, [700]],
  ['UI', 1, [600]],
]) {
  const dir = 'node_modules/' + packages[id]
  for (let w of weights)
    for (const subset of ['latin', 'vietnamese']) {
      const content = (await read(dir + '/' + w + '.css'))
        .split('/* ' + dir.split('/').pop() + '-' + subset + '-' + w + '-normal */')[1]
        .split('}')[0]
      const name = content.match(/files\/([^)]*\.woff2)/)[1]
      fonts +=
        '@font-face{font-family:' +
        face +
        ';font-weight:' +
        w +
        ';font-display:swap;src:url(data:font/woff2;base64,' +
        (await base64(dir + '/files/' + name)) +
        ') format("woff2");' +
        (content.match(/unicode-range:[^;]+;/)?.[0] || '') +
        '}\n'
    }
}
const licenses = await Promise.all(
  packages.map(async (p) => p + '\n' + (await read('node_modules/' + p + '/LICENSE'))),
)
const cover = await base64('assets/harbor.png')
const sheriff = await Promise.all(
  ['shot', 'draw', 'reload', 'inspect'].map(async (s, i) => {
    const wav = await readFile('Sheriff-' + s + '.wav')
    if (
      wav.toString('ascii', 36, 40) !== 'data' ||
      wav.readUInt16LE(20) !== 1 ||
      wav.readUInt16LE(22) !== 1 ||
      wav.readUInt16LE(34) !== 16 ||
      wav.readUInt32LE(24) !== [48000, 24000, 32000, 32000][i]
    )
      throw Error('Invalid Sheriff WAV ' + s)
    return wav.subarray(44).toString('base64')
  }),
)
const jettSfx = await Promise.all(
  ['cloud', 'lift', 'dash', 'blades', 'knife', 'volley'].map(async (name) => {
    const wav = await readFile('assets/jett-' + name + '.wav')
    if (
      wav.readUInt32LE(24) !== 24000 ||
      wav.readUInt16LE(22) !== 1 ||
      wav.readUInt16LE(34) !== 16 ||
      wav.toString('ascii', 36, 40) !== 'data'
    )
      throw Error('Invalid Jett clip ' + name)
    return wav.subarray(44).toString('base64')
  }),
)
const op = await base64('assets/operator.pcm')
const inspect = await base64('assets/onetap-ora-vandal.mp3')
const abilities = await Promise.all(
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => base64('assets/ability-' + i + '.webp')),
)
const resultText = (await result.outputs[0].text())
  .replace('__INSPECT_MP3__', () => inspect)
  .replace('__JETT_PCM__', () => jettSfx.join('|'))
  .replace('__OP_SHOT__', () => op)
  .replace('__SHERIFF_PCM__', () => sheriff.join('|'))
  .replace('__VANDAL_SHOT__', () => Buffer.from(rifle.buffer).toString('base64'))
  .replace('__GAIA_FILES__', () => recorded.join(','))
  .replace('__GAIA_CUES__', () => cues.map((pcm) => Buffer.from(pcm.buffer).toString('base64')).join('|'))
  .replace(/ability-(\d)\.webp/g, (_, id) => 'data:image/webp;base64,' + abilities[id])
const backdrop = await base64('assets/bay.png')
const street = await base64('assets/stone.png')
const css = ((await read('src/ui.css')) + '\n' + (await read('src/hud.css'))).replace(
  'harbor.png',
  () => 'data:image/png;base64,' + cover,
)
function scriptTag(code) {
  return '<script>' + code.replace(/<\/script/gi, '<\\/script') + '</script>'
}
const portraits = await Promise.all(['jett', 'neon'].map((id) => base64('assets/' + id + '.webp')))
const weapons = await Promise.all([0, 1, 2, 3].map((i) => base64('assets/weapon-' + i + '.webp')))
const html = (await read('src/shell.html'))
  .replace('weapon-ember.webp', 'data:image/webp;base64,' + (await base64('assets/weapon-ember.webp')))
  .replace('weapon-solstice.webp', 'data:image/webp;base64,' + (await base64('assets/weapon-solstice.webp')))
  .replace('weapon-aurora.webp', 'data:image/webp;base64,' + (await base64('assets/weapon-aurora.webp')))
  .replace('weapon-carbon.webp', 'data:image/webp;base64,' + (await base64('assets/weapon-carbon.webp')))
  .replace('weapon-west.webp', 'data:image/webp;base64,' + (await base64('assets/weapon-west.webp')))
  .replace(/weapon-(\d)\.webp/g, (_, id) => 'data:image/webp;base64,' + weapons[id])
  .replace(/portrait-(\d)/g, (_, id) => 'data:image/webp;base64,' + portraits[id])
  .replace('<!--style-->', () => '<style>' + fonts + css + '</style>')
  .replace(
    '<!--js-->',
    () =>
      '<img hidden id="panorama" src="data:image/png;base64,' +
      backdrop +
      '"><img hidden id="paving" src="data:image/png;base64,' +
      street +
      '">' +
      scriptTag(resultText),
  )
  .replace('<!--license-->', () => '<!--\n' + licenses.join('\n').replaceAll('-->', '-- >') + '\n-->')
const filename = testing ? 'test-results/simulation.html' : 'Riftline.html'
if (testing) await mkdir('test-results', { recursive: true })
else {
  await writeFile('Gaia-7K.wav', preview())
  await writeFile('Gaia.wav', shotDemo())
  await mkdir('dist', { recursive: true })
  await writeFile('dist/index.html', html)
  await writeFile(
    'dist/_headers',
    '/*\n  Referrer-Policy: no-referrer\n  X-Content-Type-Options: nosniff\n  Permissions-Policy: camera=(), microphone=(self)\n  X-Frame-Options: DENY\n  Cache-Control: no-cache\n',
  )
}
await writeFile(filename, html)
console.log(filename + ' ready (' + (html.length / 1e6).toFixed(2) + ' MB)')
