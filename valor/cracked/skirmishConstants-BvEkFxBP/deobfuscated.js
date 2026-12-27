var e = `skirmish-gen-v7`;
var t = `arena2-gen-v3`;
var n = {
  balcony: {
    heightM: {
      min: 1.25,
      max: 2
    },
    depthM: {
      min: 3.5,
      max: 4.5
    }
  },
  bazaar: {
    leanChance: 1,
    preferDepth: true,
    leanM: [-1.75, -1.5, -1.25, -1, -0.75, 0.75, 1, 1.25, 1.5, 1.75]
  }
};
var r = 1000 / 120;
var i = 6.75;
var a = 0.52;
var o = 0.34;
var s = 0.5;
var c = {
  release: [{
    ratio: 0.61,
    ms: 65
  }, {
    ratio: 0.25,
    ms: 110
  }, {
    ratio: 0,
    ms: 170
  }],
  counter: [{
    ratio: 0.61,
    ms: s * 55
  }, {
    ratio: 0.25,
    ms: s * 104
  }, {
    ratio: 0,
    ms: s * 160
  }]
};
var l = 0.275;
var u = 0.3;
var d = {
  strideM: 3.4,
  firstContactM: 0.35,
  rearmIdleMs: 250,
  audibleSpeedRatio: 0.61
};
var f = {
  xAmp: 0.018,
  yAmp: 0.012,
  strafeRollDeg: 2,
  contactDownMs: 30,
  contactRecoverMs: 150
};
var p = 0.85;
var m = 1.6;
var h = 1.15;
var g = {
  halfW: 4.5,
  halfD: 2
};
var _ = {
  halfW: 5,
  halfD: 2.5
};
var v = {
  perFlankMax: 2,
  extraInnerM: {
    min: 2.25,
    max: 2.75
  },
  extraScan: 60,
  extraChecks: 4
};
var y = {
  tallHeightM: {
    min: 2.25,
    max: 3
  },
  lowHeightM: {
    min: 1.25,
    max: 1.5
  },
  crouchCoverHeightM: 1.75,
  playerTallM: 2.5,
  playerLowM: 1.5
};
var b = {
  archetype: 80,
  classic: 80
};
var x = {
  halfW: 1.5,
  halfD: 0.5
};
var S = 0.3;
var C = 0.3;
var w = {
  vandal: {
    moveMaxDeg: 6,
    walkMoveDeg: 3,
    crouchMoveDeg: 0.4,
    bloomPerShotDeg: 0.35,
    bloomStartIndex: 2,
    bloomMaxDeg: 3,
    recoveryMs: 380,
    crouchMult: 0.85,
    fireMode: `auto`
  },
  phantom: {
    moveMaxDeg: 6,
    walkMoveDeg: 3,
    crouchMoveDeg: 0.35,
    bloomPerShotDeg: 0.3,
    bloomStartIndex: 3,
    bloomMaxDeg: 3,
    recoveryMs: 380,
    crouchMult: 0.85,
    fireMode: `auto`
  },
  ghost: {
    moveMaxDeg: 2.3,
    walkMoveDeg: 1.1,
    crouchMoveDeg: 0.5,
    bloomPerShotDeg: 0.45,
    bloomStartIndex: 0,
    bloomMaxDeg: 3,
    recoveryMs: 380,
    crouchMult: 0.85,
    fireMode: `semi`
  }
};
var T = 1.8;
var E = {
  vandal: {
    patternPitchDeg: [0.6, 0.22, 0.4, 0.65, 0.65, 0.78, 0.74, 0.45],
    tailPitchDeg: 0.02,
    pitchCeilingDeg: 4.6,
    tailYawDeg: 0.55,
    yawBoundDeg: 2.2,
    yawCenterPull: 0.25,
    yawWave: {
      startIndex: 5,
      rampShots: 7,
      levelDeg: 1.6,
      holdShots: 4,
      swingShots: 3
    },
    recoveryDelay: {
      intervals: 1,
      ms: 0
    },
    recoveryTauMs: 100
  },
  phantom: {
    patternPitchDeg: [0.12, 0.18, 0.28, 0.38, 0.44, 0.44, 0.42, 0.38],
    tailPitchDeg: 0.1,
    pitchCeilingDeg: 3.2,
    tailYawDeg: 0.45,
    yawBoundDeg: 1.8,
    yawCenterPull: 0.25,
    recoveryDelay: {
      intervals: 1,
      ms: 0
    },
    recoveryTauMs: 100
  },
  ghost: {
    patternPitchDeg: [0.55],
    tailPitchDeg: 0.55,
    pitchCeilingDeg: 2.2,
    tailYawDeg: 0.2,
    yawBoundDeg: 0.6,
    yawCenterPull: 0.25,
    recoveryDelay: {
      intervals: 0,
      ms: 50
    },
    recoveryTauMs: 80
  }
};
var D = 0.05;
var O = 5.5;
var k = 0.6;
var A = {
  standard: {
    baseMs: 1600,
    floorMs: 420
  },
  swinger: {
    baseMs: 1100,
    floorMs: 320
  },
  armored: {
    baseMs: 3200,
    floorMs: 1500
  },
  tracker: {
    baseMs: 3600,
    floorMs: 1700
  }
};
var j = 0.9;
var M = 1.5;
var N = 0.61;
var P = 0.8;
var F = 0.6;
var I = {
  auto: 2.2,
  semi: 2.5
};
var L = {
  standard: 100,
  swinger: 100
};
var R = {
  base: 6,
  max: 9
};
var z = {
  stepOutL1: 2.5,
  peek: 4.2,
  swing: 5.4,
  strafe: 4,
  retreat: 3.6
};
var ee = {
  min: 1000,
  max: 3000
};
var B = {
  min: 250,
  max: 600
};
var V = {
  enterMs: 150,
  reaction: {
    baseMs: 450,
    floorMs: 200,
    decay: 0.93
  },
  repositionAfter: {
    baseMs: 3000,
    floorMs: 1800,
    decay: 0.95
  },
  relocate: {
    speedMps: 5.4,
    minMs: 700,
    maxMs: 1800
  },
  relocateTriggerCap: 0.5,
  retryMs: 250,
  laneConflictM: 0.6,
  gunLowerMs: 150
};
var H = Math.sqrt(3) / 2;
var U = {
  fromLevel: {
    bait: 8,
    flush: 11
  },
  maxPlaysPerLevel: 1,
  baitSwingChance: 0.5,
  baitExtraJiggleFromLevel: 16,
  baitExtraJiggleChance: 0.5,
  signalLead: {
    baseMs: 700,
    decay: 0.95,
    floorMs: 400,
    fromLevel: 8
  },
  tradeLeadMs: 900,
  stagingMaxMs: 3000,
  baitTriggerCap: 0.6,
  baitFinalTriggerCap: 0.5,
  baitFollowGapMs: 600,
  angleCos: {
    min: 0,
    max: H
  },
  flushAfterMs: 1200,
  pocketNearM: 0.5,
  flushLead: {
    baseMs: 800,
    decay: 0.95,
    floorMs: 500,
    fromLevel: 11
  },
  anchorReactionMinMs: 320,
  anchorSetupMaxMs: 2500,
  anchorHoldMaxMs: 4000,
  anchorReleaseAfterFlushMs: 1500,
  flushEvalMax: 3,
  flushRetryMs: 1000,
  flushResolveExposedMs: 600,
  pocketLeaveM: 0.5,
  pocketScanStepM: 0.25,
  pocketTallMinY: 2
};
var W = {
  nearMissM: 0.6,
  repeekTriggerCap: 0.5,
  maxFlinchesPerBot: 2,
  flinchCommittedFromLevel: 3,
  flinchSoftUntilLevel: 2,
  flinchSoftTriggerBelow: 0.5,
  feintFromLevel: 3,
  feintLead: {
    baseMs: 700,
    decay: 0.95,
    floorMs: 450,
    fromLevel: 3
  },
  feintChance: 0.35,
  feintScan: {
    stepT: 0.05,
    refineSteps: 6
  },
  angleSplitFromLevel: 5,
  angleSplitMinCos: H
};
var G = 1200;
var K = {
  baseMs: 900,
  floorMs: 250
};
var q = 2500;
var J = 1500;
var Y = {
  min: 8,
  earlyMax: 16,
  fullFromLevel: 8,
  max: 28
};
var X = {
  gridM: 0.25,
  zoneClearanceM: 0.6,
  boundaryBehindM: 6,
  boundaryHeightM: 3,
  tallHeightM: {
    min: 2,
    max: 3
  },
  lowHeightM: {
    min: 1,
    max: 1.25
  },
  minGapM: 0.5,
  botRadiusM: 0.35,
  hiddenBehindM: 0.6,
  hiddenInsetM: 0.5,
  edgePeekOutM: {
    min: 0.9,
    max: 2.5
  },
  wideSwingOutM: {
    min: 2.5,
    max: 4
  },
  attempts: 20,
  exposedCenterRatio: 0.6
};
var Z = {
  tall: {
    widthM: {
      min: 0.75,
      max: 1
    },
    depthM: {
      min: 1.25,
      max: 1.75
    },
    heightM: 2.25
  },
  low: {
    sizeM: {
      min: 0.75,
      max: 1.25
    },
    heightM: 1.25
  },
  secondLowChance: 0.5,
  innerM: {
    min: 3.75,
    max: 4.25
  },
  backClearM: 0,
  search: {
    flankScan: 30,
    tallScan: 20,
    checkBudget: 12,
    pairChecks: 4,
    secondChecks: 3
  }
};
var Q = {
  killBase: {
    standard: 100,
    swinger: 120,
    armored: 150,
    tracker: 150
  },
  headshotBonus: 50,
  speedBonusMax: 100,
  perLevel: 0.15,
  levelClearPerLevel: 250
};
var $ = {
  killBase: Q.killBase,
  headshotBonus: 50,
  speedBonusMax: 120,
  reactionFastMs: 250,
  reactionSlowMs: 900,
  oneTapBonus: 60,
  burstBonus: 25,
  burstMaxShots: 3,
  perLevel: 0.15,
  levelClearPerLevel: 250,
  vitalMax: 150,
  vitalPerLevel: 100,
  flawlessPerLevel: 50,
  disciplinePerLevel: 100,
  accuracyWeight: 0.6,
  accurateShotWeight: 0.4
};
var te = {
  fullLevel: 15,
  floor: 0.08,
  pressureBoost: 0.35,
  pressureDecayMs: 3000
};
var ne = {
  refM: 8,
  minGain: 0.18,
  rearGain: 0.7
};
var re = [`calm`, `night`, `storm`, `void`];
var ie = {
  calm: {
    fromLevel: 1,
    fogDensity: 0.004,
    light: {
      ambient: 1.35,
      key: 1.5,
      rim: 0.55
    },
    sky: {
      horizon: 1,
      nebula: 1,
      star: 1
    },
    laneGain: 1
  },
  night: {
    fromLevel: 5,
    fogDensity: 0.01,
    light: {
      ambient: 1.15,
      key: 1.3,
      rim: 0.7
    },
    sky: {
      horizon: 0.8,
      nebula: 1.3,
      star: 1.4
    },
    laneGain: 1.15
  },
  storm: {
    fromLevel: 10,
    fogDensity: 0.02,
    light: {
      ambient: 1.05,
      key: 1.1,
      rim: 0.85
    },
    sky: {
      horizon: 1.4,
      nebula: 1.6,
      star: 0.25
    },
    laneGain: 1.3
  },
  void: {
    fromLevel: 15,
    fogDensity: 0.012,
    light: {
      ambient: 0.95,
      key: 1.25,
      rim: 1
    },
    sky: {
      horizon: 1.8,
      nebula: 2,
      star: 0.6
    },
    laneGain: 1.6
  }
};
var ae = {
  fromProgress: 0.3,
  toProgress: 0.7,
  reducedSwitch: 0.5
};
var oe = 0.25;
var se = {
  boost: 0.35,
  flashMs: 250,
  peakMin: 0.6,
  firstMs: {
    min: 3000,
    max: 8000
  },
  gapMs: {
    min: 6000,
    max: 12000
  },
  thunderDelayMs: {
    min: 400,
    max: 1500
  }
};
var ce = {
  dyingMs: 400,
  standUpMs: 250,
  jiggleHideMs: {
    min: 300,
    max: 800
  },
  footstepMs: 330,
  footstepMinSpeedMps: 2
};
var le = {
  accelMps2: 53,
  decelMps2: 34
};
var ue = {
  min: 0.8,
  max: 2.4
};
var de = {
  strideBaseM: 0.35,
  stridePerMps: 0.07,
  strideMaxM: 0.75,
  fullGaitMps: 1.5
};
var fe = {
  armoredMaxDistanceM: 18,
  spawnStaggerMs: 500,
  pressureBurstStaggerMs: 150,
  crouchDuckFromLevel: 10,
  crouchDuckChance: 0.5,
  jiggles: {
    min: 1,
    max: 3
  },
  endlessFromLevel: 15,
  endlessTripleChance: 0.6,
  endlessExtraSpecialChance: 0.5
};
var pe = {
  maxLanes: 11,
  optionalPieceChance: 0.6,
  optionalPieceTries: 2,
  crouchCoverHeightM: 1.5,
  crouchExposedMinSamples: 2,
  hiddenJitterM: 0.1,
  openStrafeHalfM: {
    min: 1.5,
    max: 2
  },
  openInnerOutM: {
    min: 1.25,
    max: 3.5
  },
  exitBandMaxM: 1.25,
  peekLeanM: [-0.75, -0.5, -0.25, 0.25, 0.5, 0.75, 1],
  peekLeanChance: 0.35,
  insetStepsM: [0.5, 0.75, 1, 1.25, 1.5, 1.75],
  insetRotateMaxM: 1,
  crouchShiftStepsM: [0, 0.25, -0.25, 0.5, -0.5],
  protectPadM: 0.3,
  capBandM: 0.3,
  capRayM: 80,
  monotonicSteps: 8,
  monotonicTolerance: 1e-9,
  sampleReachM: 1,
  eyeGridStepM: 0.25,
  coverageMinCellM: 0.25,
  coverageMinEyeSpanM: 0.15,
  pocketCellM: 0.25,
  sideLaneMinZM: 1.5,
  arenaMarginM: 3.5,
  boundaryThicknessM: 0.5
};
var me = {
  capacity: 24,
  holdMs: 2500,
  lifeMs: 4000,
  sizeM: 0.05,
  perM: 0.0035,
  maxSizeM: 0.12,
  liftM: 0.004,
  darkness: 0.7,
  faceEpsM: 0.0001
};
export { I as $, K as A, q as B, m as C, p as D, V as E, M as F, Q as G, D as H, x as I, O as J, W as K, Z as L, G as M, N, me as O, P, ue as Q, u as R, h as S, e as T, F as U, E as V, T as W, r as X, k as Y, se as Z, U as _, n as a, J as at, fe as b, l as c, a as ct, i as d, g as dt, ee as et, de as f, S as ft, ce as g, z as h, b as i, re as it, pe as j, B as k, te as l, f as lt, le as m, v as n, ae as nt, $ as o, A as ot, L as p, C as pt, ne as q, t as r, oe as rt, _ as s, j as st, y as t, ie as tt, R as u, w as ut, o as v, X as w, Y as x, c as y, d as z };