// Frame measurements in Gaia-frames.csv. Recover the instantaneous impulse
// in radians from the pixels at a reference height of 720 and 72° vertical FOV.
// Shots 9–25 are a designed continuation beyond the longest measured burst.
const focal = 360 / Math.tan((36 * Math.PI) / 180)
const rifle = [
  [0.289, 6.899],
  [0.345, 6.843],
  [0.423, 7.901],
  [0.615, 7.665],
  [1.378, 7.75],
  [1.051, 9.365],
  [1.951, 10.209],
  [1.28, 8.76],
].map(([x, y]) => [Math.atan(x / focal), Math.atan(y / focal)])
const continuation = [
  [2.8, 9.1],
  [4.3, 9.5],
  [-3.6, 9.4],
  [-4.5, 9.2],
  [-5.9, 9.1],
  [-5, 8.6],
  [-4, 8.2],
  [3.5, 8],
  [4.8, 7.8],
  [5.3, 7.7],
  [4, 7.2],
  [3, 7.1],
  [-2.8, 6.7],
  [-4, 6.5],
  [-4.8, 6.2],
  [-4, 5.9],
  [-3, 5.7],
]
for (const [x, y] of continuation) rifle.push([Math.atan(x / focal), Math.atan(y / focal)])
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
const single = [[0, 1]]

export function spray(gun, index, recoil, spread, residual = 0) {
  if (gun === 0) return rifle[index % rifle.length]
  if (gun === 1) return residual > 0 ? sheriffRapid : sheriffKick
  const table = single
  const [side, up] = table[index % table.length]
  return [recoil * side * 2, recoil * up * (1 + spread)]
}
