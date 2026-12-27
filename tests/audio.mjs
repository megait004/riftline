import { readFileSync } from 'node:fs'
import { shot } from '../vandal-shot.mjs'
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const west = readFileSync('Sheriff-shot.wav')
const pistol = new Int16Array(west.buffer, west.byteOffset + 44, (west.length - 44) / 2)
const browser = await chromium.launch({ headless: true,
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  for (const sampleRate of [8000, 48000]) {
    const page = await browser.newPage({ viewport: { width: 1920, height: 919 } })
    const warnings = []
    page.on('console', (m) => {
      if (/outside nominal range|BiquadFilter/i.test(m.text())) warnings.push(m.text())
    })
    page.on('pageerror', (e) => warnings.push(e.message))
    await page.addInitScript(
      ([hz, size, revolverSize]) => {
        const Real = window.AudioContext
        const checked = (window.checked = {
          count: 0,
          invalid: 0,
          max: 0,
          rifle: 0,
          checksum: 0,
          pistol: 0,
          revolverHash: 0,
        })
        window.AudioContext = class extends Real {
          constructor(opts) {
            super({ ...opts, sampleRate: hz })
          }
          createBufferSource() {
            const source = super.createBufferSource()
            const start = source.start
            source.start = function (...args) {
              if (this.buffer?.sampleRate === 48000 && this.buffer.length === size) {
                if (!checked.rifle)
                  checked.checksum = this.buffer
                    .getChannelData(0)
                    .reduce((sum, x) => (Math.imul(sum, 31) + Math.round(x * 32768)) | 0, 0)
                checked.rifle++
              }
              if (this.buffer?.sampleRate === 48000 && this.buffer.length === revolverSize) {
                checked.revolverHash = this.buffer
                  .getChannelData(0)
                  .reduce((sum, x) => (Math.imul(sum, 31) + Math.round(x * 32768)) | 0, 0)
                checked.pistol++
              }
              return start.apply(this, args)
            }
            return source
          }
          createBiquadFilter() {
            const node = super.createBiquadFilter()
            for (const name of ['setValueAtTime', 'exponentialRampToValueAtTime']) {
              const fn = node.frequency[name]
              node.frequency[name] = function (value, time) {
                checked.count++
                if (!(value > 0 && value <= hz / 2)) checked.invalid++
                checked.max = Math.max(checked.max, value)
                return fn.call(this, value, time)
              }
            }
            return node
          }
        }
      },
      [sampleRate, shot.length, pistol.length],
    )
    await page.goto(process.env.INPUT_URL || pathToFileURL(resolve('test-results/simulation.html')).href)
    await page.click('#start')
    await page.waitForTimeout(550)
    await page.mouse.click(940, 462)
    await page.waitForTimeout(195)
    assert.equal(await page.evaluate(() => checked.rifle), 1)
    await page.mouse.down()
    await page.waitForTimeout(420)
    await page.mouse.up()
    await page.waitForTimeout(120)
    const rounds = 25 - Number(await page.textContent('#mag'))
    assert.ok(rounds >= 3)
    assert.equal(await page.evaluate(() => checked.rifle), rounds)
    await page.keyboard.press('r')
    await page.waitForTimeout(2000)
    await page.keyboard.press('2')
    await page.waitForTimeout(1120)
    await page.mouse.click(940, 462)
    await page.keyboard.press('3')
    await page.waitForTimeout(450)
    await page.mouse.click(940, 462)
    await page.keyboard.press('e')
    await page.waitForTimeout(350)
    await page.keyboard.press('p')
    const { audio, checks, version } = await page.evaluate(() => ({
      audio: devMode().audio,
      checks: window.checked,
      version: devMode().version,
    }))
    console.log({ audio, checks, warnings: warnings.length })
    assert.equal(checks.rifle, rounds)
    assert.equal(
      checks.checksum,
      shot.reduce((sum, x) => (Math.imul(sum, 31) + x) | 0, 0),
    )
    assert.equal(version, 3)
    assert.equal(audio.sampleRateHz, sampleRate)
    assert.equal(audio.nyquistHz, sampleRate / 2)
    assert.ok(checks.count >= 20)
    assert.equal(checks.invalid, 0)
    // Sheriff now plays the recorded sample directly. The top remaining
    // filter in this sequence is the knife swing.
    assert.equal(checks.max, sampleRate === 8000 ? 3920 : 7400)
    assert.equal(checks.pistol, 1)
    assert.equal(
      checks.revolverHash,
      pistol.reduce((sum, x) => (Math.imul(sum, 31) + x) | 0, 0),
    )
    assert.deepEqual(warnings, [])
    await page.close()
  }
  console.log('PASS Web Audio 8/48 kHz')
} finally {
  await browser.close()
}
