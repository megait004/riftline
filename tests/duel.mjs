import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const simulation = process.argv.includes('--simulation')
const manual = simulation || process.argv.includes('--manual')
const url = manual
  ? pathToFileURL(resolve(simulation ? 'test-results/simulation.html' : 'Riftline.html')).href
  : process.env.DUEL_URL || 'http://127.0.0.1:8787/'
const debug = simulation || (!manual && !process.env.DUEL_URL)
const cfg = { channel: process.env.RIFT_BROWSER || 'chrome', args: ['--enable-unsafe-swiftshader'] }
const a = await chromium.launch(cfg),
  b = await chromium.launch(cfg)
const pages = await Promise.all([a, b].map((x) => x.newPage({ viewport: { width: 960, height: 540 } })))
const [host, guest] = pages
const errors = []
const waitReady = async (page) => {
  await page.waitForSelector('#ready', { timeout: 24000 })
  await page.click('#ready')
  await page.waitForSelector('#hud')
}
const click = (page, sel) => page.click('#' + sel)
const invite = async (p) => {
  await p.waitForSelector('#invite', { timeout: 9000 })
  return p.inputValue('#invite')
}
try {
  for (const [i, p] of pages.entries()) {
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.error(i, e)
    })
    p.on('console', (m) => {
      if (m.type() === 'error') console.log(i, m.text().slice(0, 200))
    })
    p.on('websocket', (socket) => socket.on('close', () => console.log('signaling closed', i)))
    if (debug)
      await p.addInitScript(() => {
        // Stage precise aim for host-side hit validation independently of desktop input.
        HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
      })
    await p.addInitScript((agent) => {
      localStorage.setItem('riftline.settings', JSON.stringify({ agent }))
    }, i)
    await p.addInitScript(() => {
      const Socket = window.WebSocket
      window.WebSocket = class extends Socket {
        constructor(...params) {
          super(...params)
          window.signaling = this
        }
      }
      const Native = window.RTCPeerConnection
      window.RTCPeerConnection = class extends Native {
        constructor(...params) {
          super(...params)
          window.pc = this
        }
      }
    })
  }
  await host.goto(url)
  await click(host, 'online')
  if (!manual) {
    await click(host, 'createRoom')
    const link = await invite(host)
    assert.ok(link.includes('#join='))
    await host.screenshot({ path: 'test-results/lobby.png' })
    await guest.goto(link)
    await click(guest, 'joinRoom')
  } else {
    await click(host, 'makeOffer')
    await guest.goto(url)
    await click(guest, 'online')
    await click(guest, 'useOffer')
    await guest.fill('#remoteCode', await invite(host))
    await click(guest, 'acceptCode')
    await host.fill('#remoteCode', await invite(guest))
    await click(host, 'acceptCode')
  }
  await Promise.all(pages.map(waitReady))
  console.log('both peers ready')
  await Promise.all(
    pages.map((p) =>
      p.waitForFunction(
        () =>
          !document.querySelector('#countIn').textContent &&
          document.querySelector('#tps').textContent !== '…',
        null,
        { timeout: 15000 },
      ),
    ),
  )
  const snapshot = async (p) =>
    p.evaluate(async () => {
      const $ = (id) => document.getElementById(id).textContent
      const stats = Array.from((await window.pc.getStats()).values())
      return {
        ping: $('ping'),
        tps: $('tps'),
        clock: $('clock'),
        channels: stats
          .filter((x) => x.type === 'data-channel')
          .map((x) => [x.label, x.messagesReceived, x.messagesSent]),
        perf: window.devMode().net,
        connected: window.pc.connectionState,
        signaling: window.signaling?.readyState,
      }
    })
  assert.match(await host.textContent('#agentSkill'), /JETT/)
  assert.match(await guest.textContent('#agentSkill'), /NEON/)
  await guest.keyboard.press('b')
  await guest.click('#arsenal [data-slot="3"]')
  await guest.waitForFunction(() => document.getElementById('gun').textContent === 'OPERATOR')
  if (debug) await host.waitForFunction(() => inspectMatch().game.duel.enemy.m.sniper.visible)
  await guest.keyboard.press('2')
  await guest.waitForFunction(() => document.getElementById('gun').textContent === 'LYNX-12')
  await guest.keyboard.press('1')
  await guest.waitForFunction(() => document.getElementById('gun').textContent === 'OPERATOR')
  await guest.keyboard.press('b')
  await guest.click('#arsenal [data-slot="0"]')
  await guest.waitForFunction(() => document.getElementById('gun').textContent === 'GAIA')
  await guest.waitForTimeout(400)
  console.log('PASS 1v1 weapon picker')
  await guest.keyboard.press('c')
  await host.keyboard.press('c')
  await host.waitForTimeout(650)
  await host.screenshot({ path: 'test-results/peer-wall.png' })
  if (debug) {
    for (const page of pages)
      assert.ok(await page.evaluate(() => inspectMatch().game.power.zones.some((z) => z.kind === 'wall')))
  }
  await host.keyboard.down('d')
  await host.waitForTimeout(730)
  await host.keyboard.up('d')
  await host.keyboard.press('f')
  await host.waitForTimeout(850)
  await guest.screenshot({ path: 'test-results/duel.png' })
  for (const p of pages) {
    const metrics = await snapshot(p)
    console.log(metrics)
    assert.equal(metrics.connected, 'connected')
    assert.ok(metrics.perf.positionsIn > 0 && metrics.perf.positionsOut > 0)
    assert.equal(metrics.signaling, manual ? undefined : 3)
    assert.ok(metrics.channels.every((c) => c[1] > 0 && c[2] > 0))
    assert.ok(metrics.channels.some((c) => c[0] === 'positions' && c[1] > 55))
  }
  if (debug) {
    const act = (page, func) => page.evaluate(func)
    const waitDuel = async () =>
      Promise.all(
        pages.map((p) =>
          p.waitForFunction(
            () => {
              const g = window.inspectMatch().game
              return !g.end && !g.duel.blocked
            },
            null,
            { timeout: 15000 },
          ),
        ),
      )
    await host.keyboard.press('p')
    await guest.waitForFunction(() => window.inspectMatch().game.duel.remotePaused)
    await click(host, 'resume')
    await waitDuel()
    for (const shooter of [host, guest]) {
      for (const [i, p] of pages.entries())
        await p.evaluate((i) => {
          const g = window.inspectMatch().game
          g.velocity.set(0, 0, 0)
          g.p.set(0, 1.63, i ? -8 : 8)
          g.pitch = 0
          g.yaw = i ? Math.PI : 0
          g.syncCamera()
        }, i)
      await Promise.all(
        pages.map((p) => p.waitForFunction(() => Math.abs(window.inspectMatch().game.bots[0].pos.x) < 0.001)),
      )
      await host.waitForTimeout(300)
      if (shooter === host) {
        await host.evaluate(() => {
          const g = window.inspectMatch().game
          g.pitch = -0.031
          g.syncCamera()
          g.shoot()
        })
        await guest.waitForFunction(() => window.inspectMatch().game.armor === 11, null, { timeout: 3500 })
        await host.evaluate(() => {
          const g = window.inspectMatch().game
          g.pitch = 0
          g.syncCamera()
        })
        await host.waitForTimeout(600)
      }
      await act(shooter, () => {
        const g = window.inspectMatch().game
        g.yaw = g.p.z < 0 ? Math.PI : 0
        g.pitch = 0
        g.syncCamera()
        g.shoot()
      })
      await Promise.all(
        pages.map((p) =>
          p.waitForFunction(() => window.inspectMatch().game.end > 0, null, { timeout: 5000 }),
        ),
      )
      const scores = await Promise.all(
        pages.map((p) =>
          p.evaluate(() => {
            const g = window.inspectMatch().game
            return [g.wins, g.losses, g.hp]
          }),
        ),
      )
      console.log('scores', scores)
      assert.deepEqual(
        scores,
        shooter === host
          ? [
              [1, 0, 100],
              [0, 1, 0],
            ]
          : [
              [1, 1, 0],
              [1, 1, 100],
            ],
      )
      if (shooter === host) await waitDuel()
    }
    await waitDuel()
    // Exercise a host-decided timeout at match point, then replay over the same peer.
    await guest.evaluate(() => {
      window.inspectMatch().game.losses = 4
    })
    await host.evaluate(() => {
      const g = window.inspectMatch().game
      g.wins = 4
      g.duel.enemy.hp = 88
      g.time = 0.01
    })
    await Promise.all(pages.map((p) => p.waitForSelector('#result')))
    for (const p of [guest, host]) await click(p, 'replay')
    await waitDuel()
    for (const p of pages)
      assert.deepEqual(
        await p.evaluate(() => {
          const g = window.inspectMatch().game
          return [g.wins, g.losses, g.hp, g.armor, g.duel.id]
        }),
        [0, 0, 100, 50, 4],
      )
    console.log('PASS rematch')
    for (const [i, p] of pages.entries())
      await p.evaluate((i) => {
        const g = window.inspectMatch().game
        g.p.set(0, 1.63, i ? 15 : 17)
        g.yaw = i ? Math.PI : 0
        g.pitch = 0
        g.syncCamera()
        if (i) g.action('Digit3')
      }, i)
    await host.waitForFunction(() => window.inspectMatch().game.duel.enemy.m.knife.visible)
    await guest.waitForFunction(() => {
      const g = window.inspectMatch().game
      return !g.swap && g.duel.enemy.pos.z > 16.99
    })
    for (const hp of [75, 0]) {
      await guest.waitForFunction(() => !window.inspectMatch().game.shotDelay)
      await guest.evaluate(() => window.inspectMatch().game.shoot())
      await host.waitForFunction((hp) => window.inspectMatch().game.hp === hp, hp, { timeout: 4000 })
    }
    await guest.waitForFunction(() => window.inspectMatch().game.wins === 1, null, { timeout: 3500 })
    console.log('PASS knife hits after rematch')
    await waitDuel()
    for (const [i, p] of pages.entries())
      await p.evaluate((i) => {
        const g = window.inspectMatch().game
        g.p.set(0, 1.63, i ? 18 : 9)
        g.yaw = i ? 0 : Math.PI
        g.pitch = i ? -0.049 : 0
        g.syncCamera()
        if (i) {
          g.selectPrimary(3)
          g.zoom = true
        }
      }, i)
    await host.waitForFunction(() => inspectMatch().game.duel.enemy.m.sniper.visible)
    await guest.waitForFunction(
      () => inspectMatch().game.aim > 0.999 && inspectMatch().game.duel.enemy.pos.z < 9.01,
    )
    await guest.waitForTimeout(150)
    await guest.evaluate(() => inspectMatch().game.shoot())
    await host.waitForFunction(() => inspectMatch().game.hp === 0, null, { timeout: 5000 })
    await guest.waitForFunction(() => inspectMatch().game.wins === 2, null, { timeout: 5000 })
    assert.match(await guest.textContent('#feed'), /OPERATOR/)
    console.log('PASS guest Operator body hit against 150 HP')
  }
  await guest.close()
  await host.waitForSelector('#lobby', { timeout: 12000 })
  assert.deepEqual(errors, [])
  console.log('PASS WebRTC', manual ? 'manual' : debug ? 'local' : 'production')
} catch (err) {
  for (const p of pages)
    if (!p.isClosed())
      console.log(
        await p.evaluate(() => [
          document.getElementById('roomStatus')?.textContent,
          document.getElementById('countIn')?.textContent,
          window.pc?.connectionState,
          window.inspectMatch?.().phase,
          window.inspectMatch?.().game &&
            ((g) => [g.hp, g.armor, g.stats, g.duel?.enemy?.hp, g.p.toArray(), g.yaw, g.pitch, g.duel?.id])(
              window.inspectMatch().game,
            ),
        ]),
      )
  throw err
} finally {
  await a.close()
  await b.close()
}
