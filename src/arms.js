import * as T from 'three'
import { V, group, tube, mesh, box } from './mesh.js'
import { finish, bevel, joint } from './craft.js'
const leather = 0x303442,
  seam = 0x151522,
  guard = 0x293650,
  edge = 0x738aa0,
  nail = 0x63768a
// Fingertips and nail caps are small even at maximum viewmodel zoom.
const tip = new T.SphereGeometry(1, 8, 5)
function oval(parent, x, y, z, w, h, d, color) {
  const m = mesh(parent, tip, color, x, y, z)
  m.scale.set(w, h, d)
  return m
}
// A continuous taper follows the finger joints. The nail sits on the distal bone.
function finger(digit, joints, thick, s, i) {
  const curve = new T.CatmullRomCurve3(joints.map((p) => V(...p)))
  const geo = new T.TubeGeometry(curve, 12, thick, 7, false)
  const p = geo.attributes.position,
    center = V(),
    pt = V()
  for (let k = 0; k < p.count; k++) {
    const t = Math.floor(k / (geo.parameters.radialSegments + 1)) / geo.parameters.tubularSegments
    curve.getPointAt(t, center)
    pt.fromBufferAttribute(p, k)
      .sub(center)
      .multiplyScalar(1.09 - 0.32 * t + 0.04 * Math.sin(5 * Math.PI * t))
      .add(center)
    p.setXYZ(k, pt.x, pt.y, pt.z)
  }
  geo.computeVertexNormals()
  mesh(digit, geo, leather, 0, 0, 0)
  oval(digit, ...joints.at(-1), thick * 0.8, thick * 0.8, thick * 0.8, 0xd8a07c)
  if (i || s < 0)
    oval(digit, -0.079 * s, -0.002, -0.019 + i * 0.001, 0.0028, 0.0065, 0.009, nail).rotation.y = 0.16 * s
  if (i === 1 || i === 3) {
    const ring = joint(
      digit,
      [0, 0, -0.009],
      [0, 0, -0.017],
      thick * 1.15,
      thick * 1.16,
      i === 1 ? seam : 0xffd592,
    )
    if (i === 1) oval(digit, 0.012 * s, 0, -0.012, 0.003, 0.004, 0.004, 0xa267f7)
  }
}
const right = V(1, 0, 0),
  up = V(0, 1, 0)
