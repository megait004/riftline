import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
  p.setDefaultTimeout(8000)
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.addInitScript(() => {
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(process.env.DUEL_URL || pathToFileURL(resolve('test-results/simulation.html')).href)
  const press = (k) => p.keyboard.press(k)
  const image = (name) => p.screenshot({ path: 'test-results/' + name + '.png' })
  const bind = async (a, key) => {
    await p.click('[data-bind="' + a + '"]')
    await press(key)
  }
  await p.click('[data-open=settings]:visible')
  await p.click('#settings [data-open=keybinds]')
  await bind('KeyW', 's')
  assert.equal(await p.textContent('[data-bind=KeyS]'), 'W')
  await bind('KeyW', 'w')
  await bind('KeyB', 'g')
  await bind('Digit1', 'q')
  await bind('KeyE', 'Alt')
  assert.equal(await p.textContent('[data-bind=KeyE]'), 'Alt trái')
  await bind('KeyY', 'Escape')
  assert.equal(await p.textContent('[data-bind=KeyY]'), 'Y')
  await image('keybinds')
  await p.reload()
  await p.click('[data-open=settings]:visible')
  await p.click('#settings [data-open=viewmodel]')
  await p.selectOption('#vmStyle', '1')
  await p.locator('#vmTempo').press('ArrowRight')
  await p.click('#vmMotion')
  await image('bob-config')
  await p.click('#vmDone')
  await p.click('#close')
  await p.click('#start')
  await press('b')
  assert.equal(await p.isVisible('#arsenal'), false)
  await press('g')
  await p.click('[data-slot="3"]')
  await press('2')
  await p.waitForFunction(() => document.getElementById('gun').textContent === 'LYNX-12')
  await press('q')
  await p.waitForFunction(() => document.getElementById('gun').textContent === 'OPERATOR')
  await press('Tab')
  await p.keyboard.down('Tab')
  await image('dm-live')
  await p.keyboard.up('Tab')
  await press('p')
  await p.click('#pause [data-open=keybinds]')
  await p.click('#resetKeys')
  assert.equal(await p.textContent('[data-bind=Digit1]'), '1')
  await p.click('#keysDone')
  await p.click('#resume')
  await press('b')
  await p.click('[data-slot="0"]')
  await p.waitForTimeout(520)
  if (!process.env.DUEL_URL) {
    const results = await p.evaluate(() => {
      const g = inspectMatch().game
      const output = []
      output.push([g.options.vmStyle, g.options.vmTempo])
      g.start()
      g.stride = 1
      const camera = g.camera.matrixWorld.clone()
      for (const [style, bob, aim] of [
        [0, 100, 0],
        [1, 100, 0],
        [0, 0, 0],
        [0, 175, 1],
      ]) {
        g.options.vmStyle = style
        g.options.vmBob = bob
        g.aim = aim
        const points = []
        for (let i = 0; i < 180; i++) {
          g.walkTime = (i * Math.PI) / 90
          g.pose()
          const m = g.models[0].flash.getWorldPosition(g.p.clone()).project(g.hands)
          points.push(m.y * 360)
        }
        points.sort((a, b) => a - b)
        output.push(+(points[170] - points[9]).toFixed(2))
      }
      output.push(camera.equals(g.camera.matrixWorld))
      return output
    })
    console.log('settings and vertical excursion at 720p', results)
    assert.deepEqual(results[0], [1, 105])
    assert.ok(results[1] > 29 && results[1] < 40 && results[2] > 8 && results[2] < 14)
    assert.deepEqual(results.slice(3), [0, 0, true])
  }
  assert.deepEqual(errors, [])
  console.log('PASS keyboard swap, cancel, persistence, HUD, primary, bob, ADS')
} finally {
  await b.close()
}
