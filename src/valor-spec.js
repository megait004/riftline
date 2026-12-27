// Weapon tuning extracted from app.valofy.win's shipped bundles:
//   clutchBody-3MNdlRaQ.js   -> Vr (clutchWeaponFiring.generated), wi, Hr
//   skirmishConstants-*.js   -> recoil patterns per weapon class
// Raw tables, line numbers and the way they were pulled out live in
// valor/WEAPONS.md, valor/derived/*.json, valor/js/all/, valor/cracked/.
// Angles are degrees, times are seconds, speeds are m/s.

export const BASE_RUN = 6.75
// Rifle recoil is multiplied by this while running (ghost is exempt upstream).
export const RECOIL_RUNNING = 1.8
// Recovery keeps this much recoil so it snaps to zero instead of creeping.
export const RECOIL_BIAS = 0.05

const row = (to, head, body, legs) => ({ to, head, body, legs })

export const gunSpec = {
  vandal: {
    fireRate: 9.75,
    mag: 25,
    reserve: 50,
    reload: 2.5,
    equip: [1, 0.6, 0.2],
    move: 0.8,
    firstShotDeg: 0.25,
    damage: [row(50, 160, 40, 34)],
    errorPower: 0.75,
  },
  phantom: {
    fireRate: 11,
    mag: 30,
    reserve: 60,
    reload: 2.5,
    equip: [1, 0.6, 0.2],
    move: 0.8,
    silenced: true,
    firstShotDeg: 0.2,
    damage: [row(20, 156, 39, 33.15), row(50, 140, 35, 29.75)],
    errorPower: 0.75,
  },
  ghost: {
    fireRate: 6.75,
    mag: 13,
    reserve: 39,
    reload: 1.5,
    equip: [0.75, 0.5, 0.2],
    move: 0.85,
    silenced: true,
    firstShotDeg: 0.3,
    damage: [row(30, 105, 30, 25.5), row(50, 87.5, 25, 21.25)],
    errorPower: 0.75,
  },
  sheriff: {
    fireRate: 4,
    mag: 6,
    reserve: 24,
    reload: 2.25,
    reloadLoad: 1.25,
    equip: [1, 0.6, 0.2],
    move: 0.8,
    firstShotDeg: 0.25,
    damage: [row(30, 159.5, 55, 46.75), row(null, 145, 50, 42.5)],
    errorPower: 0.75,
    cameraPitchFollow: 0.8,
    cameraYawFollow: 0.8,
    pitchPop: [8, 0],
  },
  operator: {
    fireRate: 0.6,
    mag: 5,
    reserve: 10,
    reload: 3.7,
    reloadLoad: 2,
    equip: [1.5, 0.9, 0.5],
    move: 0.76,
    firstShotDeg: 5,
    damage: [row(null, 255, 150, 120)],
    pitchPop: [3, 0],
  },
}

// Per-class recoil. `pattern` is degrees of pitch for each of the first shots,
// `tail` repeats afterwards, `ceiling` clamps the total rise.
export const recoilSpec = {
  vandal: {
    pattern: [0.6, 0.22, 0.4, 0.65, 0.65, 0.78, 0.74, 0.45],
    tail: 0.02,
    ceiling: 4.6,
    yawWave: { start: 5, ramp: 7, level: 1.6, hold: 4, swing: 3 },
    yawBound: 2.2,
    yawCenterPull: 0.25,
    tailYaw: 0.55,
    recoveryDelay: { intervals: 1, ms: 0 },
    recoveryTau: 0.1,
  },
  phantom: {
    pattern: [0.12, 0.18, 0.28, 0.38, 0.44, 0.44, 0.42, 0.38],
    tail: 0.1,
    ceiling: 3.2,
    yawBound: 1.8,
    yawCenterPull: 0.25,
    tailYaw: 0.45,
    recoveryDelay: { intervals: 1, ms: 0 },
    recoveryTau: 0.1,
  },
  ghost: {
    pattern: [0.55],
    tail: 0.55,
    ceiling: 2.2,
    yawBound: 0.6,
    yawCenterPull: 0.25,
    tailYaw: 0.2,
    recoveryDelay: { intervals: 0, ms: 0.05 },
    recoveryTau: 0.08,
  },
}

// First-person framing: offset the rig so the sight sits on the eye, then
// interpolate the field of view toward `fov` while aiming.
export const adsFraming = {
  headhunter: { x: 0, y: 0.033, z: 0, pitchDeg: 0, fov: 43, sightDistance: 0.3182 },
  tourdeforce: { x: 0.0001, y: -0.0012, z: 0, pitchDeg: 0, fov: 5, sightDistance: 0.3207 },
}

export const specFor = (name) => gunSpec[name] ?? null
export const recoilFor = (name) => recoilSpec[name] ?? recoilSpec.vandal
