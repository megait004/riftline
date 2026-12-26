import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const dir = resolve('test-results')
await mkdir(dir, { recursive: true })
const browser = await chromium.launch({
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  const errors = []
  const requests = []
  page.on('pageerror', (e) => {
    errors.push(String(e))
    console.log(e)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text())
      console.log(m.text())
    }
  })
  page.on('request', (r) => {
    if (/^https?:/.test(r.url())) requests.push(r.url())
  })
  const image = (name) => page.screenshot({ path: resolve(dir, name + '.png') })
  const url = pathToFileURL(resolve('test-results/simulation.html')).href
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  assert.ok(
    await page.evaluate(
      () => getComputedStyle(document.querySelector('.back')).backgroundImage.length > 10000,
    ),
  )
  await image('menu')
  await page.click('[data-open="help"]')
  await page.keyboard.press('Escape')
  await page.click('[data-open="settings"]')
  await page.selectOption('#quality', '2')
  await page.click('#close')
  await page.click('[data-open="mapInfo"]')
  await image('map')
  await page.click('#close')
  await page.fill('#nickname', 'Rift')
  await page.click('#audio')
  await page.click('#audio')
  await page.click('#start')
  await page.waitForSelector('#hud', { timeout: 4500 })
  await page.waitForTimeout(400)
  console.log('test client launch, pointer lock:', await page.evaluate(() => document.pointerLockElement?.id))
  const label = (id) => page.locator('#' + id).textContent()
  await image('spawn')
  await page.mouse.down()
  await page.waitForTimeout(375)
  await page.mouse.up()
  assert.ok(+(await label('mag')) < 25)
  await page.keyboard.press('r')
  await page.waitForFunction(() => document.querySelector('#mag').textContent === '25', {}, { timeout: 9000 })
  assert.ok(+(await label('reserve')) < 50)
  await page.mouse.down({ button: 'right' })
  await page.waitForTimeout(425)
  await image('scope')
  await page.mouse.up({ button: 'right' })
  await page.keyboard.down('w')
  await page.keyboard.press('e')
  await page.waitForFunction(() => inspectMatch().game.power.window > 0, {}, { timeout: 3000 })
  await image('prime')
  await page.keyboard.press('e')
  await page.waitForFunction(() => inspectMatch().game.dash > 0, {}, { timeout: 3000 })
  await page.keyboard.up('w')
  await image('dash')
  await page.keyboard.press('2')
  await page.waitForTimeout(1120)
  assert.equal(await label('mag'), '6')
  await image('pistol')
  await page.keyboard.press('p')
  await page.waitForSelector('#pause', { timeout: 2000 })
  const t = await page.evaluate(() => inspectMatch().game.time)
  await page.waitForTimeout(1150)
  assert.ok(await page.evaluate((t) => inspectMatch().game.time < t, t))
  await page.click('#resume')
  await page.keyboard.press('v')
  await page.waitForTimeout(750)
  assert.equal(await label('mag'), '25')
  await page.keyboard.press('p')
  await page.click('#exit')
  await page.reload()
  assert.equal(await page.inputValue('#nickname'), 'Rift')
  await page.click('[data-open="settings"]')
  await page.selectOption('#reduced', '1')
  await page.click('#close')
  assert.equal(await page.locator('#drill').count(), 0)
  await page.click('#start')
  await page.keyboard.press('f')
  await page.waitForFunction(() => document.getElementById('nades').textContent === '1')
  await page.waitForFunction(
    () => +document.getElementById('dazzle').style.opacity > 0,
    {},
    { timeout: 12000 },
  )
  await page.keyboard.press('p')
  await page.click('#exit')
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [1024, 768],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height })
    await image('menu-' + width)
    const button = await page.locator('#start').boundingBox()
    assert.ok(button.y > 0 && button.y + button.height < height)
  }
  const touch = await browser.newPage({
    viewport: { width: 844, height: 390 },
    isMobile: true,
    hasTouch: true,
  })
  touch.on('pageerror', (e) => errors.push(String(e)))
  await touch.goto(url)
  await touch.tap('#start')
  await touch.waitForSelector('#touch', { timeout: 4500 })
  await touch.tap('[data-key="KeyE"]')
  await touch.waitForTimeout(420)
  await touch.tap('[data-key="KeyV"]')
  await touch.waitForTimeout(820)
  assert.equal(await touch.textContent('#mag'), '6')
  await touch.tap('[data-key="shoot"]')
  await touch.waitForFunction(() => +document.getElementById('mag').textContent < 6, {}, { timeout: 3000 })
  await touch.tap('[data-key="KeyF"]')
  await touch.waitForFunction(() => document.getElementById('nades').textContent === '1')
  await touch.screenshot({ path: resolve(dir, 'touch.png') })
  await touch.setViewportSize({ width: 390, height: 844 })
  await touch.waitForTimeout(350)
  await touch.screenshot({ path: resolve(dir, 'touch-portrait.png') })
  await touch.tap('#hold')
  await touch.waitForSelector('#pause', { timeout: 3000 })
  await touch.close()
  assert.deepEqual(requests, [])
  assert.deepEqual(errors, [])
  console.log(
    'PASS simulation fixture, settings, movement, fire, reload, swap, dash, pause, resume, exit and menu sizes.',
  )
} finally {
  await browser.close()
}
