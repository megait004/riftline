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
    const timer = window.setInterval
    window.setInterval = (f, ms, ...args) => (ms === 1000 / 128 ? 0 : timer(f, ms, ...args))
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
      advanceN(130)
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
  assert.ok(physics.first > 0 && physics.first < physics.cruise && Math.abs(physics.cruise - 5.4) < 0.001)
  assert.ok(physics.stop > 2 && physics.stop < 26 && physics.counter < physics.stop)
  assert.ok(physics.peak > 0.009 && physics.settled < 0.0001)
  const checks = await run(() => {
    g.start()
    g.action('KeyY')
    g.zoom = true
    advanceN(90)
    g.pose()
    const normal = g.models[0].root.position.clone()
    // Full ADS must put the rifle's sight line on the crosshair.
    const sight = g.p.clone().set(0, 0.09, -0.25).applyMatrix4(g.models[0].root.matrixWorld).project(g.hands)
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
    g.action('KeyE')
    advanceN(145)
    const prepared = g.power.window > 0
    g.action('KeyE')
    const active = g.dash > 0
    advanceN(64)
    g.render()
    return {
      centered,
      sight: [+sight.x.toFixed(3), +sight.y.toFixed(3)],
      reload,
      wall,
      prepared,
      active,
      calm: +document.getElementById('wind').style.opacity === 0,
    }
  })
  assert.deepEqual(checks, {
    centered: true,
    sight: [0.014, 0.041],
    reload: true,
    wall: true,
    prepared: true,
    active: true,
    calm: true,
  })
  assert.deepEqual(errors, [])
  console.log('PASS viewmodel, inspect, movement, ADS, Tailwind with reduced effects')
} finally {
  await browser.close()
}
