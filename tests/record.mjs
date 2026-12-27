import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const b = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  await p.waitForTimeout(320)
  await p.click('#practice')
  await p.waitForSelector('#hud:not([hidden])')
  await p.waitForTimeout(360)
  const data = await p.evaluate(() => {
    const g = inspectMatch().game
    const tick = (n) => {
      for (let i = 0; i < Math.round(n * 128); i++) g.update(1 / 128)
      g.render()
    }
    const session = window.riftline.record({ hz: 32 })
    const t = g.rivals[0]
    const aim = (drop) => {
      t.pos.set(0, 1.63, 9)
      g.yaw = 0
      g.pitch = drop
      g.syncCamera()
    }
    aim(0)
    g.fire = true
    g.shoot()
    // Sample the trigger down, then release before the automatic second
    // round. Holding through respawn turns the intended four shots into a spray.
    tick(0.05)
    g.fire = false
    tick(0.8)
    aim(-0.06)
    g.shoot()
    tick(0.12)
    g.shoot()
    tick(0.12)
    g.shoot()
    tick(0.3)
    g.yaw = 0.2
    tick(0.2)
    return session.stop()
  })
  assert.equal(data.session.mode, 'practice')
  assert.equal(data.session.hz, 32)
  assert.equal(data.me, 0)
  assert.ok(data.session.frames > 8 && data.session.ticks > 2, JSON.stringify(data.session))
  assert.deepEqual(Object.keys(data.states[0]), [
    'tick',
    'time',
    'player_id',
    'pitch',
    'yaw',
    'pos_x',
    'pos_y',
    'pos_z',
    'vel_x',
    'vel_y',
    'vel_z',
    'grounded',
    'duck_amount',
    'active_weapon_id',
    'ammo_clip',
    'ammo_reserve',
    'player_alive',
    'health',
    'armor_value',
    'visible_to_pov',
    'kills',
    'deaths',
  ])
  assert.equal(data.states.filter((r) => r.player_id === 0).length, data.session.ticks)
  assert.ok(data.actions.some((r) => r.fire && r.buttons & 1))
  assert.ok(data.actions.some((r) => r.delta_yaw !== 0))
  assert.ok(data.actions.every((r) => Number.isInteger(r.buttons) && r.buttons < 16384))
  const hurt = data.events.filter((e) => e.event === 'player_hurt')
  assert.equal(hurt.length, 4)
  assert.deepEqual(
    hurt.map((e) => [e.attacker_id, e.player_id, e.hitgroup, e.dmg_health, e.health]),
    [
      [0, 1, 'head', 100, 0],
      [0, 1, 'body', 40, 60],
      [0, 1, 'body', 40, 20],
      [0, 1, 'body', 20, 0],
    ],
  )
  assert.ok(hurt.every((e) => e.weapon_id === 0 && e.player_x === 0 && e.player_z === 9))
  assert.equal(data.events.filter((e) => e.event === 'player_death').length, 2)
  assert.equal(data.events.filter((e) => e.event === 'player_spawn').length > 0, true)
  assert.equal(data.cameras.length, data.session.ticks)
  assert.equal(data.cameras[0].view.length, 16)
  assert.equal(data.cameras[0].projection.length, 16)
  assert.ok(JSON.stringify(data).length > 4000)
  assert.deepEqual(errors, [])
  console.log('PASS session recorder, action bitmask, hit events and camera matrices')
} finally {
  await b.close()
}
