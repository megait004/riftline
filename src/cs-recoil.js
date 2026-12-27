// CS:GO view-punch patterns in degrees, taken from the game's own recoil tables
// (akiver/cs-spray-patterns, generated from client.dll: seed + recoil angle and
// magnitude). M4A1-S and the Desert Eagle are deterministic; nothing here is
// random, so a burst always draws the same shape.
export const M4A1S = [
  [0.0, 0.0],
  [0.0619, 0.3056],
  [0.0439, 0.527],
  [-0.1438, 1.2026],
  [0.0862, 2.1029],
  [-0.2579, 3.24],
  [-0.428, 4.2712],
  [0.3178, 4.9193],
  [0.7238, 5.459],
  [1.6829, 5.5563],
  [1.3377, 6.0757],
  [0.4968, 6.2955],
  [-0.7671, 6.1828],
  [-1.7823, 5.9427],
  [-2.6981, 5.6997],
  [-2.632, 6.0963],
  [-2.1582, 6.3498],
  [-2.655, 6.2453],
  [-3.1832, 5.944],
  [-3.0002, 6.1525]
]

export const DEAGLE = [
  [0.0, 0.0],
  [-2.2107, 1.3771],
  [-0.1592, 4.5463],
  [1.1005, 6.0021],
  [-0.716, 6.195],
  [2.1414, 5.6489],
  [3.4665, 6.3204]
]

// Per-shot step of a cumulative pattern: the difference between this shot and
// the previous one, in radians.
export function step(pattern, index) {
  const now = pattern[Math.min(index, pattern.length - 1)]
  const before = index > 0 ? pattern[Math.min(index - 1, pattern.length - 1)] : [0, 0]
  const dx = now[0] - before[0] || 0
  const dy = now[1] - before[1] || 0
  return [(dx * Math.PI) / 180, (dy * Math.PI) / 180]
}
