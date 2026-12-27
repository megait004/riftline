import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
const url = process.env.DUEL_URL || pathToFileURL(resolve('test-results/simulation.html')).href
try {
  const errors = []
  async function launch(touch = false) {
    const p = await browser.newPage({
      viewport: touch ? { width: 844, height: 390 } : { width: 1366, height: 768 },
      isMobile: touch,
      hasTouch: touch,
    })
    p.setDefaultTimeout(6200)
    p.on('pageerror', (e) => {
      console.log(e.message)
      errors.push(e.message)
    })
    await p.goto(url)
    if (touch) await p.tap('#start')
    else await p.click('#start')
    await p.waitForSelector('#hud')
    return p
  }
  const p = await launch()
  const press = (k) => p.keyboard.press(k)
  const opened = () => p.waitForSelector('#arsenal[open]')
  const locked = () => p.waitForFunction(() => document.pointerLockElement === document.getElementById('gl'))
  const gun = (name) => p.waitForFunction((name) => document.getElementById('gun').textContent === name, name)
  await locked()
  await p.mouse.click(683, 384)
  await p.waitForFunction(() => document.getElementById('mag').textContent === '24')
  await press('b')
  await opened()
  await p.waitForFunction(() => !document.pointerLockElement)
  assert.equal(await p.locator('.weaponCard[aria-pressed=true]').getAttribute('data-slot'), '0')
  assert.equal(await p.locator('[data-slot="0"] .weaponAmmo').textContent(), '24 / 50')
  assert.ok(
    await p.evaluate(() =>
      Array.from(document.querySelectorAll('.weaponCard img')).every((i) => i.naturalWidth > 0),
    ),
  )
  await p.screenshot({ path: 'test-results/arsenal.png' })
  const t = await p.textContent('#clock')
  await p.waitForFunction((t) => document.getElementById('clock').textContent !== t, t)
  await p.click('[data-slot="3"]')
  await gun('OPERATOR')
  await locked()
  assert.equal(await p.textContent('#mag'), '5')
  await press('b')
  await opened()
  await press('2')
  await gun('SHERIFF')
  await press('1')
  await gun('OPERATOR')
  await press('3')
  await gun('PRIME')
  await press('1')
  await gun('OPERATOR')
  await locked()
  await press('b')
  await opened()
  await press('b')
  await locked()
  await press('b')
  await opened()
  await press('Escape')
  await p.waitForSelector('#arsenal', { state: 'hidden' })
  assert.equal(await p.isVisible('#pause'), false)
  await press('b')
  await opened()
  await p.click('[data-slot="0"]')
  await gun('VANDAL')
  await locked()
  assert.equal(await p.textContent('#mag'), '24')
  await press('b')
  await opened()
  await press('p')
  await p.waitForSelector('#pause')
  assert.equal(await p.isVisible('#arsenal'), false)
  await p.close()
  const m = await launch(true)
  await m.tap('#openArsenal')
  await m.waitForSelector('#arsenal[open]')
  await m.screenshot({ path: 'test-results/arsenal-touch.png' })
  const looks = await m.evaluate(() => [...document.querySelectorAll('[data-paint]')].map((e) => e.value))
  assert.deepEqual(looks, ['2', '1', '2'])
  for (const [select, skin] of [
    ['#paintRifle', '1'],
    ['#paintOp', '0'],
    ['#paintSheriff', '1'],
  ]) {
    await m.selectOption(select, skin)
    assert.ok(await m.isVisible('#arsenal'))
  }
  await m.tap('[data-slot="2"]')
  await m.waitForFunction(() => document.getElementById('gun').textContent === 'PRIME')
  await m.setViewportSize({ width: 390, height: 844 })
  await m.tap('#openArsenal')
  await m.screenshot({ path: 'test-results/arsenal-portrait.png' })
  await m.tap('[data-slot="3"]')
  await m.waitForFunction(() => document.getElementById('gun').textContent === 'OPERATOR')
  await m.reload()
  await m.tap('#start')
  await m.waitForFunction(() => document.getElementById('gun').textContent === 'OPERATOR')
  await m.tap('#openArsenal')
  assert.deepEqual(
    await m.evaluate(() => [...document.querySelectorAll('[data-paint]')].map((e) => e.value)),
    ['1', '0', '1'],
  )
  assert.deepEqual(errors, [])
  console.log('PASS B menu, live timer, ammo, mouse lock, keyboard, pause and touch')
} finally {
  await browser.close()
}
