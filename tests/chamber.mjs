import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { abilityDamage, HEADHUNTER, TOUR } from '../src/abilities.js'
assert.deepEqual(
  [HEADHUNTER, TOUR].map((id) => ['head', 'body', 'leg'].map((p) => abilityDamage(id, p, 47))),
  [
    [159, 55, 46],
    [255, 150, 127],
  ],
)
const b = await chromium.launch({ headless: true, channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await b.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 170))
  })
  page.setDefaultTimeout(8000)
  await page.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (fn, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(fn, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await page.goto(pathToFileURL('test-results/simulation.html').href)
  await page.click('[data-agent="2"]')
  await page.click('#start')
  await page.waitForSelector('#hud:not([hidden])')
  const run = (f) => page.evaluate(f)
  await run(() => {
    window.g = inspectMatch().game
    window.k = g.power.kit
    window.step = (n) => {
      for (let i = 0; i < n; i++) g.update(1 / 128)
      g.render()
    }
    window.act = (key, n) => {
      g.action(key)
      step(n)
    }
    window.target = (x, z) => {
      const t = g.rivals[0]
      t.shield = 0
      t.pos.set(x, 1.63, z)
      t.m.root.position.set(x, 0, z)
      return t
    }
    step(65)
  })
  await page.waitForTimeout(400)
  assert.equal(await run(() => g.agent), 2)
  assert.equal(await run(() => g.power.stock.q), 8)
  assert.deepEqual(
    await run(() =>
      Array.from(document.querySelectorAll('#agentSkill button')).map((o) => o.getAttribute('aria-label')),
    ),
    ['Trademark', 'Headhunter', 'Rendezvous', 'Tour De Force'],
  )
  assert.ok(
    await run(() =>
      Array.from(document.querySelectorAll('#agentSkill img')).every((o) => o.naturalWidth > 0),
    ),
  )
  const handgun = await run(() => {
    act('KeyC', 132)
    const preview = k.ring.visible
    g.action('KeyQ')
    if (!preview || k.ring.visible) throw new Error('Placement preview persisted across weapon change')
    g.shoot()
    step(12)
    const early = g.power.stock.q
    step(28)
    const shot = g.stats.shots
    g.shoot()
    const cooldown = g.stats.shots
    g.power.action('AltFire')
    step(66)
    const zoom = g.camera.fov
    const hhScope = !document.getElementById('headhunterScope').hidden && +document.getElementById('headhunterScope').style.opacity > 0.9
    const t = target(0, 9)
    g.shoot()
    step(1)
    const kill = t.hp
    const ammo = g.power.stock.q
    g.action('Digit1')
    step(65)
    const stowed = k.active
    act('KeyQ', 40)
    const returned = g.power.stock.q
    step(1000)
    return {
      early,
      shot,
      cooldown,
      zoom,
      hhScope,
      kill,
      ammo,
      stowed,
      returned,
      recharged: g.power.stock.q,
      host: g.dm.me.special.rounds,
    }
  })
  console.log('Headhunter', handgun)
  assert.equal(handgun.early, 8)
  assert.equal(handgun.shot, 1)
  assert.equal(handgun.cooldown, 1)
  assert.ok(handgun.zoom > 39 && handgun.zoom < 44)
  assert.equal(handgun.hhScope, true)
  assert.equal(handgun.kill, 0)
  assert.equal(handgun.ammo, 6)
  assert.equal(handgun.stowed, 0)
  assert.equal(handgun.returned, 6)
  assert.equal(handgun.recharged, 7)
  assert.equal(handgun.host, 7)
  const tp = await run(() => {
    g.start()
    g.pitch = -0.31
    g.syncCamera()
    act('KeyE', 107)
    g.shoot()
    step(83)
    const z = k.anchor?.p.z
    g.p.z = -12
    g.action('KeyE')
    step(20)
    const refused = g.p.z
    g.p.z = 19
    g.action('KeyE')
    step(10)
    const before = g.p.z
    step(5)
    const after = g.p.z,
      blocked = k.lock
    act('KeyQ', 40)
    const fastDraw = k.active === 7 && !k.lock
    act('Digit1', 1)
    const protectedTime = k.lock
    step(123)
    return { z, refused, before, after, blocked, fastDraw, protectedTime, ready: g.power.stock.timers.e }
  })
  console.log('Rendezvous', tp)
  assert.ok(
    tp.z > 12 &&
      tp.z < 16 &&
      tp.refused === -12 &&
      tp.before === 19 &&
      tp.after === tp.z &&
      tp.blocked > 1 &&
      tp.fastDraw &&
      tp.protectedTime > 0.8 &&
      tp.ready > 49,
  )
  const trap = await run(() => {
    g.start()
    for (const p of g.rivals) p.shield = 100
    g.pitch = -0.36
    g.syncCamera()
    act('KeyC', 130)
    g.shoot()
    const t = target(0, 9.1)
    step(249)
    const armed = k.devices.size === 1 && !k.fields.length
    step(30)
    const tracked = k.devices.get('0:c')?.watch === t.id
    const smoke = g.power.zone('smoke', t.pos.clone(), 1.5)
    step(80)
    const lost = k.devices.get('0:c')?.watch === -1
    step(256)
    const slow = k.fields.length
    g.p.z = 12
    step(1)
    const inside = k.slow
    step(520)
    return { armed, tracked, lost, slow, inside, trap: k.devices.size, expired: k.fields.length }
  })
  console.log('Trademark', trap)
  assert.deepEqual(trap, { armed: true, tracked: true, lost: true, slow: 1, inside: 1, trap: 0, expired: 0 })
  const ult = await run(() => {
    g.start()
    g.power.stock.points = 0
    g.action('KeyX')
    const denied = k.active === 0
    g.power.stock.points = g.dm.me.stock.points = 20
    g.action('KeyX')
    const denied20 = k.active === 0
    g.power.stock.points = g.dm.me.stock.points = 21
    act('KeyX', 92)
    g.power.action('AltFire')
    step(45)
    const zoom1 = g.camera.fov
    const tourScope = !document.getElementById('tourScope').hidden && +document.getElementById('tourScope').style.opacity > 0.9
    act('KeyZ', 3)
    const zoom2 = g.camera.fov
    const t = target(0, 9)
    t.hp = 150
    g.pitch = -0.055
    g.syncCamera()
    g.shoot()
    step(3)
    const killed = t.hp === 0
    const slow = k.fields.length
    act('Digit3', 60)
    act('KeyX', 90)
    return {
      denied: denied && denied20,
      zoom1,
      tourScope,
      zoom2,
      killed,
      slow,
      left: k.tour,
      server: g.dm.me.special.tour,
      active: k.active,
    }
  })
  console.log('Tour De Force', ult)
  assert.ok(
    ult.denied &&
      ult.zoom1 > 20 &&
      ult.tourScope &&
      ult.zoom2 < 13 &&
      ult.killed &&
      ult.slow === 1 &&
      ult.left === 4 &&
      ult.server === 4 &&
      ult.active === 8,
  )
  const recalled = await run(() => {
    g.start()
    g.pitch = -0.35
    g.syncCamera()
    act('KeyC', 132)
    g.shoot()
    step(100)
    g.pitch = 1
    g.syncCamera()
    g.action('KeyG')
    step(12)
    const c = k.devices.size === 0 && g.power.stock.timers.c > 29
    act('KeyE', 129)
    g.shoot()
    step(120)
    const anchor = k.anchor
    const dir = anchor.p.clone().addScalar(0).setY(0.275).sub(g.p).normalize()
    const immune = !k.damage(g.p, dir, 30, 0, 1)
    const hit = k.damage(g.p, dir, 30, 1, 1)
    return [c, immune, hit, !k.anchor]
  })
  assert.deepEqual(recalled, [true, true, true, true])
  assert.deepEqual(errors, [])
  console.log(
    'PASS Chamber equipment, ammo, cooldown, line of sight, slow fields, recall, break and scoped shots',
  )
} finally {
  await b.close()
}
