// Exercise real signaling and SCTP without rendering eight WebGL scenes.
// Only ever target the developer's local Wrangler instance.
import { chromium } from 'playwright'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ headless: true, channel: 'chrome' })
try {
  const p = await browser.newPage()
  p.on('console', (m) => console.log(m.text().slice(0, 130)))
  p.on('websocket', (w) => w.on('socketerror', (err) => console.log(String(err).slice(0, 180))))
  await p.goto('http://127.0.0.1:8793/')
  for (const file of ['peer', 'lobby'])
    await p.route('**/' + file + '.js', (route) =>
      route.fulfill({ contentType: 'text/javascript', path: resolve('src/' + file + '.js') }),
    )
  const result = await p.evaluate(async () => {
    const { Room } = await import('/lobby.js')
    const errors = [],
      rooms = []
    const wait = async (predicate) => {
      const start = performance.now()
      while (!predicate()) {
        if (performance.now() - start > 16000)
          throw Error('Timed out: ' + JSON.stringify([errors, rooms.map((r) => r.links.size)]))
        await new Promise((resolve) => setTimeout(resolve, 60))
      }
    }
    function connect(mode) {
      const room = new Room(
        mode,
        () => {},
        (reason) => errors.push(reason),
      )
      rooms.push(room)
      room.connect({
        initHost() {},
        identity() {
          return {}
        },
        depart() {},
        command() {},
        receive() {},
      })
      return room
    }
    const host = connect('create')
    await wait(() => host.link)
    location.hash = new URL(host.link).hash
    for (let i = 1; i < 8; i++) connect('join')
    const ready = (r) => r.links.size === 7 && [...r.links.values()].every((p) => p.open)
    await wait(() => rooms.every(ready))
    for (const r of rooms) {
      r.synced()
      r.snapshot(new Float32Array(9))
    }
    await wait(() => rooms.every((r) => r.metrics().received === 7))
    const channels = rooms.map((r) => r.metrics().received)
    connect('join')
    await wait(() => errors.length)
    for (const r of rooms) r.close()
    return { channels, errors }
  })
  console.log(result)
  assert.deepEqual(result.channels, Array(8).fill(7))
  assert.deepEqual(result.errors, ['Phòng đã đủ 8 người.'])
  console.log('PASS 8 WebRTC endpoints, 28 links, 9th refused')
} finally {
  await browser.close()
}
