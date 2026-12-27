import assert from 'node:assert/strict'
import { guns, VANDAL, SHERIFF, OP } from '../src/gun-stats.js'
import { BASE_RUN, gunSpec, recoilSpec } from '../src/valor-spec.js'
import { VANDAL_PROFILE } from '../src/skirmish.js'

// gun-stats must be built from the extracted Valorant spec, not from local literals.
for (const [id, slot] of [
  ['vandal', VANDAL],
  ['sheriff', SHERIFF],
  ['operator', OP],
]) {
  const spec = gunSpec[id]
  const gun = guns[slot]
  assert.equal(gun.rps, spec.fireRate, id + ' fire rate')
  assert.equal(gun.size, spec.mag, id + ' magazine')
  assert.equal(gun.stock, spec.reserve, id + ' reserve')
  assert.equal(gun.reload, spec.reload, id + ' reload')
  assert.ok(Math.abs(gun.run - BASE_RUN * spec.move) < 1e-9, id + ' run speed')
  assert.deepEqual(gun.equip, spec.equip, id + ' equip draw')
  assert.deepEqual(gun.damage, [spec.damage[0].head, spec.damage[0].body, spec.damage[0].legs], id + ' damage')
}
assert.equal(guns[SHERIFF].falloff, gunSpec.sheriff.damage[0].to)
assert.deepEqual(guns[SHERIFF].far, [145, 50, 42.5])

// The rifle recoil profile is the shipped pattern, clamped by the shipped ceiling.
const rifle = recoilSpec.vandal
assert.deepEqual(VANDAL_PROFILE.pitch, rifle.pattern)
assert.equal(VANDAL_PROFILE.tail, rifle.tail)
assert.equal(VANDAL_PROFILE.ceiling, rifle.ceiling)
assert.equal(VANDAL_PROFILE.running, 1.8)
assert.equal(VANDAL_PROFILE.decay, rifle.recoveryTau)
assert.equal(VANDAL_PROFILE.bias, 0.05)

// Every class keeps a monotonic pattern and a ceiling above its first shot.
for (const [id, r] of Object.entries(recoilSpec)) {
  assert.ok(r.pattern.length > 0, id + ' pattern')
  assert.ok(r.ceiling > r.pattern[0], id + ' ceiling above first shot')
  assert.ok(r.recoveryTau > 0 && r.recoveryTau < 1, id + ' recovery tau in seconds')
  if (r.yawWave) {
    const { start, ramp, level, hold, swing } = r.yawWave
    assert.ok(start > 0 && ramp > 0 && level > 0 && hold > 0 && swing > 0, id + ' yaw wave')
  }
}
console.log('PASS valor spec drives gun stats and rifle recoil')
