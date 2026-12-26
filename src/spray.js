// Held-fire camera kick as [side, up] multipliers of a gun's recoil, one entry
// per shot. The shape climbs, then swings right, left, right and left again, so
// the spray is learnable instead of random. Side is positive to the right.
const rifle = [
  [0, 1],
  [0, 1.45],
  [0.15, 1.6],
  [0.3, 1.7],
  [0.45, 1.75],
  [0.6, 1.7],
  [0.75, 1.6],
  [0.9, 1.5],
  [1.05, 1.4],
  [1.25, 1.3],
  [-1, 1.15],
  [-1.2, 1.05],
  [-1.35, 0.95],
  [-1.1, 0.9],
  [-0.9, 0.85],
  [0.85, 0.8],
  [1.05, 0.75],
  [1.2, 0.7],
  [0.95, 0.7],
  [0.75, 0.65],
  [-0.75, 0.6],
  [-0.95, 0.6],
  [-1.1, 0.55],
  [-0.85, 0.5],
  [-0.6, 0.45],
]
const handgun = [
  [0, 1],
  [0.25, 0.9],
  [-0.25, 0.85],
  [0.3, 0.8],
  [-0.3, 0.75],
  [0.35, 0.7],
]
const single = [[0, 1]]

export function spray(gun, index) {
  const table = gun === 0 ? rifle : gun === 1 ? handgun : single
  return table[index % table.length]
}
