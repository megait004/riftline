import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

// Distinct duration markers, deliberately out of order. No game assets needed.
function marker(n) {
  const length = 2400 + n * 240,
    wav = Buffer.alloc(44 + length * 2)
  wav.write('RIFF')
  wav.writeUInt32LE(wav.length - 8, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(24000, 24)
  wav.writeUInt32LE(48000, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(length * 2, 40)
  wav.writeInt16LE(2000, 44)
  return { name: 'test-' + n + 'kill.wav', mimeType: 'audio/wav', buffer: wav }
}
const browser = await chromium.launch({ headless: true, channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    window.played = []
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer?.sampleRate === 24000) played.push(this.buffer.length)
      return start.apply(this, args)
    }
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await page.goto(process.env.INPUT_URL || pathToFileURL(resolve('test-results/simulation.html')).href)
  const open = () => page.click('[data-open="settings"]:visible')
  await open()
  await page.setInputFiles('#gaiaInput', [1, 2, 4, 3, 5].map(marker))
  await page.waitForFunction(() => document.getElementById('gaiaInfo').textContent.includes('Đã lưu'), null, {
    timeout: 6000,
  })
  await page.locator('#gaiaCues').scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'test-results/gaia-local.png' })
  await page.reload()
  await open()
  assert.equal(await page.locator('#gaiaCues [data-source="Riêng"]').count(), 5)
  await page.setInputFiles('#gaiaInput', [marker(2), { ...marker(3), name: '2kill.mp3' }])
  await page.waitForSelector('#gaiaInfo[data-error="true"]', { state: 'attached' })
  for (let i = 1; i <= 5; i++) await page.click('#gaiaCues button:nth-child(' + i + ')')
  const expected = [2640, 2880, 3120, 3360, 3600]
  assert.deepEqual(await page.evaluate(() => played), expected)
  if (!process.env.INPUT_URL) {
    await page.click('#close')
    await page.click('#start')
    const hits = await page.evaluate(() => {
      const g = inspectMatch().game
      played.length = 0
      for (let i = 0; i < 5; i++) {
        if (i === 4) g.resetLife()
        const b = g.rivals[i % 4]
        b.hp = 0
        g.confirmHit(b, false, b.pos.clone(), 0)
      }
      return played
    })
    assert.deepEqual(hits, expected)
    await page.keyboard.press('p')
    await open()
  }
  await page.click('#resetGaia')
  assert.equal(await page.locator('#gaiaCues [data-source="Riêng"]').count(), 0)
  assert.deepEqual(errors, [])
  console.log('PASS Gaia file mapping, persistence, duplicate detection, playback and reset')
} finally {
  await browser.close()
}
