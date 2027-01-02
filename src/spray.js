import { pistolImpulse } from './skirmish.js'
import { step as engineStep } from './engine-recoil.js'
const focal = 360 / Math.tan((36 * Math.PI) / 180)
// Median background displacement after each of the three isolated shots
// from Sheriff-frames.csv. Values are 720p pixels, spaced 1/60 s apart.
const recovery = [
  34.68, 32.78, 30.88, 28.24, 26.39, 24.56, 22.74, 20.89, 18.12, 17.17, 14.47, 12.6, 10.81, 8.97, 7.2, 6.27,
  5.2, 4.32, 3.53, 2.68, 1.87, 1.1, 0.2, 0,
].map((px) => Math.atan(px / focal))
function recoilAt(frame) {
  const i = Math.floor(frame)
  if (i >= recovery.length - 1) return (-(frame - recovery.length + 1) * 0.85) / focal
  return recovery[i] + (recovery[i + 1] - recovery[i]) * (frame - i)
}
export function settleSheriff(kick, elapsed, dt, damping = 1) {
  if (kick <= 0) return 0
  const before = Math.max(0, elapsed - dt) * 60
  return Math.max(0, kick - (recoilAt(before) - recoilAt(elapsed * 60)) * damping)
}

export function spray(gun, index, recoil, spread, residual = 0, running = 0, ads = false) {
  // Vandal: hình giật thật của game, luỹ kế theo từng viên (engine-recoil.js).
  if (gun === 0) return engineStep(0, index + 1, ads)
  if (gun === 1) return pistolImpulse(index)
  return [0, recoil]
}
