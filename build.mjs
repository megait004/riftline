import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'

import { shot as rifle, shotDemo } from './vandal-shot.mjs'
import { cues, preview, recorded } from './gaia-cues.mjs'

// Gói model của game là 12 MB JSON; bản một tệp nhúng thẳng, bản web tách sang
// dist/engine-data.js để mỗi tệp vẫn nằm dưới hạn mức 25 MiB của Cloudflare Workers.
const packs = {}
for (const file of await readdir('assets/engine'))
  if (file.endsWith('.json')) packs[file.slice(0, -5)] = await readFile('assets/engine/' + file, 'utf8')
const packsModule =
  'export const PACKS = {' +
  Object.entries(packs)
    .map(([name, text]) => JSON.stringify(name) + ':' + text)
    .join(',') +
  '}\n'
const stubModule = 'export const PACKS = globalThis.__RIFT_PACKS ?? {}\n'
await writeFile('src/engine-packs.generated.js', packsModule)

const testing = process.argv.includes('--test')
const options = {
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
}
const result = await Bun.build(options)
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
const headhunterShot = await (async () => {
  const wav = await readFile('assets/headhunter-shot.wav')
  if (
    wav.toString('ascii', 36, 40) !== 'data' ||
    wav.readUInt16LE(20) !== 1 ||
    wav.readUInt16LE(22) !== 1 ||
    wav.readUInt32LE(24) !== 48000 ||
    wav.readUInt16LE(34) !== 16
  )
    throw Error('Invalid Headhunter WAV')
  return wav.subarray(44).toString('base64')
})()
const op = await base64('assets/operator.pcm')
const inspect = await base64('assets/onetap-ora-vandal.mp3')
const abilities = await Promise.all(
  Array.from({ length: 12 }, (_, i) => base64('assets/ability-' + i + '.webp')),
)
const resultText = await result.outputs[0].text()
// Các chỗ trống trong bundle được thay bằng PCM/ảnh nhúng, phải làm cho cả bản một tệp
// và bản web tách rời.
const fill = (text) =>
  text
    .replace('__INSPECT_MP3__', () => inspect)
    .replace('__JETT_PCM__', () => jettSfx.join('|'))
    .replace('__OP_SHOT__', () => op)
    .replace('__SHERIFF_PCM__', () => sheriff.join('|'))
    .replace('__HH_SHOT__', () => headhunterShot)
    .replace('__VANDAL_SHOT__', () => Buffer.from(rifle.buffer).toString('base64'))
    .replace('__GAIA_FILES__', () => recorded.join(','))
    .replace('__GAIA_CUES__', () => cues.map((pcm) => Buffer.from(pcm.buffer).toString('base64')).join('|'))
    .replace(/ability-(\d+)\.webp/g, (_, id) => 'data:image/webp;base64,' + abilities[id])
const backdrop = await base64('assets/bay.png')
const street = await base64('assets/stone.png')
const css = ((await read('src/ui.css')) + '\n' + (await read('src/hud.css'))).replace(
  'harbor.png',
  () => 'data:image/png;base64,' + cover,
)
function scriptTag(code) {
  return '<script>' + code.replace(/<\/script/gi, '<\\/script') + '</script>'
}
const portraits = await Promise.all(['jett', 'neon', 'chamber'].map((id) => base64('assets/' + id + '.webp')))
const weapons = await Promise.all([0, 1, 2, 3].map((i) => base64('assets/weapon-' + i + '.webp')))
const shell = await read('src/shell.html')
const assemble = async (code, before = '') =>
  shell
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
      before +
      '<img hidden alt="" id="panorama" src="data:image/png;base64,' +
      backdrop +
      '"><img hidden alt="" id="paving" src="data:image/png;base64,' +
      street +
      '">' +
      scriptTag(fill(code)),
  )
  .replace('<!--license-->', () => '<!--\n' + licenses.join('\n').replaceAll('-->', '-- >') + '\n-->')