function glove(view, s) {
  const palm = group(view)
  // Every phalanx follows a closing arc. The right index rests on the trigger.
  // A single surface bridges the knuckles and wrist, avoiding separate palm pads.
  const rows = [
    [-0.076, 0.034, 0.032, s === 1 ? 0.045 : -0.038],
    [-0.057, 0.035, 0.034, s === 1 ? 0.038 : -0.022],
    [-0.034, 0.031, 0.04, s === 1 ? 0.019 : -0.005],
    [-0.006, 0.025, 0.042, 0.001],
    [0.016, 0.022, 0.041, 0.003],
    [0.035, 0.019, 0.037, 0.005],
    [0.046, 0.016, 0.028, 0.006],
    [0.052, 0.003, 0.008, 0.009],
  ]
  const points = [],
    tri = []
  for (let i = 0; i < rows.length; i++) {
    const [y, w, d, z] = rows[i]
    for (let j = 0; j < 22; j++) {
      const a = (j * Math.PI) / 11
      points.push(s * (0.041 - i * 0.00078) + w * Math.sin(a), y, z + d * Math.cos(a))
      if (i) {
        const a = (i - 1) * 22 + j,
          b = (i - 1) * 22 + ((j + 1) % 22)
        tri.push(a, b, a + 22, b, b + 22, a + 22)
      }
    }
  }
  const shape = new T.BufferGeometry()
  shape.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  shape.setIndex(tri)
  shape.computeVertexNormals()
  mesh(palm, shape, leather, 0, 0, 0)
  const fingers = [],
    opened = []
  for (let i = 0; i < 4; i++) {
    let y = 0.033 - i * 0.021
    const digit = group(palm, 0.035 * s, y, -0.01)
    const thick = 0.0117 - i * 0.00038
    const joints =
      i === 0 && s === 1
        ? [
            [0, 0, 0],
            [-0.006, 0.014, -0.031],
            [-0.018, 0.02, -0.057],
            [-0.035, 0.023, -0.062],
          ]
        : [
            [0, 0, 0],
            [0.001 * s, 0.001, -0.03 + i * 0.001],
            [-0.019 * s, 0, -0.044 + i * 0.001],
            [-0.049 * s, -0.001, -0.045 + i * 0.001],
            [-0.068 * s, -0.002, -0.035 + i * 0.001],
            [-0.071 * s, -0.003, -0.013 + i * 0.001],
          ]
    finger(digit, joints, thick, s, i)
    fingers.push(digit)
    const open = group(palm, 0.035 * s, y, -0.014)
    const len = [0.075, 0.085, 0.078, 0.065][i]
    const path = [
      [0, 0, 0],
      [0.001, (1.5 - i) * 0.004, -len * 0.39],
      [-0.013 * s, (1.5 - i) * 0.008, -len * 0.8],
      [-0.035 * s, (1.5 - i) * 0.01, -len],
    ]
    const arc = new T.CatmullRomCurve3(path.map((p) => V(...p)))
    const tubular = new T.TubeGeometry(arc, 8, thick * 0.88, 7, false)
    mesh(open, tubular, leather, 0, 0, 0)
    oval(open, ...path[3], 0.009, 0.009, 0.009, leather)
    oval(open, -0.026 * s, path[3][1], -len - 0.005, 0.008, 0.006, 0.003, nail).rotation.y = s * 0.48
    if (i === 1 || i === 3) joint(open, path[0], [0, 0, -0.009], thick, thick, i === 1 ? seam : 0xeec260)
    finish(open, true)
    opened.push(open)
    open.visible = false
  }
  const thumb = group(palm, 0.033 * s, -0.013, 0.029)
  if (s < 0) {
    // Support thumb lies along the left side of the handguard.
    const line = new T.CatmullRomCurve3([
      V(-0.014, -0.015, -0.012),
      V(-0.02, 0.021, -0.003),
      V(-0.012, 0.059, 0.005),
      V(-0.003, 0.09, 0.003),
    ])
    const geo = new T.TubeGeometry(line, 10, 0.016, 8, false),
      pt = geo.attributes.position
    for (let i = 0; i < pt.count; i++) {
      const t = Math.floor(i / (geo.parameters.radialSegments + 1)) / geo.parameters.tubularSegments,
        p = line.getPointAt(t)
      const v = V()
        .fromBufferAttribute(pt, i)
        .sub(p)
        .multiplyScalar(1.34 - 0.7 * t)
        .add(p)
      pt.setXYZ(i, v.x, v.y, v.z)
    }
    geo.computeVertexNormals()
    mesh(thumb, geo, leather, 0, 0, 0)
    oval(thumb, -0.003, 0.09, 0.003, 0.01, 0.011, 0.011, leather)
    oval(thumb, -0.013, 0.083, 0.008, 0.003, 0.011, 0.007, nail).rotation.z = -0.25
    joint(thumb, [-0.015, 0.038, 0.001], [-0.014, 0.047, 0.002], 0.018, 0.017, seam)
  } else {
    joint(thumb, [0, 0, 0], [-0.02 * s, 0.026, 0.023], 0.023, 0.016, leather)
    joint(thumb, [-0.02 * s, 0.026, 0.023], [-0.053 * s, 0.053, 0.016], 0.016, 0.014, leather)
    oval(thumb, -0.054 * s, 0.054, 0.016, 0.014, 0.015, 0.015, leather)
    oval(thumb, -0.015 * s, 0.019, 0.018, 0.02, 0.018, 0.018, leather)
    joint(thumb, [-0.026 * s, 0.032, 0.021], [-0.032 * s, 0.038, 0.02], 0.0166, 0.016, seam)
    joint(thumb, [-0.053, 0.053, 0.016], [-0.073, 0.061, -0.027], 0.016, 0.012, leather)
    oval(thumb, -0.073, 0.061, -0.027, 0.012, 0.012, 0.013, leather)
    oval(thumb, -0.084, 0.061, -0.023, 0.003, 0.009, 0.012, nail).rotation.y = 0.26
  }
  finish(thumb, true)
  finish(palm, true)
  const skin = new T.MeshPhongMaterial({ vertexColors: true, specular: 0x1a1115, shininess: 8 })
  palm.traverse((m) => {
    if (m.isMesh && m.material.isMeshPhongMaterial) m.material = skin
  })
  const wrist = group(palm, s * 0.045, -0.055, s === 1 ? 0.052 : -0.039)
  return { palm, wrist, fingers, opened, thumb, skin }
}
function forearm(view, s) {
  const base = group(view),
    sleeve = group(base)
  // Local Y runs from the elbow to the wrist. Keep wrist accessories rigid.
  const band = (a, b, r1, r2, c) => tube(sleeve, 0, (a + b) / 2, 0, r2, r1, b - a, c, 16)
  band(0, 0.36, 0.071, 0.067, guard)
  band(0.35, 0.74, 0.067, 0.051, guard)
  band(0.737, 0.862, 0.051, 0.045, seam)
  band(0.86, 0.982, 0.046, 0.037, guard)
  band(0.964, 1.028, 0.037, 0.031, leather)
  for (let k = 0; k < 4; k++)
    band(
      0.12 + k * 0.038,
      0.133 + k * 0.038,
      0.072 - 0.00042 * k,
      0.072 - 0.00042 * k,
      k === 1 ? 0x9681a7 : edge,
    )
  finish(sleeve, false)
  const cuff = group(view)
  tube(cuff, 0, -0.032, 0, 0.045, 0.052, 0.055, guard, 16)
  tube(cuff, 0, -0.071, 0, 0.051, 0.053, 0.023, seam, 16)
  for (const k of [-1, 1])
    tube(cuff, 0, -0.031 + k * 0.023, 0, 0.049 - k * 0.003, 0.049 - k * 0.003, 0.002, 0x828999, 16)
  for (let i = 0; i < 12; i++) {
    const stripe = group(cuff)
    stripe.rotation.y = (Math.PI * i) / 6
    box(stripe, 0, -0.071, 0.052, 0.009, 0.012, 0.002, edge)
  }
  bevel(cuff, 0, -0.031, 0.047, 0.04, 0.042, 0.007, edge, 0.003)
  bevel(cuff, 0, -0.031, 0.051, 0.036, 0.038, 0.004, guard, 0.001)
  for (let k of [-1, 1])
    bevel(cuff, 0, -0.031, 0.054, 0.002, 0.034, 0.002, seam, 0.0005).rotation.z = k * 0.65
  finish(cuff, false)
  return { base, sleeve, cuff, s }
}
const jointPos = V(),
  elbowPos = V(),
  wristAxis = V(),
  wristSide = V(),
  wristNormal = V(),
  outward = V(),
  cuffBasis = new T.Matrix4()
