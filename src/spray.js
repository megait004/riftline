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
const handgun = [
  [0, 1],
  [0.25, 0.9],
  [-0.25, 0.85],
  [0.3, 0.8],
  [-0.3, 0.75],
  [0.35, 0.7],
]
const single = [[0, 1]]

export function spray(gun, index, recoil, spread) {
  if (gun === 0) return rifle[index % rifle.length]
  const table = gun === 1 ? handgun : single
  const [side, up] = table[index % table.length]
  return [recoil * side * 2, recoil * up * (1 + spread)]
}
