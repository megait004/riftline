import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import { cues } from '../gaia-cues.mjs'

const browser = await chromium.launch({ headless: true,
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
const url = process.env.INPUT_URL || pathToFileURL(resolve('test-results/simulation.html')).href
try {
  for (const hz of [8000, 48000]) {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (e) => {
      if (e.type() === 'error' || /outside nominal range/.test(e.text())) errors.push(e.text().slice(0, 180))
    })
    await page.addInitScript((hz) => {
      window.played = []
      window.AudioContext = class extends window.AudioContext {
        constructor(opts) {
          super({ ...opts, sampleRate: hz })
        }
        createBufferSource() {
          const node = super.createBufferSource(),
            start = node.start
          node.start = function (...args) {
            if (node.buffer.sampleRate === 24000)
              played.push(
                node.buffer
                  .getChannelData(0)
                  .reduce((h, v) => (Math.imul(h, 31) + Math.round(v * 32768)) | 0, 0),
              )
            return start.apply(node, args)
          }
          return node
        }
      }
    }, hz)
    await page.goto(url)
    await page.click('[data-open="settings"]')
    assert.equal(await page.locator('#gaiaCues button').count(), 7)
    for (let i = 1; i <= 7; i++) await page.click('#gaiaCues button:nth-child(' + i + ')')
    const expected = cues.map((x) => x.reduce((h, v) => (Math.imul(h, 31) + v) | 0, 0))
    assert.equal(new Set(expected).size, 7)
    assert.deepEqual(await page.evaluate(() => played), expected)
    await page.screenshot({ path: 'test-results/gaia-settings.png' })
    await page.selectOption('#gaiaWindow', '0')
    await page.click('#close')
    await page.click('#audio')
    await page.click('[data-open="settings"]')
    await page.click('#gaiaCues button')
    assert.equal(await page.evaluate(() => played.length), 7)
    assert.equal(await page.inputValue('#gaiaWindow'), '0')
    await page.click('#close')
    await page.click('#audio')
    if (!process.env.INPUT_URL) {
      await page.click('#start')
      const result = await page.evaluate(() => {
        played.length = 0
        const g = inspectMatch().game
        g.start()
        const hit = (i, gun = 0, kill = true, head = true) => {
          const b = g.rivals[i]
          b.hp = kill ? 0 : 65
          g.confirmHit(b, head, b.pos.clone(), gun)
        }
        hit(0, 0, false, false)
        hit(0, 1)
        const before = [g.gaiaCount, played.length]
        g.resetLife()
        for (let i = 0; i < 4; i++) hit(i, 0, true, i % 2 === 0)
        g.resetLife()
        for (let j = 0; j < 672; j++) g.move(1 / 128)
        for (let i = 0; i < 3; i++) hit(i)
        const streak = played.slice()
        const award = document.querySelector('#award').textContent
        g.dm.applyHit({ attacker: 1, victim: 0, hp: 0, gun: 0, part: 'body', pos: [0, 1, 19], kit: 0 })
        const lost = g.gaiaCount
        g.resetLife()
        g.options.gaiaWindow = 5
        hit(0)
        for (let j = 0; j < 639; j++) g.move(1 / 128)
        const active = g.gaiaCount
        g.move(1 / 128)
        const expired = g.gaiaCount
        hit(1)
        const last = played.at(-1)
        g.start()
        return { before, streak, award, lost, active, expired, last, restarted: g.gaiaCount }
      })
      assert.deepEqual(result.before, [0, 0])
      assert.deepEqual(result.streak, expected)
      assert.match(result.award, /GAIA ×7/)
      assert.deepEqual(
        [result.lost, result.active, result.expired, result.last, result.restarted],
        [0, 1, 0, expected[0], 0],
      )
    }
    assert.deepEqual(errors, [])
    await page.close()
    console.log(
      'PASS Gaia',
      hz,
      process.env.INPUT_URL
        ? 'public settings and mute'
        : 'settings, mute, seven kills, timeout, loss and restart',
    )
  }
} finally {
  await browser.close()
}
