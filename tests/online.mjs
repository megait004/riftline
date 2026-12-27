import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const base = process.env.DUEL_URL || 'http://127.0.0.1:8793/'
const local = !process.env.DUEL_URL
const quick = process.argv.includes('--quick')
const browsers = [],
  pages = [],
  errors = []
async function open(n, url) {
  const b = await chromium.launch({ headless: true,
    channel: 'chrome',
    args: [
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--enable-unsafe-swiftshader',
      '--use-fake-device-for-media-stream',
      '--use-fake-ui-for-media-stream',
      '--autoplay-policy=no-user-gesture-required',
    ],
  })
  browsers.push(b)
  const p = await b.newPage({ viewport: { width: 960, height: 540 } })
  pages.push(p)
  p.setDefaultTimeout(10500)
  p.on('pageerror', (e) => {
    console.error(n, e.message)
    errors.push(e.message)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') console.error(n, m.text().slice(0, 160))
  })
  await p.addInitScript(() => {
    localStorage.setItem('riftline.settings', JSON.stringify({ quality: 0, muted: true }))
    window.links = []
    const Native = window.RTCPeerConnection
    window.RTCPeerConnection = class extends Native {
      constructor(...a) {
        super(...a)
        links.push(this)
      }
    }
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  if (n === 3 && local)
    await p.addInitScript(() => {
      // Hold only the join request until existing peers have both cast.
      // Otherwise a slow WebGL startup can outlast both effects.
      const send = RTCDataChannel.prototype.send
      RTCDataChannel.prototype.send = function (msg) {
        if (typeof msg === 'string' && JSON.parse(msg).op === 'hello') {
          window.releaseJoin = () => send.call(this, msg)
          return
        }
        return send.call(this, msg)
      }
    })
  await p.goto(url)
  await p.waitForSelector('#start')
  await p.fill('#nickname', 'Rider ' + n)
  if (n === 2) {
    await p.click('[data-agent="1"]')
    await p.click('[data-open="settings"]:visible')
    await p.click('#settings [data-open="viewmodel"]')
    await p.click('#vmGuns [data-gun="0"]')
    assert.equal(await p.inputValue('#rifleSkin'), '2')
    await p.selectOption('#rifleSkin', '1')
    await p.click('#vmGuns [data-gun="1"]')
    assert.equal(await p.inputValue('#sheriffSkin'), '2')
    await p.selectOption('#sheriffSkin', '1')
    await p.click('#vmDone')
    await p.click('#close')
  }
  if (n === 1) {
    await p.screenshot({ path: 'test-results/online-home.png' })
    await p.click('[data-open="settings"]:visible')
    await p.click('#settings [data-open="keybinds"]')
    await p.click('[data-bind=KeyE]')
    await p.keyboard.press('Alt')
    assert.equal(await p.textContent('[data-bind=KeyE]'), 'Alt trái')
    await p.click('#keysDone')
    await p.click('#close')
  }
  await p.click(n === 1 && !quick ? '#online' : '#start')
  await p.waitForSelector('#hud')
  await p.waitForFunction(() => document.getElementById('invite').value.includes('#join='))
  return p
}
async function size(p, n) {
  await p.waitForFunction((n) => document.getElementById('dmSize').textContent === String(n), n, {
    timeout: 23000,
  })
}
async function report(p) {
  return p.evaluate(() => ({
    state: window.inspectMatch?.().phase,
    links: links.map((pc) => pc.connectionState),
    status: document.getElementById('countIn').textContent,
    toast: document.getElementById('toast').textContent,
    scoreboard: document.getElementById('dmTable').textContent,
    ticks: document.getElementById('tps').textContent,
    metrics: window.devMode?.().net,
  }))
}
try {
  const host = await open(1, base)
  await size(host, 1)
  const invite = await host.inputValue('#invite')
  await host.screenshot({ path: 'test-results/online-wait.png' })
  const guest = await open(2, quick ? base : invite)
  await Promise.all(pages.map((p) => size(p, 2)))
  await host.waitForFunction(() => !document.getElementById('countIn').textContent)
  console.log('Two real peers connected')
  await host.keyboard.press('Alt')
  // Wait for the dash window, then for the live seconds-based cooldown.
  await host.waitForFunction(() => +document.getElementById('cooldown').textContent > 1)
  await host.keyboard.press('Alt')
  await host.waitForFunction(() => /^\d+s$/.test(document.getElementById('cooldown').textContent))
  await host.waitForTimeout(530)
  if (local) {
    await host.waitForTimeout(230)
    for (const dy of [80, -80]) {
      await host.mouse.move(480, 270)
      await host.mouse.wheel(0, dy)
      await host.waitForFunction(() => inspectMatch().game.jump > 0.08)
      await host.waitForFunction(() => !inspectMatch().game.jump)
      assert.equal(await host.textContent('#gun'), 'VANDAL')
    }
    console.log('PASS Alt dash and scroll jump')
  }
  const third = await open(3, quick ? base : invite)
  if (local) await third.waitForFunction(() => !!window.releaseJoin)
  await Promise.all([host.keyboard.press('c'), guest.keyboard.press('c')])
  if (local) {
    await Promise.all(
      [host, guest].map((p) =>
        p.waitForFunction(() => {
          const z = inspectMatch().game.power.zones
          return (
            z.filter((r) => r.kind === 'wall').length === 2 &&
            z.some((r) => ['cloud', 'smoke'].includes(r.kind))
          )
        }),
      ),
    )
    console.log('PASS simultaneous smoke and walls on host and guest')
    await third.evaluate(() => window.releaseJoin())
  }
  await Promise.all(pages.map((p) => size(p, 3)))
  await Promise.all(
    pages.map((p) =>
      p.waitForFunction(() => links.filter((x) => x.connectionState === 'connected').length === 2),
    ),
  )
  if (local)
    await guest.waitForFunction(() => inspectMatch().game.rivals.every((r) => !r.relayed && r.received > 0))
  if (local) {
    await third.waitForFunction(() => inspectMatch().game.power.zones.some((z) => z.kind === 'wall'))
    console.log('PASS late join effect snapshot')
  }
  await third.keyboard.down('Tab')
  await third.screenshot({ path: 'test-results/online-three.png' })
  await third.keyboard.up('Tab')
  // Step off the spawn sightline so a kill doesn't refill the magazine.
  await guest.keyboard.down('d')
  await guest.waitForTimeout(520)
  await guest.keyboard.up('d')
  await guest.waitForTimeout(190)
  await guest.keyboard.press('2')
  await guest.waitForFunction(() => document.getElementById('gun').textContent === 'SHERIFF')
  await guest.waitForTimeout(1100)
  if (local) {
    const checkSkin = (skin) =>
      Promise.all(
        [host, third].map((p) =>
          p.waitForFunction(
            (id) =>
              inspectMatch().game.rivals.some(
                (r) =>
                  r.m.pistol.visible &&
                  r.m.pistol.skin === id &&
                  r.m.rifle.skin === id &&
                  r.m.sniper.skin === id &&
                  r.m.pistol.children[id].visible &&
                  !r.m.pistol.children[1 - id].visible,
              ),
            skin,
          ),
        ),
      )
    await checkSkin(1)
    await guest.evaluate(() => {
      inspectMatch().game.options.sheriffSkin = 0
      inspectMatch().game.options.rifleSkin = 0
      inspectMatch().game.options.opSkin = 0
    })
    await checkSkin(0)
    console.log('PASS rifle and Sheriff skins on late join and live swap without changing weapon')
  }
  await guest.mouse.move(480, 270)
  await guest.mouse.down()
  await guest.waitForTimeout(560)
  await guest.mouse.up()
  assert.equal(await guest.textContent('#mag'), '5')
  await guest.keyboard.press('r')
  await guest.waitForFunction(() => document.getElementById('reserve').textContent === '23')
  console.log('PASS Sheriff semi-auto and reload')
  await guest.keyboard.press('b')
  await guest.click('[data-slot="3"]')
  await guest.waitForFunction(() => document.getElementById('gun').textContent === 'OPERATOR')
  await guest.waitForTimeout(1600)
  for (const p of pages) {
    const r = await report(p)
    console.log(JSON.stringify(r))
    assert.equal(r.links.filter((x) => x === 'connected').length, 2)
    assert.ok(r.metrics.positionsIn > 0 && r.metrics.positionsOut > 0)
  }
  // Hold ADS through OP -> knife -> OP. Re-enter scope before the next shot.
  await guest.mouse.move(480, 270)
  await guest.mouse.down({ button: 'right' })
  await guest.waitForSelector('#scope:not([hidden])')
  await guest.keyboard.press('z')
  await guest.waitForFunction(() => document.getElementById('zoomLabel').textContent.startsWith('5×'))
  await guest.keyboard.press('z')
  await guest.waitForFunction(() => document.getElementById('scope').style.opacity === '1')
  await guest.mouse.click(480, 270)
  await guest.waitForFunction(() => document.getElementById('mag').textContent === '4')
  const firedAt = await guest.evaluate(() => performance.now())
  await guest.keyboard.press('3')
  await guest.waitForFunction(() => document.getElementById('gun').textContent === 'PRIME')
  await guest.keyboard.press('1')
  await guest.waitForFunction(() => document.getElementById('scope').style.opacity === '1', null, {
    timeout: 1200,
  })
  const elapsed = (await guest.evaluate(() => performance.now())) - firedAt
  assert.equal(await guest.textContent('#mag'), '4')
  assert.equal(await guest.textContent('#gun'), 'OPERATOR')
  await guest.mouse.up({ button: 'right' })
  console.log('PASS WebRTC Operator knife cancel, scope returned in', Math.round(elapsed), 'ms')
  await guest.waitForTimeout(1650)
  if (local) {
    await third.waitForFunction(() => inspectMatch().game.rivals.some((other) => other.m.sniper.visible))
    for (const [i, p] of pages.entries())
      await p.evaluate((i) => {
        const g = inspectMatch().game
        g.p.set(i === 0 ? -9 : 0, 1.63, i === 1 ? 18 : i === 2 ? 9 : 16)
        g.yaw = 0
        g.pitch = -0.051
        g.zoom = i === 1
        g.syncCamera()
      }, i)
    await guest.waitForFunction(() => inspectMatch().game.aim > 0.99)
    await guest.waitForTimeout(500)
    await guest.evaluate(() => inspectMatch().game.shoot())
    await third.waitForFunction(() => inspectMatch().game.dm.me.deaths === 1)
    await guest.waitForFunction(() => inspectMatch().game.dm.me.kills === 1)
    await host.waitForFunction(() => inspectMatch().game.dm.standings[0].kills === 1)
    await third.waitForFunction(() => inspectMatch().game.hp === 100)
    console.log('PASS guest vs guest shot, scores and respawn')
    for (const [i, p] of pages.entries())
      await p.evaluate((i) => {
        const g = inspectMatch().game
        g.p.set(i === 2 ? -9 : 0, 1.63, i === 0 ? 18 : i === 1 ? 9 : 16)
        g.yaw = 0
        g.pitch = 0
        g.syncCamera()
      }, i)
    await host.waitForTimeout(500)
    await host.evaluate(() => inspectMatch().game.shoot())
    await guest.waitForFunction(() => inspectMatch().game.dm.me.deaths === 1)
    await host.waitForFunction(() => inspectMatch().game.dm.me.kills === 1)
    console.log('PASS host stationary shot')
    // The third player just respawned with a fresh dash charge.
    const flyer = await third.evaluate(() => {
      const g = inspectMatch().game
      g.p.set(14.5, 1.63, 9.25)
      g.ground = 0
      g.yaw = g.pitch = 0
      g.syncCamera()
      return g.dm.me.id
    })
    await third.waitForTimeout(300)
    await third.keyboard.press('e')
    await third.waitForFunction(() => inspectMatch().game.power.window > 0)
    await third.keyboard.press('q')
    await third.waitForFunction(() => inspectMatch().game.jump > 2.9)
    await third.keyboard.press('e')
    await host.waitForFunction((id) => {
      const r = inspectMatch().game.rivals.find((p) => p.id === id)
      return r.pos.z < 2 && r.pos.y > 4.6
    }, flyer)
    console.log('PASS replicated Jett Updraft and Tailwind over the crate')

    // One real network cast, two observers in the same cloud, one outside.
    await guest.waitForFunction(() => inspectMatch().game.hp > 0)
    await third.waitForFunction(() => !inspectMatch().game.jump && !inspectMatch().game.dash)
    await Promise.all(
      pages.map((p, i) =>
        p.evaluate((index) => {
          const g = inspectMatch().game
          g.p.set(0, 1.63, [17.4, 14.8, 20.8][index])
          g.ground = 0
          g.yaw = index === 1 ? Math.PI : 0
          g.pitch = index === 2 ? -Math.atan2(1.63, 4.7) : -0.15
          g.zoom = false
          g.syncCamera()
        }, i),
      ),
    )
    await host.waitForFunction(() => inspectMatch().game.rivals.some((r) => r.pos.z > 20.7))
    await third.keyboard.press('c')
    await Promise.all(
      pages.map((p, i) =>
        p.waitForFunction(
          (index) => {
            const g = inspectMatch().game
            const full = g.power.zones.some((z) => z.kind === 'smoke' && z.mesh.scale.x > 3.3)
            if (!full || g.power.inSmoke(g.p) !== (index !== 2)) return false
            return g.rivals.every((r) => window.riftline.visible(r.id) === (index !== 2 && r.pos.z < 19))
          },
          i,
          { timeout: 4000 },
        ),
      ),
    )
    await Promise.all(pages.map((p, i) => p.screenshot({ path: 'test-results/cloud-peer-' + i + '.png' })))
    console.log('PASS two peers share sight inside Cloudburst and third stays outside')
  }
  await third.close()
  await Promise.all([size(host, 2), size(guest, 2)])
  const enabled = await Promise.all(
    [host, guest].map((p) => p.evaluate(() => window.riftline.voice.enable())),
  )
  assert.deepEqual(enabled, [true, true], 'getUserMedia must be allowed by the response headers')
  for (const p of [host, guest]) {
    let audible = false
    for (let i = 0; i < 50 && !audible; i++) {
      await p.waitForTimeout(400)
      audible = await p.evaluate(async () => {
        if (window.riftline.voice.remote < 1) return false
        const pc = [...window.links].find((c) => !c.sctp && c.connectionState === 'connected')
        if (!pc) return false
        let bytes = 0
        for (const stat of (await pc.getStats()).values())
          if (stat.type === 'inbound-rtp' && stat.kind === 'audio') bytes = stat.bytesReceived
        return bytes > 0
      })
    }
    assert.equal(audible, true, 'no audible remote track')
  }
  const mic = await host.evaluate(() => {
    document.getElementById('mic').click()
    const muted = [document.getElementById('mic').textContent, window.riftline.voice.muted]
    document.getElementById('mic').click()
    return [muted, window.riftline.voice.muted]
  })
  assert.deepEqual(mic, [['MIC ✕', true], false])
  console.log('PASS voice chat: mic button, mute and remote audio over WebRTC')
  await host.keyboard.press('p')
  await host.waitForSelector('#pause')
  const before = await guest.textContent('#clock')
  await guest.waitForFunction((t) => document.getElementById('clock').textContent !== t, before)
  await host.click('#resume')
  if (local) {
    await host.evaluate(() => {
      inspectMatch().game.time = 0.1
    })
    await Promise.all([host, guest].map((p) => p.waitForSelector('#result')))
  }
  assert.deepEqual(errors, [])
  console.log('PASS online Deathmatch', quick ? 'quick' : 'private')
} finally {
  for (const [i, p] of pages.entries())
    if (!p.isClosed()) {
      console.log(i, JSON.stringify(await report(p).catch(() => null)).slice(0, 280))
      await p.screenshot({ path: 'test-results/network-' + i + '.png' }).catch(() => {})
    }
  for (const b of browsers) await b.close()
}
