import { chromium } from 'playwright'
import sharp from 'sharp'
import fs from 'node:fs/promises'
// Render the agent card from the supplied character in the same lighting as the map.
const bundle = await Bun.build({
  entrypoints: ['src/imported.js'],
  format: 'iife',
  target: 'browser',
  plugins: [
    {
      name: 'preview',
      setup(b) {
        b.onLoad({ filter: /imported\.js$/ }, async ({ path }) => ({
          loader: 'js',
          contents: (await Bun.file(path).text()) + '\nwindow.studio={T,agent}',
        }))
      },
    },
  ],
})
if (!bundle.success) throw Error(bundle.logs.join('\n'))
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage()
  await page.addScriptTag({ content: await bundle.outputs[0].text() })
  const [head, full] = await page.evaluate(async () => {
    const { T, agent } = studio,
      r = new T.WebGLRenderer({ alpha: true, antialias: true })
    const scene = new T.Scene(),
      rig = new T.Group(),
      body = new T.Group(),
      legs = [new T.Group(), new T.Group()]
    scene.add(rig)
    rig.add(body, ...legs)
    const a = agent(rig, body, legs, new T.MeshBasicMaterial())
    a.select(2)
    a.outline.visible = false
    await new Promise((r) => setTimeout(r, 450))
    const wait = []
    rig.traverse((o) => {
      if (o.material?.map?.image) wait.push(o.material.map.image.decode())
    })
    await Promise.all(wait)
    const sun = new T.DirectionalLight(0xfff2df, 2.5),
      rim = new T.DirectionalLight(0xffcc72, 3)
    sun.position.set(-2, 3, 4)
    rim.position.set(2, 2, -3)
    scene.add(sun, rim, new T.HemisphereLight(0xfffbfd, 0xd7d9ff, 1.82))
    const pic = (w, h, zoom, focus, angle) => {
      r.setSize(w, h)
      const camera = new T.OrthographicCamera((-zoom * w) / h, (zoom * w) / h, zoom, -zoom, 0.01, 20)
      camera.position.set(0, focus, 4)
      rig.rotation.y = angle
      r.render(scene, camera)
      return r.domElement.toDataURL('image/png').split(',')[1]
    }
    return [pic(384, 384, 0.207, 1.635, -0.29), pic(560, 680, 1, 0.9, -0.37)]
  })
  await fs.mkdir('test-results', { recursive: true })
  await fs.writeFile('test-results/chamber-full.png', Buffer.from(full, 'base64'))
  const bg = Buffer.from(
    '<svg width="384" height="384" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gold" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#21192f"/><stop offset="1" stop-color="#b77835"/></linearGradient></defs><rect width="384" height="384" fill="url(#gold)"/><path fill="none" stroke="#ffcc83" stroke-width="6" opacity=".58" d="M-15 320L220 -30M7 330L240 -25M200 420L410 85M230 420L430 103"/></svg>',
  )
  await sharp(bg)
    .composite([{ input: Buffer.from(head, 'base64') }])
    .webp({ quality: 89 })
    .toFile('assets/chamber.webp')
} finally {
  await browser.close()
}
// Four original C/Q/E/X glyphs: sensor, sidearm, anchor, precision scope.
for (const [i, d] of [
  'M64 6L103 40 99 72 81 94H47L29 72 25 40Z M64 24L44 45V62L64 79 84 62V45Z M64 38L76 52 64 65 52 52Z M14 82L32 91V101H96V91L114 82V115H14Z',
  'M5 28H120L114 46 102 52H55L46 64H42L52 96 40 109H16L23 63 11 58Z M23 36V42H98L104 36Z M56 59H76L70 77H53L51 69H64L67 59Z M26 14H56L61 22H22Z',
  'M64 3L86 25 64 49 42 25Z M23 30L54 57V78L23 51Z M105 30L74 57V78L105 51Z M14 62L64 99 114 62V82L64 122 14 82Z',
  'M64 4L78 25H70V46H58V25H50Z M64 124L50 103H58V82H70V103H78Z M4 64L25 50V58H46V70H25V78Z M124 64L103 78V70H82V58H103V50Z M64 49L79 64 64 79 49 64Z M21 42V21H42L36 30H30V36Z M86 21H107V42L98 36V30H92Z M21 86L30 92V98H36L42 107H21Z M107 86V107H86L92 98H98V92Z',
].entries()) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><path fill="white" fill-rule="evenodd" d="' +
    d +
    '"/></svg>'
  await sharp(Buffer.from(svg))
    .webp({ lossless: true })
    .toFile('assets/ability-' + (i + 8) + '.webp')
}
