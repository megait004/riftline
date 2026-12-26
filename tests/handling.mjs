import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const browser = await chromium.launch({
  channel: process.env.RIFT_BROWSER || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => {
    console.log(e)
    errors.push(e.message)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  const image = (name) => page.screenshot({ path: 'test-results/' + name + '.png' })
  const run = (fn) => page.evaluate(fn)
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.requestPointerLock = () => new Promise(() => {})
  })
  await page.goto(pathToFileURL(resolve('test-results/simulation.html')).href)
  await page.click('[data-open="settings"]')
  await page.click('#settings [data-open="viewmodel"]')
  await page.waitForTimeout(650)
  await image('fitting')
  await page.click('[data-vm="compact"]')
  await page.click('[data-gun="1"]')
  await page.click('#vmMotion')
  await page.waitForTimeout(200)
  await image('compact')
  await page.click('#vmDone')
  await page.click('#close')
  await page.addInitScript(() => {
    window.requestAnimationFrame = () => 0
  })
  await page.reload()
  await run(() => document.getElementById('start').click())
  await page.waitForTimeout(550)
  await run(() => {
    window.g = window.inspectMatch().game
    window.advanceN = (n) => {
      for (let i = 0; i < n; i++) g.move(1 / 128)
    }
    window.click = (id) => document.getElementById(id).click()
  })
  assert.equal(await run(() => g.options.vmFov), 67)
  await page.keyboard.press('p')
  await run(() => {
    document.querySelector('#pause [data-open="viewmodel"]').click()
    document.querySelector('[data-gun="2"]').click()
    document.querySelector('[data-vm="standard"]').click()
    click('vmDone')
    click('resume')
  })
  assert.deepEqual(await run(() => [g.gun, g.options.vmFov, g.hands.fov]), [0, 58, 58])
  for (const gun of [0, 1]) {
    await page.evaluate((gun) => {
      g.action(gun ? 'Digit2' : 'Digit1')
      advanceN(95)
      g.action('KeyY')
      advanceN(gun ? 94 : 121)
      g.render()
    }, gun)
    await image('gun' + gun + 'a')
    await page.evaluate((gun) => {
      advanceN(gun ? 119 : 147)
      g.render()
    }, gun)
    await image('gun' + gun + 'b')
    assert.ok(await run(() => g.inspectGun > 0))
    assert.ok(
      await run(() => {
        const a = g.ammo[g.gun]
        const before = a.mag
        g.shoot()
        return !g.inspectGun && a.mag === before - 1
      }),
    )
  }
  const physics = await run(() => {
    g.start()
    g.keys.add('KeyD')
    advanceN(1)
    const first = g.speed
    advanceN(24)
    const cruise = g.speed
    g.keys.clear()
    let stop = 0
    while (g.speed > 0 && stop < 64) {
      advanceN(1)
      stop++
    }
    g.keys.add('KeyD')
    advanceN(24)
    g.keys.clear()
    g.keys.add('KeyA')
    let counter = 0
    while (g.velocity.x > 0 && counter < 64) {
      advanceN(1)
      counter++
    }
    g.keys.clear()
    advanceN(40)
    g.look(200, -60)
    advanceN(5)
    const peak = g.swayX
    advanceN(100)
    return { first, cruise, stop, counter, peak, settled: g.swayX }
  })
  console.log(physics)
  assert.ok(physics.first > 0 && physics.first < physics.cruise && Math.abs(physics.cruise - 5.65) < 0.001)
  assert.ok(physics.stop > 2 && physics.stop < 26 && physics.counter < physics.stop)
  assert.ok(physics.peak > 0.009 && physics.settled < 0.0001)
  const blind = await run(() => {
    g.start()
    g.action('KeyF')
    for (let i = 0; i < 127; i++) g.update(1 / 128)
    g.render()
    const result = [g.blind, +document.getElementById('dazzle').style.opacity]
    advanceN(290)
    g.render()
    result.push(g.blind, +document.getElementById('dazzle').style.opacity)
    g.nade.shell.position.set(0, 1.63, 20)
    g.nade.pop()
    result.push(g.blind)
    g.nade.shell.position.set(-6.7, 1.63, 7)
    g.nade.pop()
    result.push(g.blind)
    return result
  })
  console.log('flash', blind)
  assert.ok(blind[0] > 0.6)
  assert.deepEqual(blind.slice(1), [1, 0, 0, 0, 0])
  const checks = await run(() => {
    g.start()
    g.action('KeyY')
    g.zoom = true
    advanceN(90)
    g.pose()
    const normal = g.models[0].root.position.clone()
    Object.assign(g.options, { vmX: 6, vmY: 5, vmZ: -6, vmFov: 71 })
    g.pose()
    const centered =
      !g.inspectGun &&
      normal.distanceTo(g.models[0].root.position) < 0.00001 &&
      Math.abs(g.hands.fov - 58) < 0.001
    g.zoom = false
    advanceN(90)
    g.action('KeyY')
    g.ammo[0].mag = 10
    g.action('KeyR')
    const reload = g.reload > 0 && !g.inspectGun
    g.start()
    g.p.set(0, 1.63, 21.1)
    g.keys.add('KeyS')
    advanceN(100)
    const wall = g.speed < 0.01 && g.p.z < 23
    g.start()
    g.options.reduced = 1
    const log = []
    g.duel = { emit: (name, msg) => log.push([name, msg.hit]) }
    g.incoming = new g.nade.constructor(g)
    g.incoming.shell.position.set(0, 1.63, 13)
    g.incoming.pop()
    g.nade.hud()
    const flash = document.getElementById('dazzle')
    const dim = flash.classList.contains('dim') && +flash.style.opacity === 1 && g.blind > 1
    g.blind = 0
    g.nade.shell.position.set(0, 1.63, 13)
    g.nade.pop()
    const self = g.blind > 1
    g.duel = null
    return { centered, reload, wall, dim, self, log }
  })
  assert.deepEqual(checks, {
    centered: true,
    reload: true,
    wall: true,
    dim: true,
    self: true,
    log: [['flashed', true]],
  })
  assert.deepEqual(errors, [])
  console.log('PASS viewmodel, inspect, movement, ADS, self and incoming flash')
} finally {
  await browser.close()
}
