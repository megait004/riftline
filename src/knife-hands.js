import * as T from 'three'
import { group, V, mesh, tube } from './mesh.js'
import { bevel, finish, oval } from './craft.js'
const leather = 0x33323a,
  panel = 0x4b4d57,
  dark = 0x13151d,
  trim = 0x606373,
  seam = 0x111217,
  amber = 0xffb53c
function cord(parent, points, r, c) {
  const curve = new T.CatmullRomCurve3(points.map((p) => V(...p)))
  return mesh(parent, new T.TubeGeometry(curve, points.length * 3, r, 9, false), c, 0, 0, 0)
}
// A series of cross sections, in millimetres from the wrist towards the knuckles.
function palm(g, rows) {
  const points = [],
    indices = [],
    segments = 20
  for (let j = 0; j < rows.length; j++) {
    const [x, y, z, ry, rz] = rows[j]
    for (let i = 0; i < segments; i++) {
      const a = (i * 2 * Math.PI) / segments
      const round = (n) => Math.sign(n) * Math.pow(Math.abs(n), 0.74)
      points.push(x, y + round(Math.sin(a)) * ry, z + round(Math.cos(a)) * rz)
      if (j) {
        const a = (j - 1) * segments + i,
          b = (j - 1) * segments + ((i + 1) % segments)
        indices.push(a, a + segments, b, b, a + segments, b + segments)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setIndex(indices)
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geo.computeVertexNormals()
  mesh(g, geo, leather, 0, 0, 0)
}
function strip(g, x, y, z, w, h, d, angle, color, r = 1.4) {
  const pad = bevel(g, x, y, z, w, h, d, color, r)
  pad.rotation.z = angle
  return pad
}
function rightPalm(parent) {
  const g = group(parent)
  // The right index passes through the ring at (0,0,0). The other fingers
  // attach to separate knuckles so they can release the grip during a spin.
  palm(g, [
    [5, 8, 29, 1, 2],
    [13, 9, 26, 19, 13],
    [29, 13, 24, 31, 20],
    [56, 12, 24, 43, 24],
    [87, 5, 26, 43, 22],
    [108, -8, 29, 38, 23],
    [124, -20, 33, 33, 23],
    [135, -21, 34, 26, 19],
  ])
  cord(
    g,
    [
      [34, 10, 34],
      [18, 17, 26],
      [4, 14, 16],
      [0, 0, 1],
      [6, -10, -14],
      [21, -11, -17],
    ],
    12.6,
    leather,
  )
  oval(g, 6, 14, 16, 13, 12, 11, panel)
  cord(
    g,
    [
      [42, -7, 20],
      [28, -15, 10],
      [14, -22, 4],
      [-6, -24, 8],
      [-14, -18, 12],
    ],
    12.7,
    leather,
  )
  oval(g, -14, -18, 12, 11.9, 11.5, 12, leather)
  cord(
    g,
    [
      [36, -15, 30],
      [59, -25, 36],
      [85, -30, 42],
      [105, -29, 46],
    ],
    1.2,
    seam,
  )
  strip(g, 76, 8, 47, 39, 54, 5, -0.21, panel, 2.4)
  strip(g, 76, 8, 49, 34, 47, 4, -0.21, 0x33353b)
  strip(g, 75, 9, 51, 29, 33, 2, -0.21, 0x454750, 0.8)
  for (let i = 0; i < 4; i++) strip(g, 103, -19 + i * 8, 51, 18, 2, 2, -0.4, trim, 0.65)
  for (let j = 0; j < 3; j++) {
    cord(
      g,
      [
        [9 + j * 2, 13 - j * 8, 31],
        [26 + j * 2, 16 - j * 8, 45],
        [50 + j * 2, 9 - j * 8, 48],
      ],
      1.35,
      seam,
    )
    cord(
      g,
      [
        [10 + j * 2, 15 - j * 8, 31],
        [27 + j * 2, 18 - j * 8, 45],
        [51 + j * 2, 11 - j * 8, 48],
      ],
      0.68,
      trim,
    )
  }
  strip(g, 34, 18, 47, 17, 6, 3, -1.03, amber)
  strip(g, 33, 17, 48, 9, 1.4, 2, -1.03, 0xffeb96, 0.4)
  finish(g, false)
  const fingers = []
  for (let i = 0; i < 3; i++) {
    const digit = group(parent, 31 + i * 23, 28 - i * i * 1.9, 19)
    const r = 12 - i * 0.65
    cord(
      digit,
      [
        [0, -6, 7],
        [0, 7, 2],
        [0, 12, -11],
        [0, 8, -27],
        [0, -11, -37],
        [0, -24, -31],
      ],
      r,
      leather,
    )
    oval(digit, 0, -24, -31, r, r, r, 0xd8a07c)
    strip(digit, 0, 4, 13, 19, 19, 8, 0, panel, 3)
    strip(digit, 0, 7, 17, 15, 2.2, 1.5, 0, trim, 0.6)
    strip(digit, 0, 15, 2, 14, 5, 6, 0, amber)
    finish(digit, false)
    fingers.push(digit)
  }
  return fingers
}
function leftPalm(parent) {
  const g = group(parent)
  palm(g, [
    [-60, -25, 10, 2, 1],
    [-50, -20, 10, 32, 25],
    [-23, -6, 5, 41, 25],
    [6, 3, -4, 43, 21],
    [26, 8, -10, 39, 18],
    [37, 9, -12, 30, 4],
  ])
  strip(g, -7, 2, 26, 55, 58, 7, 0.36, dark, 3)
  strip(g, -5, 4, 30, 49, 49, 5, 0.36, panel, 2)
  strip(g, -11, 1, 33, 9, 32, 2, 0.36, 0x30323b, 0.8)
  cord(
    g,
    [
      [-29, -19, 9],
      [0, -35, 9],
      [22, -50, 13],
      [43, -52, 18],
      [60, -45, 13],
    ],
    13.5,
    leather,
  )
  oval(g, 61, -45, 13, 12, 12, 12, panel)
  cord(
    g,
    [
      [7, -41, 19],
      [21, -52, 24],
      [40, -55, 29],
    ],
    1.65,
    amber,
  )
  for (let i = 0; i < 4; i++) {
    const len = [85, 92, 81, 66][i],
      y = -23 + i * 21,
      x = 19 - i * 1.7,
      z = 3 - i * 6
    const r = 10.7 - 0.55 * i
    cord(
      g,
      [
        [x, y, z],
        [x + len * 0.39, y + 10, z - 10],
        [x + len * 0.69, y + 14, z - 26],
        [x + len * 0.88, y + 12, z - 39],
        [x + len, y + 1, z - 48],
      ],
      r,
      leather,
    )
    oval(g, x + len, y + 4, z - 48, r, r, r, leather)
    strip(g, x + 9, y + 2, z + 8, 25, 15, 7, 0.29, panel, 3)
    strip(g, x + 10, y + 2, z + 12, 9, 4, 2, 0.29, amber, 0.8)
    if (!i)
      cord(
        g,
        [
          [x + 3, y - 9, z],
          [x + len * 0.42, y + 1, z - 10],
          [x + len * 0.7, y + 5, z - 26],
          [x + len * 0.9, y + 3, z - 40],
        ],
        1.35,
        amber,
      )
  }
  finish(g, true)
}
function sleeve(parent, left) {
  const arm = group(parent)
  const shaft = group(arm)
  tube(shaft, 0, -0.48, 0, 34, 59, 1.05, left ? 0x292838 : 0x3c4152, 24)
  finish(shaft, false)
  const cuff = group(arm)
  const band = (y, r, h, color) => tube(cuff, 0, y, 0, r, r + 1, h, color, 24)
  band(-7, 40, 49, leather)
  band(15, 39, 5, dark)
  band(-29, 42, 6, panel)
  for (let i = 0; i < 3; i++) band(-10 + i * 7, 41, 1.4, trim)
  if (left) {
    band(-91, 53, 115, 0x323646)
    band(-146, 54, 9, 0x1e202c)
    strip(cuff, 0, -83, 49, 72, 105, 14, 0, 0x484e61, 6)
    strip(cuff, 0, -84, 57, 62, 94, 5, 0, 0x60677e, 2)
    strip(cuff, 0, -77, 60, 45, 76, 3, 0, 0x3b4154)
    strip(cuff, 0, -61, 62, 11, 11, 3, 0.785, 0xffd67a)
    strip(cuff, 0, -102, 62, 2, 33, 2, 0, trim, 0.6)
  } else {
    strip(cuff, 1, -5, 39, 50, 31, 7, 0, dark, 3)
    strip(cuff, 1, -5, 43, 41, 24, 3, 0, panel)
    for (let j = 0; j < 6; j++) strip(cuff, -15 + 6 * j, -4, 45, 2, 17, 1, -0.38, trim, 0.45)
  }
  finish(cuff, true)
  const axis = V(),
    side = V(),
    front = V(),
    matrix = new T.Matrix4()
  return (p, elbow) => {
    arm.position.copy(p)
    axis.subVectors(p, elbow)
    shaft.scale.set(0.001, axis.length(), 0.001)
    cuff.scale.setScalar(0.001)
    axis.normalize()
    side.crossVectors(axis, front.set(0, 0, 1)).normalize()
    front.crossVectors(side, axis)
    arm.quaternion.setFromRotationMatrix(matrix.makeBasis(side, axis, front))
  }
}
export function knifeHands(parent) {
  const grip = group(parent),
    free = group(parent)
  grip.scale.setScalar(0.001)
  free.scale.setScalar(0.001)
  const fingers = rightPalm(grip)
  leftPalm(free)
  const left = sleeve(parent, true),
    right = sleeve(parent, false)
  const palmPoint = V(),
    elbow = V()
  return {
    grip,
    free,
    follow(open, swipe) {
      fingers.forEach((d, i) => (d.rotation.x = -open * (0.82 + i * 0.17)))
      grip.localToWorld(palmPoint.set(114, -16, 29))
      right(palmPoint, elbow.set(0.57, -0.25 + 0.16 * swipe, -0.19))
      free.localToWorld(palmPoint.set(-44, -20, 10))
      left(palmPoint, elbow.set(-0.51, -0.24, -0.17))
    },
  }
}
