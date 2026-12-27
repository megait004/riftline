import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { Vector3 } from 'three'
import { throughCover, visible } from '../src/arena.js'
import {
  guns,
  OP,
  SHERIFF,
  interval,
  damageAt,
  timeToKill,
  spreadDegrees,
  drawTime,
} from '../src/gun-stats.js'

const V = (...p) => new Vector3(...p)
const origin = V(-2.95, 1.63, -11),
  ray = V(0, 0, -1)
const cover = (level, from = origin, len = 6) => throughCover(from, ray, len, { normal: V() }, level)
assert.ok(cover('medium').distance < 2)
assert.equal(cover('high').distance, 6)
assert.ok(cover('high').retained < 1)
assert.equal(cover('medium', V(4.43, 1.63, 15)).distance, 6)
assert.ok(cover('high', V(-8, 1.63, 16), 12).distance < 4)
assert.equal(visible(origin, V(-2.95, 1.63, -17)), false)
for (const [i, ads, values, penalty] of [
  [0, false, [0.25, 0.2125, 3.25, 2.7625], [0.4, 3, 6, 10]],
  [0, true, [0.1575, 0.114375, 3.6075, 3.046875], [0.4, 3, 6, 10]],
  [OP, false, [5, 4.5, 5, 4.5], [7.5, 10, 15, 15]],
  [OP, true, [0, 0, 0, 0], [7.5, 10, 15, 15]],
  [SHERIFF, false, [0.25, 0.19, 2.75, 2.06], [0.5, 1.2, 3, 7]],
]) {
  const st = { speed: 0, jump: 0, vy: 0, crouch: 0, keys: new Set(), spread: 0 }
  const spread = () => spreadDegrees(guns[i], st, ads)
  for (const [j, v] of values.entries()) {
    st.crouch = j % 2
    st.spread = Math.floor(j / 2)
    assert.ok(Math.abs(spread() - v) < 1e-8)
  }
  st.spread = 0
  st.speed = 10
  assert.equal(spread(), values[1] + penalty[0])
  st.crouch = 0
  st.keys.add('ShiftLeft')
  assert.equal(spread(), values[0] + penalty[1])
  st.keys.clear()
  assert.equal(spread(), values[0] + penalty[2])
  st.jump = 0.23
  assert.equal(spread(), values[0] + penalty[3])
}
for (const [i, dist, values] of [
  [0, 50, [160, 40, 34]],
  [3, 50, [255, 150, 120]],
  [1, 29.999, [159, 55, 46]],
  [1, 30, [145, 50, 42]],
]) {
  assert.deepEqual(
    ['head', 'body', 'leg'].map((part) => damageAt(guns[i], part, dist)),
    values,
  )
}
assert.deepEqual(
  [0, 1, 3].map((i) => [drawTime(i, 0, false), drawTime(i, 0, true), drawTime(i, 2, false)]),
  [
    [1, 0.6, 0.2],
    [1, 0.6, 0.2],
    [1.5, 0.9, 0.5],
  ],
)
for (const [i, ads, hp, d, bullets, seconds] of [
  [0, false, 150, 40, 4, 0.308],
  [0, true, 150, 34, 5, 0.456],
  [OP, false, 125, 120, 2, 1.667],
  [SHERIFF, false, 150, 145, 2, 0.25],
]) {
  const result = timeToKill(d, hp, 1 / interval(guns[i], ads))
  assert.equal(result.bullets, bullets)
  assert.equal(+result.seconds.toFixed(3), seconds)
}
console.log('PASS cover, all spread rows, damage, draw and TTK')
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0
    const timer = window.setInterval
    window.setInterval = (fn, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(fn, ms, ...args))
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await p.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  const run = (fn) => p.evaluate(fn)
  const img = (name) => p.screenshot({ path: 'test-results/' + name + '.png' })
  await run(() => {
    document.getElementById('start').click()
    window.g = inspectMatch().game
    window.ticks = (n) => {
      for (let i = 0; i < n; i++) g.update(1 / 128)
      g.render()
    }
    window.click = (id) => document.getElementById(id).click()
    for (const p of g.rivals) p.shield = 1000
    g.action('Digit2')
    ticks(128)
  })
  await p.waitForTimeout(420)
  await run(() => ticks(5))
  await img('sheriff-hip')
  await p.mouse.move(640, 360)
  await p.mouse.down()
  await run(() => ticks(136))
  await p.mouse.up()
  assert.deepEqual(await run(() => [g.ammo[1].mag, g.stats.shots]), [5, 1])
  await p.mouse.click(640, 360)
  await run(() => ticks(4))
  await img('sheriff-shot')
  await run(() => {
    g.action('KeyR')
    ticks(140)
  })
  await img('sheriff-reload')
  assert.ok(
    await run(
      () => g.models[1].west.body.visible && g.models[1].barrel.rotation.z > 1.7 && g.models[1].cases.visible,
    ),
  )
  await run(() => ticks(147))
  assert.equal(await run(() => g.ammo[1].mag), 4)
  await run(() => ticks(1))
  assert.deepEqual(await run(() => g.ammo[1]), { mag: 6, reserve: 22 })
  await p.keyboard.press('b')
  await run(() => click('statsToggle'))
  await img('sheriff-stats')
  await p.setViewportSize({ width: 390, height: 844 })
  await img('sheriff-stats-mobile')
  assert.ok(
    await run(() => {
      const d = document.getElementById('arsenal')
      return d.scrollWidth <= d.clientWidth + 1
    }),
  )
  await p.setViewportSize({ width: 1280, height: 720 })
  assert.match(await p.innerText('#gunSheet'), /145/)
  await run(() => {
    document.querySelector('[data-spec="0"]').click()
    click('switchStats')
  })
  assert.match(await p.innerText('#gunSheet'), /8,775/)
  await img('vandal-stats')
  await run(() => {
    document.querySelector('[data-spec="3"]').click()
    click('switchStats')
  })
  await img('operator-stats')
  await p.keyboard.press('b')
  for (const [id, ads, runSpeed, zoom] of [
    [0, false, 5.4, 1],
    [0, true, 4.104, 1.25],
    [1, true, 5.4, 1],
    [3, false, 5.13, 1],
    [3, true, 3.694, 2.5],
  ]) {
    const out = await p.evaluate(
      ([id, ads]) => {
        g.start()
        g.action('Digit' + (id + 1))
        if (id === 3) g.selectPrimary(3)
        ticks(210)
        g.zoom = ads
        g.keys.add('KeyW')
        ticks(110)
        return { speed: g.speed, fov: g.camera.fov }
      },
      [id, ads],
    )
    assert.ok(Math.abs(out.speed - runSpeed) < 1e-5)
    assert.ok(
      Math.abs(out.fov - (360 / Math.PI) * Math.atan((Math.tan((103 * Math.PI) / 360 / zoom) * 9) / 16)) <
        1e-4,
    )
  }
  const times = await run(() =>
    [false, true].map((ads) => {
      g.options.primary = 0
      g.start()
      for (const p of g.rivals) p.shield = 1000
      g.zoom = ads
      ticks(90)
      g.fire = true
      g.shoot()
      let count = 0
      while (g.ammo[0].mag && count < 512) {
        g.update(1 / 128)
        count++
      }
      return count
    }),
  )
  console.log('Vandal 25-shot intervals in ticks', times)
  assert.deepEqual(times, [Math.ceil((128 * 24) / 9.75), Math.ceil((128 * 24) / 8.775)])
  const hits = await run(() => {
    g.start()
    const dm = g.dm,
      p = g.rivals[0]
    g.rivals.slice(1).forEach((r) => (r.shield = 99))
    dm.me.shield = 0
    dm.handle(p, { op: 'equip', gun: 1, tick: 1 })
    const shoot = (t, dist) => {
      p.pos.set(0, 1.63, 19 - dist)
      g.hp = 100
      g.armor = 50
      dm.me.hp = 150
      dm.handle(p, { op: 'shot', tick: t, seen: dm.tick, gun: 1, dir: [0, 0, 1], from: p.pos.toArray() })
      return dm.me.hp
    }
    const results = [shoot(2, 35), shoot(130, 35), shoot(150, 35), shoot(162, 35)]
    for (let i = 0; i < 4; i++) shoot(194 + i * 32, 35)
    results.push(shoot(322, 35))
    dm.handle(p, { op: 'reload', tick: 323, gun: 1 })
    results.push(shoot(610, 35), shoot(611, 29))
    return results
  })
  console.log('Guest revolver vs host HP', hits)
  assert.deepEqual(hits, [150, 5, 150, 5, 150, 150, 0])
  assert.deepEqual(errors, [])
  console.log('PASS gun mode, equip, reload, movement, FOV, cadence and host validation')
} finally {
  await browser.close()
}
