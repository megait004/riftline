import { rifleImpulse } from './skirmish.js'
const focal = 360 / Math.tan((36 * Math.PI) / 180)
// Median background displacement after each of the three isolated shots
// from Sheriff-frames.csv. Values are 720p pixels, spaced 1/60 s apart.
const recovery = [
  34.68, 32.78, 30.88, 28.24, 26.39, 24.56, 22.74, 20.89, 18.12, 17.17, 14.47, 12.6, 10.81, 8.97, 7.2, 6.27,
  5.2, 4.32, 3.53, 2.68, 1.87, 1.1, 0.2, 0,
].map((px) => Math.atan(px / focal))
const sheriffKick = [0, recovery[0]]
// One extra pixel of rise while the hammer is being fanned. Calibrated
// against the second and third peaks at 20 and 21 source-frame intervals.
const sheriffRapid = [0, Math.atan((34.68 + 1.16) / focal)]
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
  if (gun === 0) return rifleImpulse(index, running, ads, residual)
  if (gun === 1) return residual > 0 ? sheriffRapid : sheriffKick
  return [0, recoil]
}
