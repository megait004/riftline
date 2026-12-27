// Run with Bun when a weapon model changes. Bake thumbnails once, outside the match.
import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'
const bundle = await Bun.build({
  entrypoints: ['src/weapons.js'],
  target: 'browser',
  format: 'iife',
  plugins: [
    {
      name: 'previews',
      setup(build) {
        build.onLoad({ filter: /weapons\.js$/ }, async ({ path }) => ({
          loader: 'js',
          contents:
            (await Bun.file(path).text()) +
            `
        import {prime} from './imported.js'
        window.assets={T,weapon,prime}
      `,
        }))
      },
    },
  ],
})
if (!bundle.success) throw Error(bundle.logs.join('\\n'))
const browser = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage()
  await page.addScriptTag({ content: await bundle.outputs[0].text() })
  const pictures = await page.evaluate(
    async ([onlySheriff, onlyCarbon, finishes]) => {
      const { T, weapon, prime } = window.assets
      const r = new T.WebGLRenderer({ alpha: true, antialias: true })
      r.setSize(840, 300)
      const scene = new T.Scene(),
        camera = new T.OrthographicCamera(-1.4, 1.4, 0.5, -0.5, 0.01, 40)
      camera.position.z = 10
      const key = new T.DirectionalLight(0xfff8ed, 2.3),
        rim = new T.DirectionalLight(0x82daff, 2.4)
      key.position.set(2, 4, 4)
      rim.position.set(-1, 2, -1.2)
      scene.add(key, rim, new T.HemisphereLight(0xf4faff, 0xd3e5ff, 1.78))
      const images = []
      for (let id = 0; id < 4; id++) {
        if ((onlySheriff && id !== 1) || (onlyCarbon && id !== 0)) continue
        if (finishes && id === 2) continue
        let model
        if (id === 2) {
          model = new T.Group()
          prime(model)
          scene.add(model)
          model.rotation.set(0.15, 0.27, -1.95, 'ZXY')
        } else {
          const { root, flash, clip, classic, cases, loader, streak, wood, dark, select } = weapon(scene, id)
          if (id === 0) {
            select(finishes ? 2 : onlyCarbon ? 0 : 1)
            for (const part of finishes || onlyCarbon ? wood : dark) part.removeFromParent()
          }
          if (id === 1) {
            select(finishes ? 2 : 0)
            classic.body.removeFromParent()
            cases.removeFromParent()
            loader.removeFromParent()
            streak.removeFromParent()
          }
          if (id === 3) select(finishes ? 1 : 0)
          flash.removeFromParent()
          if (id !== 1) clip.rotation.x = [0.128, 0, 0, 0][id]
          if (id !== 1) clip.position.set(0, [-0.151, 0, 0, -0.121][id], [-0.084, 0, 0, -0.115][id])
          model = root
          model.rotation.set(0.17, id === 1 ? 1.25 : 1.41, id === 1 ? -0.24 : -0.135, 'ZXY')
        }
        const ready = []
        model.traverse((o) => {
          if (o.material?.map?.image?.decode) ready.push(o.material.map.image.decode())
        })
        await Promise.all(ready)
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
        const bounds = new T.Box3().setFromObject(model, true)
        const size = bounds.getSize(new T.Vector3())
        model.position.sub(bounds.getCenter(new T.Vector3()))
        camera.zoom = 0.94 / Math.max(size.y, size.x / 2.8)
        camera.updateProjectionMatrix()
        r.render(scene, camera)
        images.push([
          finishes
            ? ['ember', 'solstice', null, 'aurora'][id]
            : onlyCarbon
              ? 'carbon'
              : id === 1
                ? 'west'
                : id,
          r.domElement.toDataURL('image/webp', 0.93).split(',')[1],
        ])
        model.removeFromParent()
      }
      return images
    },
    [
      process.argv.includes('--sheriff'),
      process.argv.includes('--carbon'),
      process.argv.includes('--finishes'),
    ],
  )
  for (const [id, picture] of pictures)
    await writeFile('assets/weapon-' + id + '.webp', Buffer.from(picture, 'base64'))
} finally {
  await browser.close()
}
