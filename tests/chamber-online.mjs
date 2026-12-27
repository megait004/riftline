import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const base = process.env.DUEL_URL || 'http://127.0.0.1:8793/'
const local = !process.env.DUEL_URL
const clients = [],
  errors = []
async function open(url, id) {
  const b = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: [
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--enable-unsafe-swiftshader',
    ],
  })
  clients.push(b)
  const p = await b.newPage({ viewport: { width: 1056, height: 594 } })
  p.setDefaultTimeout(32000)
  p.on('response', (r) => {
    if (r.status() >= 400) console.log('HTTP', r.status(), new URL(r.url()).pathname.slice(-60))
  })
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.log(e.message.slice(0, 120))
  })
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 135) + ' ' + m.location().url.slice(0, 100))
  })
  await p.addInitScript(() => {
    localStorage.setItem('riftline.settings', JSON.stringify({ quality: 0, muted: true }))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(url)
  await p.fill('#nickname', 'Card ' + id)
  if (id === 2) await p.click('[data-agent="2"]')
  await p.click(id === 1 ? '#online' : '#start')
  await p.waitForSelector('#hud:not([hidden])')
  await p.waitForFunction(() => document.querySelector('#invite').value.includes('#join='))
  return p
}
try {
  const host = await open(base, 1)
  const url = await host.inputValue('#invite'),
    guest = await open(url, 2)
  const wait = async (p, n) =>
    p.waitForFunction((n) => +document.getElementById('dmSize').textContent === n, n)
  await Promise.all([wait(host, 2), wait(guest, 2)])
  await guest.waitForFunction(() => !document.getElementById('countIn').textContent).catch(async (e) => {
    console.log('Countdown', await host.textContent('#countIn'), await guest.textContent('#countIn'), errors)
    throw e
  })
  assert.equal(await host.locator('#rivals img').first().getAttribute('alt'), 'Chamber')
  const key = (k) => guest.keyboard.press(k)
  const shoot = () => guest.mouse.click(520, 300)
  await key('e')
  await guest.waitForTimeout(960)
  await shoot()
  await guest.waitForFunction(() => document.querySelector('#hud').classList.contains('anchorReach'))
  if (local) await host.waitForFunction(() => inspectMatch().game.power.kit.devices.size === 1)
  const third = await open(url, 3)
  await Promise.all([host, guest, third].map((p) => wait(p, 3)))
  if (local) await third.waitForFunction(() => inspectMatch().game.power.kit.devices.size === 1)
  console.log('PASS anchor and late join')
  const pid = await guest.evaluate(() => riftline.me().id)
  await key('e')
  await guest.waitForFunction(() => document.querySelector('#hud').classList.contains('warp'))
  await host.waitForFunction((id) => Math.abs(riftline.players().find((p) => p.id === id)?.pos[2]) < 16, pid)
  await guest.waitForFunction(() => !document.querySelector('#hud').classList.contains('warp'))
  console.log('PASS teleport')
  if (local)
    await guest.evaluate(() => {
      const g = inspectMatch().game
      g.pitch = -0.7
      g.syncCamera()
    })
  await key('q')
  await guest.waitForFunction(() => document.getElementById('gun').textContent === 'HEADHUNTER')
  await guest.waitForTimeout(450)
  await shoot()
  await guest.waitForFunction(() => document.getElementById('mag').textContent === '7')
  if (local) {
    await host.waitForFunction((id) => inspectMatch().game.dm.byId.get(id).special.rounds === 7, pid)
    await third.waitForFunction((id) => inspectMatch().game.dm.byId.get(id).special.held === 7, pid)
    console.log('PASS remote Headhunter')
    await host.waitForFunction(() => inspectMatch().game.hp === 100)
    for (const [i, p] of [host, guest, third].entries())
      await p.evaluate((i) => {
        const g = inspectMatch().game
        g.p.set([0, 0, -12][i], 1.63, [10, 19, 16][i])
        g.ground = 0
        g.pitch = i === 1 ? -0.35 : 0
        g.yaw = 0
        g.syncCamera()
      }, i)
    await guest.waitForTimeout(550)
    await key('c')
    await guest.waitForTimeout(1100)
    await shoot()
    await host.waitForFunction(() => inspectMatch().game.power.kit.devices.size === 2)
    await Promise.all(
      [host, guest, third].map((p) =>
        p.waitForFunction(() => inspectMatch().game.power.kit.fields.length === 1),
      ),
    )
    assert.ok(await host.evaluate(() => !!inspectMatch().game.power.kit.slow))
    console.log('PASS replicated trap, slow and host detection')
    await guest.evaluate(() => {
      const g = inspectMatch().game
      g.power.stock.points = 70
      g.pitch = -0.06
      g.syncCamera()
    })
    await host.evaluate((id) => (inspectMatch().game.dm.byId.get(id).stock.points = 70), pid)
    await key('x')
    await guest.waitForTimeout(850)
    await guest.mouse.down({ button: 'right' })
    await guest.waitForSelector('#scope.goldScope:not([hidden])')
    await guest.waitForTimeout(330)
    await shoot()
    await guest.mouse.up({ button: 'right' })
    await host.waitForFunction(() => inspectMatch().game.dm.me.deaths === 1)
    await third.waitForFunction(() => inspectMatch().game.power.kit.fields.length === 2)
    console.log('PASS authoritative Tour De Force kill and second slow field')
  }
  assert.deepEqual(errors, [])
  console.log('PASS Chamber private WebRTC')
} finally {
  for (const b of clients) await b.close()
}