let html = await assemble(resultText)
// Icon files live beside the Worker, not in the file:// test harness.
if (testing) {
  html = html
    .replace(/<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*>/g, '')
    .replace('</head>', '<link rel="icon" href="data:,"></head>')
}
const filename = testing ? 'test-results/simulation.html' : 'Riftline.html'
if (testing) await mkdir('test-results', { recursive: true })
else {
  await writeFile('Gaia-7K.wav', preview())
  await writeFile('Gaia.wav', shotDemo())
  await mkdir('dist', { recursive: true })
  // Bản web giữ gói model ở tệp riêng: index.html và engine-data.js đều dưới 25 MiB.
  await writeFile('src/engine-packs.generated.js', stubModule)
  const split = await Bun.build(options)
  await writeFile('src/engine-packs.generated.js', packsModule)
  const splitText = await split.outputs[0].text()
  await writeFile(
    'dist/engine-data.js',
    'window.__RIFT_PACKS={' +
      Object.entries(packs)
        .map(([name, text]) => JSON.stringify(name) + ':' + text)
        .join(',') +
      '}\n',
  )
  await writeFile(
    'dist/index.html',
    await assemble(splitText, '<script src="/engine-data.js"></script>'),
  )
  const site = 'https://riftline-duel-7f42.giapfc123.workers.dev'
  await writeFile(
    'dist/robots.txt',
    'User-agent: *\nAllow: /\n\nSitemap: ' + site + '/sitemap.xml\n',
  )
  await writeFile(
    'dist/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      '  <url>\n' +
      '    <loc>' + site + '/</loc>\n' +
      '    <lastmod>' + new Date().toISOString().slice(0, 10) + '</lastmod>\n' +
      '    <changefreq>weekly</changefreq>\n' +
      '    <priority>1.0</priority>\n' +
      '  </url>\n' +
      '</urlset>\n',
  )
  await writeFile(
    'dist/manifest.webmanifest',
    JSON.stringify(
      {
        name: 'RIFTLINE — FPS 3D trên trình duyệt',
        short_name: 'RIFTLINE',
        description: 'Game bắn súng FPS 3D chơi trực tiếp trên trình duyệt: Cảng Mây, 128 tick, Jett và Neon.',
        lang: 'vi-VN',
        start_url: '/',
        scope: '/',
        display: 'fullscreen',
        orientation: 'landscape',
        background_color: '#07131d',
        theme_color: '#0b1a24',
        categories: ['games', 'entertainment'],
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      null,
      2,
    ),
  )
  await writeFile(
    'dist/favicon.svg',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 57 48"><rect width="57" height="48" rx="10" fill="#07131d"/><path fill="#f2f6ff" d="M11 42L25 8H40L35 17H29L18 42Z"/><path fill="#ff503e" d="M26 30L43 14L38 24H51L26 44L33 31Z"/><path fill="#ff503e" d="M45 8H57L51 19H41Z"/></svg>',
  )
  // Workers Assets strips .html from URLs; rewrite the verification path back to the file.
  await writeFile(
    'dist/_redirects',
    '/google26dbd4399da2b511.html /google26dbd4399da2b511 200\n',
  )
  await writeFile(
    'dist/google26dbd4399da2b511.html',
    'google-site-verification: google26dbd4399da2b511.html',
  )
  for (const asset of ['og.jpg', 'icon-512.png', 'icon-192.png', 'apple-touch-icon.png'])
    await copyFile('assets/seo/' + asset, 'dist/' + asset)
  await writeFile(
    'dist/_headers',
    '/*\n  Referrer-Policy: no-referrer\n  X-Content-Type-Options: nosniff\n  Permissions-Policy: camera=(), microphone=(self)\n  X-Frame-Options: DENY\n  Cache-Control: no-cache\n' +
      '\n/og.jpg\n  Cache-Control: public, max-age=86400\n' +
      '\n/*.png\n  Cache-Control: public, max-age=604800\n' +
      '\n/*.svg\n  Cache-Control: public, max-age=604800\n' +
      '\n/sitemap.xml\n  Cache-Control: public, max-age=3600\n' +
      '\n/robots.txt\n  Cache-Control: public, max-age=3600\n' +
      '\n/manifest.webmanifest\n  Cache-Control: public, max-age=3600\n',
  )
}
await writeFile(filename, html)
console.log(filename + ' ready (' + (html.length / 1e6).toFixed(2) + ' MB)')
