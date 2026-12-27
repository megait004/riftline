import { box, group, mat, pack } from './mesh.js'
import { bevel, plate, joint, finish, rod } from './craft.js'

// RIFTLINE's dark 3D rifle, dimensioned for the existing left-hand and magazine pivots.
// The rigid metal, magazine and charging handle each draw as a single batch.
const shell = 0x33363c,
  blued = 0x22242a,
  rubber = 0x131519,
  edge = 0x585962,
  pin = 0x81848a
const amber = mat(0xffb335, true)
function frame(g) {
  // Upper and lower receiver, shallow rib where the receiver meets the handguard.
  plate(
    g,
    0,
    [
      [-0.254, -0.024],
      [-0.221, 0.023],
      [-0.185, 0.031],
      [0.084, 0.031],
      [0.135, 0.011],
      [0.15, -0.039],
      [0.076, -0.069],
      [-0.196, -0.062],
    ],
    0.068,
    shell,
    0.004,
  )
  bevel(g, 0, 0.03, -0.039, 0.063, 0.039, 0.283, shell, 0.01)
  bevel(g, 0, 0.048, -0.045, 0.036, 0.009, 0.221, blued, 0.003)
  plate(
    g,
    0,
    [
      [-0.216, -0.055],
      [-0.112, -0.111],
      [-0.025, -0.101],
      [0.006, -0.078],
      [0.091, -0.091],
      [0.103, -0.042],
    ],
    0.059,
    blued,
    0.003,
  )
  // Stock with a raised cheek rest, butt pad and inset supports.
  plate(
    g,
    0,
    [
      [0.105, 0.005],
      [0.173, 0.016],
      [0.202, 0.005],
      [0.371, -0.008],
      [0.397, -0.034],
      [0.397, -0.152],
      [0.358, -0.135],
      [0.252, -0.077],
      [0.113, -0.052],
    ],
    0.062,
    blued,
    0.005,
  )
  bevel(g, 0, 0.011, 0.24, 0.07, 0.033, 0.222, shell, 0.01)
  bevel(g, 0, -0.084, 0.393, 0.079, 0.151, 0.029, rubber, 0.006)
  // Grip, trigger and trigger guard.
  plate(
    g,
    0,
    [
      [0.024, -0.064],
      [0.104, -0.059],
      [0.08, -0.097],
      [0.14, -0.228],
      [0.071, -0.23],
      [0.054, -0.148],
    ],
    0.045,
    rubber,
    0.004,
  )
  joint(g, [0, -0.067, 0.003], [0, -0.1, -0.01], 0.009, 0.006, pin, 6)
  joint(g, [0, -0.116, -0.048], [0, -0.12, 0.048], 0.007, 0.006, blued, 6)
  joint(g, [0, -0.114, -0.047], [0, -0.076, -0.057], 0.006, 0.006, blued, 6)
  // Heat shield, gas tube, barrel and muzzle brake.
  rod(g, 0, 0, -0.456, 0.016, 0.291, blued, 12)
  rod(g, 0, 0.024, -0.339, 0.016, 0.243, edge, 10)
  bevel(g, 0, -0.009, -0.315, 0.066, 0.077, 0.213, blued, 0.008)
  bevel(g, 0, 0.019, -0.308, 0.059, 0.053, 0.203, shell, 0.007)
  for (const [z, d, r] of [
    [-0.428, 0.021, 0.031],
    [-0.455, 0.019, 0.023],
    [-0.51, 0.012, 0.022],
    [-0.584, 0.074, 0.024],
    [-0.62, 0.009, 0.026],
  ])
    rod(g, 0, 0, z, r, d, shell, 12)
  rod(g, 0, 0, -0.626, 0.017, 0.002, rubber, 12)
  for (let i = 0; i < 4; i++) rod(g, 0, 0, -0.56 - 0.013 * i, 0.0246, 0.006, rubber, 10)
  // Two narrow posts leave the center clear at full ADS.
  bevel(g, 0, 0.024, -0.465, 0.021, 0.051, 0.022, blued, 0.003)
  box(g, 0, 0.061, -0.462, 0.005, 0.027, 0.005, edge)
  box(g, 0, 0.074, -0.462, 0.005, 0.004, 0.005, amber)
  bevel(g, 0, 0.057, -0.133, 0.064, 0.015, 0.067, blued, 0.003)
  bevel(g, 0, 0.052, 0.041, 0.052, 0.014, 0.052, blued, 0.002)
  for (const s of [-1, 1]) {
    const side = (x, y, z, w, h, d, c) => box(g, s * x, y, z, w, h, d, c)
    plate(
      g,
      s * 0.035,
      [
        [-0.211, -0.028],
        [-0.166, 0.007],
        [0.042, 0.002],
        [0.105, -0.024],
        [0.087, -0.038],
        [-0.172, -0.048],
      ],
      0.005,
      blued,
      0.001,
    )
    side(0.039, -0.031, -0.072, 0.003, 0.003, 0.172, edge)
    for (const [z, y] of [
      [-0.191, -0.023],
      [-0.155, -0.039],
      [0.057, -0.012],
      [0.092, -0.027],
      [0.135, -0.028],
    ]) {
      joint(g, [0.036 * s, y, z], [0.041 * s, y, z], 0.005, 0.005, rubber, 8)
      side(0.041, y, z, 0.001, 0.0016, 0.006, edge)
    }
    for (let i = 0; i < 5; i++) side(0.032, 0.021, -0.25 - 0.031 * i, 0.006, 0.012, 0.019, rubber)
    for (let i = 0; i < 8; i++) side(0.034, -0.027, -0.231 - 0.022 * i, 0.004, 0.024, 0.008, shell)
    for (let i = 0; i < 9; i++) side(0.021, 0.04, -0.117 + 0.013 * i, 0.004, 0.009, 0.006, edge)
    joint(g, [s * 0.007, 0.04, -0.464], [s * 0.019, 0.077, -0.458], 0.006, 0.004, blued, 7)
    bevel(g, s * 0.019, 0.069, -0.121, 0.013, 0.019, 0.024, blued, 0.002)
    side(0.019, 0.071, -0.108, 0.004, 0.006, 0.002, amber)
    joint(g, [s * 0.019, 0.049, 0.022], [s * 0.006, 0.06, 0.022], 0.003, 0.003, amber, 5)
    side(0.032, -0.03, 0.244, 0.003, 0.019, 0.141, shell)
  }
  for (let i = 0; i < 4; i++) box(g, 0, 0.052, -0.044 + i * 0.014, 0.032, 0.004, 0.005, edge)
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 3; i++) box(g, 0.034 * sign, 0.021, -0.18 + i * 0.029, 0.005, 0.01, 0.017, rubber)
    plate(
      g,
      0.035 * sign,
      [
        [0.038, 0.018],
        [0.055, 0.018],
        [0.046, 0.003],
      ],
      0.003,
      amber,
      0,
    )
  }
  bevel(g, -0.037, 0.008, -0.076, 0.006, 0.024, 0.108, rubber, 0.002)
  bevel(g, 0.037, 0.01, -0.079, 0.007, 0.025, 0.113, edge, 0.002)
  finish(g)
}
function magazine(g) {
  const outline = [
    [-0.044, 0.094],
    [0.047, 0.094],
    [0.048, 0.019],
    [0.035, -0.067],
    [0.003, -0.154],
    [-0.094, -0.129],
    [-0.06, -0.051],
    [-0.046, 0.024],
  ]
  plate(g, 0, outline, 0.048, blued, 0.003)
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const z = -0.026 + i * 0.024
      plate(
        g,
        sign * 0.026,
        [
          [z, 0.056],
          [z + 0.011, 0.056],
          [z + 0.005, -0.03],
          [z - 0.024, -0.12],
          [z - 0.036, -0.117],
          [z - 0.009, -0.029],
        ],
        0.004,
        shell,
        0.001,
      )
    }
  }
  bevel(g, 0, -0.14, -0.046, 0.064, 0.019, 0.108, rubber, 0.003).rotation.x = 0.265
  for (let i = 0; i < 2; i++) rod(g, i ? 0.009 : -0.009, 0.097, 0, 0.009, 0.072, 0xbc8d4f, 8)
  finish(g)
}
let template
export function carbon(frameParent, magParent, boltParent) {
  if (!template) {
    const body = group(),
      mag = group(),
      slide = group()
    frame(body)
    magazine(mag)
    bevel(slide, -0.039, 0.009, -0.084, 0.01, 0.02, 0.086, shell, 0.003)
    joint(slide, [-0.038, 0.008, -0.06], [-0.068, 0.015, -0.06], 0.008, 0.01, edge, 8)
    finish(slide)
    template = [body, mag, slide]
  }
  return [frameParent, magParent, boltParent].map((parent, i) => {
    const part = template[i].clone()
    parent.add(part)
    return part
  })
}
let remote
export function remoteCarbon(parent) {
  if (!remote) {
    remote = group()
    box(remote, 0, 0, -0.12, 0.069, 0.089, 0.59, shell)
    rod(remote, 0, 0, -0.51, 0.019, 0.23, blued, 7)
    box(remote, 0, -0.033, 0.263, 0.065, 0.086, 0.26, blued)
    box(remote, 0, -0.156, -0.105, 0.047, 0.23, 0.1, blued).rotation.x = 0.18
    box(remote, 0, -0.118, 0.08, 0.047, 0.165, 0.069, rubber).rotation.x = -0.24
    pack(remote, false, false)
  }
  const gun = remote.clone()
  parent.add(gun)
  return gun
}
