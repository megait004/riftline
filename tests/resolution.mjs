import { Resolution } from '../src/resolution.js'
import assert from 'node:assert/strict'
const changes = []
const resolution = new Resolution({
  setDrawingBufferSize(w, h, r) {
    changes.push([w, h, r])
  },
})
let t = 0
const sample = (gpu, cpu = 6.9, dt = 17.3) => {
  t += 20 * dt
  resolution.sample({ scale: resolution.scale, time: t, gpu, cpu, dt })
  resolution.apply(t)
}
resolution.resize(1, 1920, 919, 1)
for (let i = 0; i < 10; i++) sample(13.78, 15)
assert.equal(resolution.scale, 1, 'CPU pressure alone should not resize')
for (let i = 0; i < 3; i++) sample(13.78)
assert.equal(resolution.scale, 1, 'ignore brief spikes')
sample(13.78)
assert.equal(resolution.scale, 0.84)
for (let i = 0; i < 20; i++) sample(9)
assert.equal(resolution.scale, 0.84)
for (let i = 0; i < 30; i++) sample(16)
assert.equal(resolution.scale, 0.76)
for (let i = 0; i < 80; i++) sample(4, 3, 12)
assert.equal(resolution.scale, 1)
assert.ok(changes.every(([w, h, r]) => w === 1920 && h === 919 && r <= 1))
for (const q of [0, 2]) {
  resolution.resize(q, 1920, 919, 1)
  for (let i = 0; i < 30; i++) sample(18)
  assert.equal(resolution.scale, 1)
}
resolution.resize(3, 1920, 919, 1)
for (let i = 0; i < 30; i++) sample(14)
assert.equal(resolution.scale, 0.72)
console.log('PASS sustained GPU pressure, floor, recovery, fixed modes')