const elbowReach = V(0.64, -0.234, -0.15)
function follow(arm, wrist, open = false, reach = 0) {
  const p = wrist.getWorldPosition(jointPos)
  const elbow =
    arm.s < 0
      ? open
        ? elbowPos.set(-0.37, -0.39, -0.097)
        : elbowPos.set(0.028, -0.473, -0.137)
      : elbowPos.set(0.38, -0.43, -0.07)
  if (arm.s > 0 && reach) elbow.lerp(elbowReach, reach)
  const axis = wristAxis.subVectors(p, elbow)
  arm.base.position.copy(elbow)
  arm.sleeve.scale.y = axis.length()
  arm.base.quaternion.setFromUnitVectors(up, axis.normalize())
  arm.cuff.position.copy(p).addScaledVector(axis, -0.014)
  // The cuff's display faces the outside of the arm.
  const side = wristSide.crossVectors(axis, outward.set(-arm.s * 0.24, 1, 0.42)).normalize()
  arm.cuff.quaternion.setFromRotationMatrix(
    cuffBasis.makeBasis(side, axis, wristNormal.crossVectors(side, axis)),
  )
}
export function arms(view) {
  const left = glove(view, -1),
    rightHand = glove(view, 1)
  const la = forearm(view, -1),
    ra = forearm(view, 1)
  for (const h of [left, rightHand]) {
    h.charged = h.skin.clone()
    h.charged.emissive.setRGB(0.04, 0.49, 0.97)
  }
  const grasp = (m, pistol, travel, kick, rack, slide, power) => {
    rightHand.skin.emissive.setRGB(0, 0, 0)
    left.skin.emissive.setRGB(power * 0.53, power * 0.12, power * 0.76)
    const hand = left.palm,
      grip = rightHand.palm
    const world = (x, y, z) => m.root.localToWorld(V(x, y, z))
    for (let i = 0; i < 4; i++) {
      if (left.opened[i].children[0]?.material === left.charged) {
        for (const h of [left, rightHand])
          h.opened[i].traverse((o) => {
            if (o.isMesh) o.material = h.skin
          })
      }
      left.opened[i].rotation.y = rightHand.opened[i].rotation.y = 0
      left.opened[i].visible = !!(pistol && travel < 0.52)
      left.fingers[i].visible = !left.opened[i].visible
      rightHand.opened[i].visible = !!(pistol && i > 0 && m.loose > 0.48)
      rightHand.fingers[i].visible = !rightHand.opened[i].visible
    }
    grip.position.copy(
      pistol
        ? world(0.002, -0.109, 0.05)
        : m.sniper
          ? world(0.005, -0.174, 0.084)
          : world(0.005, -0.116, 0.071),
    )
    grip.quaternion.copy(m.root.quaternion).multiply(new T.Quaternion().setFromAxisAngle(right, -0.26))
    if (m.sniper) {
      const lift = Math.min(1, m.bolt.rotation.z / 0.96)
      const handle = m.bolt.localToWorld(V(0.045, -0.026, 0.003))
      grip.position.lerp(handle, lift)
      grip.quaternion.multiply(new T.Quaternion().setFromAxisAngle(right, -0.82 * lift))
    }
    rightHand.fingers[0].rotation.y = -0.29 * kick
    const rest = pistol
      ? world(-0.089, -0.146, 0.092)
      : m.sniper
        ? world(-0.01, -0.084, -0.38)
        : world(-0.006, -0.045, -0.302)
    if (pistol && m.withdraw) rest.lerp(V(-0.25, -0.48, -0.52), m.withdraw)
    const mag = pistol
      ? m.clip.getWorldPosition(V()).add(V(-0.06, -0.048, 0.038))
      : m.clip.localToWorld(V(-0.018, -0.045, 0))
    if (pistol && m.reachBarrel) mag.copy(world(-0.023, -0.003, -0.132))
    if (pistol && m.loading) {
      if (m.single) {
        mag.copy(m.body.localToWorld(V(-0.008, -0.026, 0.033).add(m.round)))
      } else if (m.loader.visible) mag.copy(m.loader.localToWorld(V(0, -0.008, 0.027)))
      else mag.copy(m.clip.localToWorld(V(0, -0.036, 0.215)))
    }
    const handle = pistol ? world(-0.042, -0.047, 0.072 + slide) : world(-0.036, 0.028, -0.125 + slide)
    hand.position.copy(rest).lerp(mag, travel).lerp(handle, rack)
    hand.position.addScaledVector(V(-0.062, -0.067, 0.024), Math.sin(travel * Math.PI) * (1 - rack))
    const tilt = pistol
      ? new T.Quaternion().setFromEuler(new T.Euler(0.082, -1.23, -0.23, 'YXZ'))
      : new T.Quaternion().setFromAxisAngle(right, -1.33)
    tilt.slerp(
      pistol ? new T.Quaternion().setFromAxisAngle(right, m.reachBarrel ? -0.35 : -0.48) : m.clip.quaternion,
      travel,
    )
    tilt.slerp(
      pistol
        ? new T.Quaternion().setFromEuler(new T.Euler(0.29, -1.23, 0.48, 'YXZ'))
        : new T.Quaternion().setFromAxisAngle(right, -1.6),
      rack,
    )
    hand.quaternion.copy(m.root.quaternion).multiply(tilt)
    const loose = Math.sin(travel * Math.PI) * 0.82 + Math.sin(rack * Math.PI) * 0.91
    for (let i = 0; i < 4; i++) left.fingers[i].rotation.y = -loose * (0.76 + i * 0.09)
    left.thumb.rotation.x = loose * 0.38 - 0.32 * travel - (pistol ? 1.18 * (1 - travel) : 0)
    left.thumb.rotation.z = pistol ? (1 - travel) * 0.45 : 0
    left.wrist.position.x = -0.045
    left.wrist.position.y = -0.072 + 0.017 * travel
    left.wrist.position.z = -0.038 + 0.012 * travel
    follow(la, left.wrist, pistol || !!m.dark)
    follow(ra, rightHand.wrist, false, pistol ? m.present : 0)
  }
  grasp.cast = (neon, sprint, cast, time, fire, ult, gesture, dash, lastHand) => {
    const cloud = !neon && gesture === 'KeyC'
    const crossing = !neon && gesture === 'KeyQ'
    const wall = neon && gesture === 'KeyC'
    const relay = neon && gesture === 'KeyQ'
    for (const [hand, arm, s] of [
      [left, la, -1],
      [rightHand, ra, 1],
    ]) {
      hand.thumb.rotation.set(0, 0, 0)
      const reach = neon && (ult || relay) && s === 1
      const phase = sprint ? Math.sin(time * 16) * s : 0
      const wave = cast ? Math.sin(Math.PI * cast) : 0
      const throwKnife = !neon && fire > 0 && s === lastHand ? Math.sin(Math.PI * Math.min(1, fire * 6)) : 0
      hand.skin.emissive.setRGB(0.003, neon ? 0.026 : 0.015, neon ? 0.072 : 0.024)
      for (let i = 0; i < 4; i++) {
        hand.opened[i].visible = !reach || i < 2
        hand.opened[i].rotation.y = 0.09 * s * i
        const material = neon ? hand.charged : hand.skin
        if (hand.opened[i].children[0]?.material !== material)
          hand.opened[i].traverse((o) => {
            if (o.isMesh) o.material = material
          })
        hand.fingers[i].visible = !hand.opened[i].visible
      }
      hand.palm.position.set(
        s * (reach ? 0.16 : 0.236 - 0.082 * throwKnife),
        reach ? -0.072 : neon && ult ? -0.35 : -0.142 + 0.105 * wave + 0.064 * phase + 0.075 * throwKnife,
        -0.476 - 0.1 * phase - 0.123 * throwKnife - 0.05 * wave,
      )
      hand.palm.rotation.set(
        reach ? 0.18 : 0.25 + wave * 0.78,
        s * (reach ? 0.25 : 0.38),
        s * (reach ? 1.1 : 0.92 - 0.47 * wave),
        'YXZ',
      )
      if (gesture === 'card') {
        hand.palm.position.set(s > 0 ? 0.189 : -0.2, s > 0 ? -0.154 - 0.105 * cast : -0.245, -0.432)
        hand.palm.rotation.set(0.39, s * 0.28, s * 1.09, 'YXZ')
      } else if (cloud) {
        hand.palm.position.set(s < 0 ? -0.132 : 0.32, s < 0 ? -0.049 : -0.36, -0.59)
        hand.palm.rotation.set(0.125, s * 0.54, s * 1.32, 'YXZ')
      } else if (crossing) {
        // Cross the forearms, then sweep both out of view on ascent.
        const t = 1 - cast,
          reach = T.MathUtils.smootherstep(t, 0, 0.18) - T.MathUtils.smootherstep(t, 0.21, 0.58)
        hand.palm.position.set(s * (0.31 - 0.52 * reach), -0.34 + 0.269 * reach, -0.49 + s * 0.046)
        hand.palm.rotation.set(0.04, s * 1.21, s * 1.44, 'YXZ')
      } else if (!neon && dash) {
        const t = Math.min(1, dash / 0.45)
        hand.palm.position.set(s * (0.48 - 0.265 * t), -0.128, -0.53)
        hand.palm.rotation.set(0.08, s * 1.24, s * 1.27, 'YXZ')
      } else if (wall) {
        hand.palm.position.set(s * (0.12 + 0.25 * wave), -0.207 + 0.222 * wave, -0.49)
        hand.palm.rotation.set(0.62 + wave * 0.93, s * 0.08, s * 0.33, 'YXZ')
      } else if (relay) {
        hand.palm.position.set(
          s > 0 ? 0.23 - 0.15 * wave : -0.19,
          s > 0 ? -0.125 + 0.101 * wave : -0.26,
          -0.5 - 0.125 * wave,
        )
        hand.palm.rotation.set(0.07, s * 0.5, s * 1.35, 'YXZ')
      } else if (!neon && ult) {
        const flip = cast * Math.PI * 2
        hand.palm.position.set(
          s * (0.191 - 0.138 * throwKnife + 0.028 * Math.sin(flip)),
          -0.159 + 0.133 * throwKnife + 0.109 * wave,
          -0.475 - 0.19 * throwKnife,
        )
        hand.palm.rotation.set(0.05 + 0.19 * wave, s * 0.53, s * (1.36 + flip), 'YXZ')
      }
      follow(arm, hand.wrist, true)
    }
  }
  return grasp
}
