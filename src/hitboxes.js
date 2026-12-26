// [part, height above feet, half width, half depth] for every traceable region.
export const regions = [
  ['head', 1.65, 0.169, 0.197],
  ['body', 1.169, 0.309, 0.29],
  ['leg', 0.435, 0.234, 0.44],
]
// Feet height and crouch squash of a player standing at eye height y.
export const stance = (y, crouch) =>
  crouch == null ? [y - 1.58, 1] : [y - 1.63 + 0.51 * crouch, 1 - 0.31 * crouch]
