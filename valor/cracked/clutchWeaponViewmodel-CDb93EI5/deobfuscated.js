import { d as e, l as t, o as n, s as r } from "./pose-BRSysWUq.js";
import { Z as i, rt as a } from "./skirmishConstants-BvEkFxBP.js";
import { r as o } from "./extensionTrace-mgb33kJf.js";
import { a as s } from "./mapGenerator-BAMvDpa3.js";
import { a as c, l, o as u } from "./weaponViewmodels-jSz2x8BN.js";
import { f as d } from "./adsState-C1LJWOtH.js";
import { r as f, t as p } from "./emoteInput-zNwp3GK-.js";
import { i as m, s as h } from "./graphicsProbe-XfuXNeA3.js";
import { T as g, c as _ } from "./performancePreferences-DxLTw3tt.js";
import { i as v, t as y } from "./adsHud-Cf1lR6n9.js";
import { t as b } from "./verifiedBytes-D89hwq7e.js";
import { a as x, i as S, n as C } from "./reaperTheme-DMXdPsKb.js";
import { $n as w, A as T, Bn as E, D, Dr as O, Dt as k, Er as A, Et as j, F as M, G as N, Gt as P, I as F, Jt as I, K as L, Nt as R, Or as z, Ot as ee, Q as B, R as V, St as te, U as H, Ut as ne, V as re, X as U, Xn as W, Xt as G, Y as K, Yn as ie, Z as ae, Zn as oe, a as se, ar as ce, c as le, cr as ue, d as q, et as de, f as fe, g as pe, gr as me, gt as he, h as J, hr as ge, ht as _e, ir as ve, j as ye, jt as Y, l as be, mt as xe, nr as Se, nt as Ce, qn as we, qt as Te, r as Ee, rn as De, sr as Oe, tr as ke, tt as X, u as Z, ur as Ae, v as je, vr as Me, wt as Ne, y as Q } from "./three.core-BEOJlgm4.js";
import { n as Pe, t as Fe } from "./three.module-C9INgAXA.js";
import { t as Ie } from "./verifiedAsset-CeWAnEZf.js";
import { s as Le, t as $ } from "./abilityData-B322CUuo.js";
import { n as Re, t as ze } from "./BufferGeometryUtils-BFroAd1k.js";
import { n as Be, t as Ve } from "./GLTFLoader-D3VjCNcd.js";
import { t as He } from "./RoomEnvironment-Cyi3Fhgg.js";
import { c as Ue, n as We, t as Ge, u as Ke } from "./workshopColors-CmJDzTyk.js";
import { S as qe, _ as Je, b as Ye, f as Xe, g as Ze, h as Qe, l as $e, m as et, p as tt, r as nt, t as rt, u as it, v as at, w as ot } from "./skirmishImpactMarkMesh-CqUCbMSx.js";
import { n as st, t as ct } from "./canvas2d-DOHjcGmN.js";
import { t as lt } from "./glowTexture-DjA2ReRi.js";
import { t as ut } from "./skirmishMannequinMesh-DdFmPOjD.js";
import { n as dt } from "./prefireStarVisual-DK4CVzNv.js";
import { n as ft, r as pt } from "./abilityFxAssets-CMI6O6cr.js";
import { n as mt, t as ht } from "./cascadeRuntime-xKuKZbB0.js";
import { a as gt, n as _t, t as vt } from "./reaperThemeShift-C2zfcK3a.js";
import { r as yt } from "./aimArmsSource-CvHmC4iT.js";
var bt = {
  schema: 1,
  note: `VAL-920: export-blood-fx.mjs uretir. Dosyalar sunucuda valorant-blood-fx/<dir>/ (git disi .valorant-maps/blood-fx/<dir>/). Ayrinti docs/BLOOD_FX.md.`,
  gameVersion: `VALORANT 13.09`,
  dir: `767b5a2acdbd`,
  pack: {
    file: `cascade.blood.json`,
    sha256: `5b3f355691f5650011f65dec0102d2981a76a9cf5beb6df346d77fac7a71cd8e`,
    bytes: 120423,
    systems: [`head`, `body`, `leg`, `headKill`, `bodyKill`, `legKill`, `head3p`, `body3p`, `leg3p`],
    emitters: 56
  },
  textures: {
    BlastImpact_4x4: {
      file: `tex_BlastImpact_4x4.png`,
      sha256: `7ceb3c56b2954ac52fee99c6c92ea5fb5558d46d65112221a9959cde9c2aea77`,
      bytes: 71911,
      width: 512,
      height: 512,
      srgb: true
    },
    BlastRadialB_4x4: {
      file: `tex_BlastRadialB_4x4.png`,
      sha256: `32b5a66483cf9a126dc29589061f143d9580937e00e693c0ce4476e45dc6a510`,
      bytes: 123811,
      width: 512,
      height: 512,
      srgb: true
    },
    BlastRadialBody_4x3: {
      file: `tex_BlastRadialBody_4x3.png`,
      sha256: `a6ca83688603f9dbf2839a71772e5a47d6e96c267f6eca24606d82297d1a805d`,
      bytes: 164898,
      width: 1024,
      height: 768,
      srgb: true
    },
    GlowA01_DIFF: {
      file: `tex_GlowA01_DIFF.png`,
      sha256: `5075885bbab9c615a9122a4601e0e4a7650c4c103e6498e0aef29a11a290602a`,
      bytes: 19355,
      width: 256,
      height: 256,
      srgb: true
    },
    HeadShotDirectional_8x1: {
      file: `tex_HeadShotDirectional_8x1.png`,
      sha256: `8cdd2aab915aeb7e586685f5eb4f42acfbf598ffe03e69e96ba6d86dca9194a9`,
      bytes: 169045,
      width: 1024,
      height: 512,
      srgb: true
    },
    ImpactBurst_4x2: {
      file: `tex_ImpactBurst_4x2.png`,
      sha256: `40e31f11cba990e27cd662fba67a1b7f5944f246a274a58587070567a787e9be`,
      bytes: 83091,
      width: 1024,
      height: 512,
      srgb: true
    },
    ImpactDroplets_2x2: {
      file: `tex_ImpactDroplets_2x2.png`,
      sha256: `596ce28f617a6074c0044c7d8e3a56a1cb601449711af2c1991d03a3b67398be`,
      bytes: 31137,
      width: 256,
      height: 256,
      srgb: true
    },
    ImpactPuff: {
      file: `tex_ImpactPuff.png`,
      sha256: `1aa3c2887683f641d6824d22f4e51010ecdddd0bc43c872777f738b8175f7d1e`,
      bytes: 44522,
      width: 256,
      height: 256,
      srgb: true
    },
    ImpactRadial_4x2: {
      file: `tex_ImpactRadial_4x2.png`,
      sha256: `7fb2ec1ea46d0dd6d0ea53f7cd1a16656970ec5f6948202a01d44d278e125c67`,
      bytes: 197265,
      width: 1024,
      height: 512,
      srgb: true
    },
    Impact_blur: {
      file: `tex_Impact_blur.png`,
      sha256: `309d12fef596353815d7d8c2a04b2114cc0fcfc9c9a079894a5552381137ac8c`,
      bytes: 90493,
      width: 512,
      height: 512,
      srgb: true
    },
    MistBlast_anim: {
      file: `tex_MistBlast_anim.png`,
      sha256: `d902de1f60a4e2f3338a5c66252da1d4dc0bf2da54eb7348db17b28fc7e33339`,
      bytes: 96112,
      width: 512,
      height: 512,
      srgb: true
    }
  },
  tint: {
    rgbLinear: [0.4797, 0.0097, 0.0169],
    source: `ImpactDroplets_2x2`
  },
  slots: {
    head: {
      system: `HeadShot`,
      curve: `HeadShotScaleDist_CURVE`,
      orientation: `Direction`
    },
    body: {
      system: `BodyShot`,
      curve: `BodyShotScaleDist_CURVE`,
      orientation: `Direction`
    },
    leg: {
      system: `LegShot`,
      curve: `LegShotScaleDist_CURVE`,
      orientation: `Direction`
    },
    headKill: {
      system: `HeadShot_Kill`,
      curve: `HeadShotScaleDist_CURVE`,
      orientation: `Direction`
    },
    bodyKill: {
      system: `BodyShot_Kill`,
      curve: `BodyShotScaleDist_CURVE`,
      orientation: `Direction`
    },
    legKill: {
      system: `LegShot_Kill`,
      curve: `LegShotScaleDist_CURVE`,
      orientation: `Direction`
    },
    head3p: {
      system: `HeadShot_3P`,
      curve: `HeadShotScaleDist_CURVE`,
      orientation: `Direction`
    },
    body3p: {
      system: `BodyShot_3P`,
      curve: `BodyShotScaleDist_CURVE`,
      orientation: `Direction`
    },
    leg3p: {
      system: `LegShot_3P`,
      curve: `BodyShotScaleDist_CURVE`,
      orientation: `Direction`
    }
  },
  curves: {
    HeadShotScaleDist_CURVE: [[0, 0.4, 0, 0, `Linear`], [10000, 0.8, 0, 0, `Linear`]],
    BodyShotScaleDist_CURVE: [[0, 0.2, 0, 0, `Linear`], [15000, 1.7, 0, 0, `Linear`]],
    LegShotScaleDist_CURVE: [[0, 0.35, 0, 0, `Linear`], [15000, 1.3, 0, 0, `Linear`]],
    Curve_HeadshotParticleScaleByNormalizedDamage: [[0, 0.5, 0, 0, `Cubic`], [1, 1, 0.2783767, 0.2783767, `Cubic`]]
  },
  damageScale: {
    curve: `Curve_HeadshotParticleScaleByNormalizedDamage`,
    featureToggle: 70,
    applied: false
  },
  splatter: {
    implemented: false,
    distanceCm: 500,
    decalCount: 9,
    sizeRangeCm: [40, 60],
    heightCm: 3.5,
    fadeInS: 0,
    fadeOutS: 2,
    lifeSpanS: -1,
    randomRotationDeg: 180,
    texture: `censored_splats`,
    frames: {
      EnvSplat_Decal_1: 0,
      EnvSplat_Decal_2: 1,
      EnvSplat_Decal_3: 2,
      EnvSplat_Decal_4: 3,
      EnvSplat_Decal_5: 4,
      EnvSplat_Decal_6: 5,
      EnvSplat_Decal_7: 6,
      EnvSplat_Decal_8: 7,
      EnvSplat_Decal_9: 8
    }
  },
  settings: {
    showBlood: {
      backing: `ShowBlood`,
      default: true,
      name: `Show Blood`,
      description: null,
      dependsOn: null
    },
    showBloodVisual: {
      backing: `ShowBloodVisual`,
      default: true,
      name: `Show Blood`,
      description: `Show blood in game.`,
      dependsOn: `SDA_Bool_MatureContentFilter`
    }
  },
  sources: {
    component: `Characters/_Core/FXC_CharacterImpact_Base`,
    systems: [`L10N/Mature/VFX/Character_Impacts/HeadShot`, `L10N/Mature/VFX/Character_Impacts/BodyShot`, `L10N/Mature/VFX/Character_Impacts/LegShot`, `L10N/Mature/VFX/Character_Impacts/HeadShot_Kill`, `L10N/Mature/VFX/Character_Impacts/BodyShot_Kill`, `L10N/Mature/VFX/Character_Impacts/LegShot_Kill`, `L10N/Mature/VFX/Character_Impacts/HeadShot_3P`, `L10N/Mature/VFX/Character_Impacts/BodyShot_3P`, `L10N/Mature/VFX/Character_Impacts/LegShot_3P`],
    settings: [`Settings/DataAssets/Bool/SDA_Bool_ShowBlood`, `Settings/DataAssets/Bool/SDA_Bool_ShowBloodVisual`]
  },
  interpretation: [`Kanli parcaciklar L10N/Mature altindaki ayni adli paketlerdir; yol degistirme yerel kodda [yorum].`, `Malzemeler derlenmis grafik: renk = doku x parcacik rengi (ColorOverLife) kabul edildi [yorum].`, `ScaleDistance egrisinin girdisi kameraya uzaklik (cm) kabul edildi; yerel AresHitImpactParticle [yorum].`, `Hasar olcegi (Curve_HeadshotParticleScaleByNormalizedDamage) yalniz oyun ozelligi 70 aciksa uygulanir; durumu bilinmiyor, 1 kabul edildi [yorum].`, `PivotOffset modulu derleyicide yok; parcaciklar merkezden cizilir [yorum].`],
  missing: []
};
var xt = [`head`, `body`, `leg`, `headKill`, `bodyKill`, `legKill`, `head3p`, `body3p`, `leg3p`];
var St = {
  dir: null,
  gameVersion: `VALORANT 13.09`,
  pack: null,
  textures: {},
  tint: [0.4797, 0.0097, 0.0169],
  slotCurves: {
    head: `HeadShotScaleDist_CURVE`,
    headKill: `HeadShotScaleDist_CURVE`,
    head3p: `HeadShotScaleDist_CURVE`,
    body: `BodyShotScaleDist_CURVE`,
    bodyKill: `BodyShotScaleDist_CURVE`,
    body3p: `BodyShotScaleDist_CURVE`,
    leg: `LegShotScaleDist_CURVE`,
    legKill: `LegShotScaleDist_CURVE`,
    leg3p: `BodyShotScaleDist_CURVE`
  },
  curves: {
    HeadShotScaleDist_CURVE: [[0, 0.4, 0, 0, `Linear`], [10000, 0.8, 0, 0, `Linear`]],
    BodyShotScaleDist_CURVE: [[0, 0.2, 0, 0, `Linear`], [15000, 1.7, 0, 0, `Linear`]],
    LegShotScaleDist_CURVE: [[0, 0.35, 0, 0, `Linear`], [15000, 1.3, 0, 0, `Linear`]]
  },
  maxLifeS: 2
};
function Ct(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var wt = /^[A-Za-z0-9_.-]+\.(png|json)$/;
var Tt = /^[0-9a-f]{64}$/;
function Et(e) {
  if (!Ct(e)) {
    return null;
  }
  let {
    file: t,
    sha256: n,
    bytes: r
  } = e;
  if (typeof t != `string` || !wt.test(t) || typeof n != `string` || !Tt.test(n) || typeof r != `number` || !Number.isInteger(r) || r <= 0 || r > 4194304) {
    return null;
  } else {
    return {
      file: t,
      sha256: n,
      bytes: r
    };
  }
}
function Dt(e) {
  if (!Array.isArray(e) || e.length === 0) {
    return null;
  }
  let t = [];
  for (let n of e) {
    if (!Array.isArray(n) || n.length < 2 || !n.slice(0, 2).every(e => typeof e == `number` && Number.isFinite(e))) {
      return null;
    }
    t.push([n[0], n[1], Number(n[2]) || 0, Number(n[3]) || 0, typeof n[4] == `string` ? n[4] : `Linear`]);
  }
  return t;
}
function Ot(e) {
  if (!Ct(e) || e.schema !== 1) {
    return null;
  }
  let t = typeof e.dir == `string` && /^[0-9a-f]{12}$/.test(e.dir) ? e.dir : null;
  if (!t) {
    return null;
  }
  let n = e.pack;
  let r = Et(n);
  if (!r || !Ct(n) || !Array.isArray(n.systems)) {
    return null;
  }
  let i = {};
  if (Ct(e.textures)) {
    for (let [t, n] of Object.entries(e.textures)) {
      let e = Et(n);
      if (!e || !Ct(n)) {
        continue;
      }
      let {
        width: r,
        height: a,
        srgb: o
      } = n;
      if (typeof r == `number` && typeof a == `number` && !(r <= 0) && !(a <= 0) && !(r > 4096) && !(a > 4096)) {
        i[t] = {
          ...e,
          width: r,
          height: a,
          srgb: o === true
        };
      }
    }
  }
  let a = Ct(e.tint) ? e.tint.rgbLinear : null;
  let o = Array.isArray(a) && a.length === 3 && a.every(e => typeof e == `number` && e >= 0 && e <= 1) ? [a[0], a[1], a[2]] : St.tint;
  let s = {};
  if (Ct(e.curves)) {
    for (let [t, n] of Object.entries(e.curves)) {
      let e = Dt(n);
      if (e) {
        s[t] = e;
      }
    }
  }
  let c = {
    ...St.slotCurves
  };
  if (Ct(e.slots)) {
    for (let t of xt) {
      let n = e.slots[t];
      if (Ct(n) && typeof n.curve == `string` && s[n.curve]) {
        c[t] = n.curve;
      }
    }
  }
  return {
    dir: t,
    gameVersion: typeof e.gameVersion == `string` ? e.gameVersion : St.gameVersion,
    pack: {
      ...r,
      systems: n.systems.filter(e => typeof e == `string`)
    },
    textures: i,
    tint: o,
    slotCurves: c,
    curves: {
      ...St.curves,
      ...s
    },
    maxLifeS: St.maxLifeS
  };
}
var kt = Ot(bt) ?? St;
function At(e, t, n) {
  let r = e === `head` ? `head` : e === `legs` ? `leg` : `body`;
  if (n === `third`) {
    return `${r}3p`;
  } else if (t) {
    return `${r}Kill`;
  } else {
    return r;
  }
}
function jt(e, t) {
  if (e.length === 0) {
    return 1;
  }
  if (t <= e[0][0]) {
    return e[0][1];
  }
  let n = e[e.length - 1];
  if (t >= n[0]) {
    return n[1];
  }
  for (let n = 0; n < e.length - 1; n += 1) {
    let r = e[n];
    let i = e[n + 1];
    if (t > i[0]) {
      continue;
    }
    let a = i[0] - r[0];
    if (a <= 0) {
      return i[1];
    }
    let o = (t - r[0]) / a;
    if (r[4] === `Constant`) {
      return r[1];
    }
    if (r[4] === `Cubic`) {
      let e = o * o;
      let t = e * o;
      return (t * 2 - e * 3 + 1) * r[1] + (t - e * 2 + o) * r[3] * a + (t * -2 + e * 3) * i[1] + (t - e) * i[2] * a;
    }
    return r[1] + (i[1] - r[1]) * o;
  }
  return n[1];
}
function Mt(e, t, n = kt) {
  let r = n.slotCurves[e];
  let i = r ? n.curves[r] : undefined;
  if (!i) {
    return 1;
  }
  let a = jt(i, Math.max(0, t) * 100);
  if (Number.isFinite(a) && a > 0) {
    return a;
  } else {
    return 1;
  }
}
function Nt(e, t, n, r) {
  let i = Math.floor(e * 8) ^ -2128831035;
  i = Math.imul(i ^ t + 101, 16777619);
  i = Math.imul(i ^ Math.floor(n * 1000), 16777619);
  i = Math.imul(i ^ Math.floor(r * 1000), 16777619);
  return (i >>> 0) % 1000003;
}
var Pt = e => {
  let t = Math.max(0, Math.min(1, e));
  return t * t * (3 - t * 2);
};
var Ft = [`Index`, `Middle`, `Ring`, `Pinky`];
var It = new WeakMap();
function Lt(e, t, n) {
  let r = e.normalize().multiplyScalar(n);
  let i = new O().crossVectors(r, t.multiplyScalar(-n)).normalize();
  return new G().setFromRotationMatrix(new j().makeBasis(new O().crossVectors(i, r), i, r));
}
var Rt = {
  wushu: {
    clap: 0.0493,
    respect: 0.0548,
    heart: 0.1543
  },
  smonk: {
    clap: 0.0503,
    respect: 0.0563,
    heart: 0.1538
  },
  sprinter: {
    clap: 0.0485,
    respect: 0.0558,
    heart: 0.1538
  },
  vampire: {
    clap: 0.0478,
    respect: 0.0558,
    heart: 0.1541
  }
};
var zt = 0.33440000000000003 / 0.635;
var Bt = [702, 1118, 1516, 1974];
function Vt(e) {
  let t = 1;
  let n = 0;
  for (let [r, i] of Bt.entries()) {
    let a = e - i;
    if (a < -180 || a > 218) {
      continue;
    }
    let o = [1, 0.85, 0.92, 0.77][r];
    let s = a < 0 ? -a / 180 : (a - 29) / 189;
    let c = Math.max(0, Math.min(1, s));
    t = Math.sin(c * Math.PI / 2) * (1 + (1 - o) * (1 - c));
    t *= Pt(c * 9);
    n = Pt(a / 53) * (1 - Pt((a - 53) / 160));
  }
  return {
    open: t,
    recoil: n
  };
}
function Ht(e) {
  let t = [];
  return {
    hands: [`L`, `R`].map(n => {
      let r = r => {
        let i = e.getObjectByName(`Arms_${n}_${r}`);
        if (i) {
          t.push({
            bone: i,
            p: new O(),
            q: new G()
          });
        }
        return i;
      };
      let i = e => [1, 2, 3].map(t => r(e + t));
      return {
        shoulder: r(`Shoulder`),
        elbow: r(`Elbow`),
        hand: r(`Hand`),
        twist: r(`HandTwist`),
        bases: Ft.map(e => r(e + 0)),
        thumb: i(`Thumb`),
        fingers: Ft.map(i),
        side: n === `R` ? 1 : -1
      };
    }),
    saved: t,
    model: e.getObjectByName(`Arms_Mesh`)?.userData.aimArms
  };
}
function Ut(e, t, n, r, i) {
  let {
    side: a,
    shoulder: o,
    elbow: s,
    hand: c,
    twist: l,
    fingers: u,
    thumb: d
  } = e;
  if (!o?.parent || !s || !c) {
    return;
  }
  let p = Pt(Math.min(n / 480, (f - n) / 430));
  let m = Pt(Math.min((n - 155) / 430, (f - n - 130) / 370));
  let h = Pt(Math.min((n - 90) / 370, (f - n - 65) / 340));
  let g = (n - 400) / 1000;
  let _ = Rt[i ?? `wushu`] ?? Rt.wushu;
  let v = Pt((n - 340) / 235) * Pt((f - n - 320) / 250);
  let y = Pt((n - 385) / 205) * (1 - Pt((n - 590) / 300));
  let b = Math.sin(g * 3.2) * 0.003;
  let x;
  let S = new O(-a * 0.54, 0.84, -0.82);
  let C = t === `heart` || t === `clap` || t === `respect`;
  let w = 0.085;
  let T = -0.098;
  let E = -0.76;
  let D = new O(-0.24, 1, -0.2);
  let k = new O(-0.25, 0, -1);
  let A = [0.56, 0.05, -0.63, -0.15, -0.13];
  let M = [0.92, 0.92, 0.93, 0.93];
  let N = [0.04, 0, -0.04, -0.07];
  let P = [0.17, 0.01, -0.16, -0.32];
  let F = 1.05;
  switch (t) {
    case `wave`:
      {
        let e = Pt(g * 4.8) * Pt((1.94 - g) * 2.7);
        let t = g * 8.4 + Math.sin(g * 4.8) * 0.26;
        let n = Math.sin(t) * e;
        let r = Math.sin(t + 0.42) * e;
        D = new O(n * 0.44 - 0.095, 1, -0.24 + r * 0.08);
        w += r * 0.027;
        T -= n * n * 0.011;
        S.x += r * 0.095;
        M.fill(0.06 + n * 0.035);
        N.splice(0, 4, 0.21, 0.06, -0.07, -0.25);
        break;
      }
    case `rock`:
      D = new O(-0.16 + v * 0.1 + y * 0.06, 1, -0.32 + v * 0.29);
      k = new O(-0.46 + v * 0.35, 0, 1);
      S = new O(-0.36, 1, -0.72);
      w = 0.08 - v * 0.044;
      T += y * 0.016;
      M.splice(0, 4, 0.4 - v * 0.345, 0.92, 0.93, 0.46 - v * 0.39);
      N.splice(0, 4, 0.04, 0.015, -0.01, -0.095);
      A = [0.46 + v * 0.175, -0.22 - v * 0.74, -0.68 - v * 0.7, -0.26 - v * 0.69, -0.23 - v * 0.4];
      if (i === `smonk`) {
        A[0] += v * 0.155;
      }
      break;
    case `nice`:
      {
        F = 1.53;
        let e = Pt((n - 1060) / 190) * (1 - Pt((n - 1250) / 290));
        let t = v + y * 0.08 - e * 0.1;
        D = new O(-0.28 - t * 0.35, 0.27 + t * 0.29, -0.79);
        k = new O(-0.79, 0, 0.63);
        A = [0.49 + t * 0.21, -0.19 + t * 0.31, -0.7 + t * 0.02, -0.22 + t * 0.31, -0.12 + t * 0.22];
        M.splice(0, 4, 0.74, 0.785, 0.81, 0.824);
        N.splice(0, 4, -0.078, -0.015, 0.035, 0.045);
        w = 0.118 - t * 0.022;
        T = -0.121 + t * 0.049 + y * 0.014;
        E += y * 0.028;
        S = new O(-0.78 - t * 0.11, 0.6 + t * 0.12, -0.94);
        break;
      }
    case `middle`:
      {
        F = 0.76;
        P[0] -= v * 0.07;
        P[2] += v * 0.065;
        P[3] += v * 0.07;
        let e = Pt((n - 350) / 200) * Pt((f - n - 270) / 180);
        D = new O(0.016 - y * 0.02, 1, -0.32 + e * 0.46);
        k = new O(0.27 - e * 0.41, 0, 1);
        S = new O(0.28 - e * 0.19, 1, -0.65);
        w = 0.062 - e * 0.056;
        T = -0.147 + e * 0.049 + y * 0.016;
        A = [0.5 - v * 0.065, -0.17, -0.68, -0.23 - v * 0.23, -0.22 - v * 0.3];
        M.splice(0, 4, 0.9, 0.96 - e * 0.82, 0.94, 0.93);
        N.splice(0, 4, 0.04, -0.045, -0.025, 0.005);
        break;
      }
    case `heart`:
      D = new O(-a, 2.05, -0.22);
      k = new O(-a * 0.62, -0.82, -0.76);
      w = _.heart;
      T = -0.017;
      M.splice(0, 4, i === `vampire` ? 0.561 : 0.54, 0.93, 0.92, 0.93);
      N.splice(0, 4, -0.23, -0.08, -0.04, -0.01);
      A = [1.409, -0.6, -0.64, -0.13, 0.06];
      break;
    case `mini`:
      w = 0.083 - v * 0.016;
      T += y * 0.018;
      D = new O(-0.9 - v * 0.2, 1, 0.22);
      k = new O(0.32, 0, 1);
      M[0] = 0;
      N[0] = 0.91;
      A = [0.36, -0.225, -0.64, -0.09, 0.2];
      break;
    case `point`:
      D = new O(-0.55, 0.46, -1);
      k = new O(0, -1, -0.3);
      w = 0.105;
      T = -0.07;
      E -= Pt(g * 3) * 0.055 * Pt((1.85 - g) * 3);
      A = [0.39, -0.21, -0.8, -0.36, -0.46];
      M[0] = 0;
      break;
    case `respect`:
      w = _.respect + (1 - h) * 0.07;
      T = -0.107 - Math.sin(Math.PI * Pt(g / 1.9)) * 0.025;
      D = new O(-a * 0.14, 1, -0.34);
      k = new O(-a, 0, 0);
      M.fill(0.025);
      A = [0.51, 0.05, -0.65, -0.1, -0.03];
      break;
    case `clap`:
      {
        let {
          open: e,
          recoil: t
        } = Vt(n);
        let r = a > 0;
        w = _.clap + (1 - h) * 0.07 + e * (r ? 0.116 : 0.044);
        T = -0.132 + (r ? -0.006 + e * 0.019 : -0.014) - t * 0.012;
        E += r ? 0.032 : -0.032;
        D = new O(-a * (0.105 + e * (r ? 0.12 : 0.03)), 1, r ? -0.91 : 0.12);
        k = new O(-a, 0, 0);
        M.splice(0, 4, 0.027 + e * 0.053, 0.032 + e * 0.071, 0.044 + e * 0.082, 0.062 + e * 0.085);
        N.splice(0, 4, -0.012, 0.008, 0.049, 0.085);
        A = [0.51 + e * 0.1, 0.05, -0.65, -0.1, -0.03];
        x = new G().setFromEuler(new V(0, -0.64 - t * 0.07, 0.45 + Math.sin(g * 4) * 0.055, `YZX`));
        S = r ? new O(-0.96 + e * 0.2, 0.56 + e * 0.4, -0.96) : new O(0.64, 0.67, -0.96);
        break;
      }
  }
  if (!C && a !== (t === `middle` ? -1 : 1)) {
    T = -1.1;
  }
  if (!C) {
    D.x += Math.sin(g * 3.5) * 0.032 * v;
    w += Math.sin(g * 3.5 + 0.68) * 0.006 * v;
    E += Math.cos(g * 3.4) * 0.006 * v;
  }
  let I = 1 - m;
  let L = new O(a * (w + (C ? 0.104 : 0.045) * I), T - zt * (1 - p) - I * 0.027 + b, (E + I * 0.085) * Math.max(1, r / 1.9));
  if (x) {
    let e = new O(-0.034, -0.035 - zt * (1 - p), Math.max(1, r / 1.9) * -0.76);
    L.sub(e).applyQuaternion(x).add(e);
    L.z -= p * 0.16;
    D.applyQuaternion(x);
    k.applyQuaternion(x);
  }
  let R = S.normalize();
  let z = Lt(R.clone(), k.clone(), a);
  let ee = z.clone().slerp(Lt(D, k, a), h);
  let B = o.parent;
  B.updateWorldMatrix(true, false);
  let te = L.addScaledVector(R, -Math.abs(c.position.z) - Math.abs(s.position.z));
  let H = B.matrixWorld.determinant() < 0 ? -1 : 1;
  let ne = new j().makeScale(H, 1, 1).multiply(B.matrixWorld).invert();
  o.position.copy(te).applyMatrix4(ne);
  o.quaternion.setFromRotationMatrix(new j().extractRotation(ne)).multiply(z);
  s.quaternion.identity();
  c.quaternion.copy(z).invert().multiply(ee);
  l?.quaternion.identity();
  u.forEach((r, i) => {
    e.bases[i]?.rotation.set(P[i], -0.05, 0);
    let a = (3 - i) * 12;
    let o = Pt(Math.min((n - 90 - a) / 370, (f - n - 65 - a) / 340));
    let s = 0.26 + (M[i] - 0.26) * o;
    let c = t === `middle` ? [0.39, 0, 0.34, 0.24][i] * v : 0;
    r[0]?.rotation.set(N[i] * h, t === `mini` && i === 0 ? -0.35 - h * 1.07 : s * -1.36 + c, 0);
    r[1]?.rotation.set(0, (t === `nice` ? -2.16 : -1.72) * s - c, 0);
    r[2]?.rotation.set(0, t === `heart` && i === 0 ? -0.16 : -F * s, 0);
  });
  let re = [0.48, -0.1, -0.65, -0.18, -0.12];
  for (let e = 0; e < A.length; e++) {
    A[e] = re[e] + (A[e] - re[e]) * h;
  }
  d[0]?.rotation.set(A[0], A[1], A[2]);
  d[1]?.rotation.set(0, A[3], 0);
  d[2]?.rotation.set(0, A[4], 0);
}
function Wt(e, t, n, r, i, a) {
  let o = Math.min(r, f - r);
  if (o >= 115) {
    return Gt(t, n, r, i, a);
  }
  let s = e.position.y;
  try {
    e.position.y -= Pt(o / 115) * 0.72;
    a();
  } finally {
    e.position.y = s;
    e.updateMatrixWorld(true);
  }
}
function Gt(e, t, n, r, i) {
  let a = It.get(e);
  if (!a) {
    a = Ht(e);
    It.set(e, a);
  }
  let o = [];
  e.traverse(e => {
    if (e.visible && (`isMesh` in e || `isSprite` in e) && e.name !== `Arms_Mesh`) {
      o.push(e);
      e.visible = false;
    }
  });
  for (let {
    bone: e,
    p: t,
    q: n
  } of a.saved) {
    t.copy(e.position);
    n.copy(e.quaternion);
  }
  try {
    for (let e of a.hands) {
      Ut(e, t, n, r, a.model);
    }
    i();
  } finally {
    for (let {
      bone: e,
      p: t,
      q: n
    } of a.saved) {
      e.position.copy(t);
      e.quaternion.copy(n);
    }
    for (let e of o) {
      e.visible = true;
    }
    e.updateMatrixWorld(true);
  }
}
var Kt = {
  normal: 512,
  lowEnd: 256,
  floor: 1024
};
var qt = new Set([`tiles`, `cobble`, `pavers`]);
var Jt = 7107956;
var Yt = {
  plaster: {
    mode: `world`,
    repeatM: 4
  },
  plasterWarm: {
    mode: `world`,
    repeatM: 4
  },
  stone: {
    mode: `world`,
    repeatM: 2
  },
  stoneDark: {
    mode: `world`,
    repeatM: 3
  },
  tiles: {
    mode: `world`,
    repeatM: 2
  },
  cobble: {
    mode: `world`,
    repeatM: 4
  },
  wood: {
    mode: `world`,
    repeatM: 2
  },
  metal: {
    mode: `world`,
    repeatM: 2
  },
  grass: {
    mode: `world`,
    repeatM: 3
  },
  terracotta: {
    mode: `world`,
    repeatM: 2
  },
  crateGreen: {
    mode: `fit`,
    repeatM: 1
  },
  crateBeige: {
    mode: `fit`,
    repeatM: 1
  },
  generator: {
    mode: `world`,
    repeatM: 2
  },
  tarp: {
    mode: `world`,
    repeatM: 2
  },
  trim: {
    mode: `world`,
    repeatM: 2
  },
  window: {
    mode: `fit`,
    repeatM: 1
  },
  shutter: {
    mode: `fit`,
    repeatM: 1
  },
  cloth: {
    mode: `world`,
    repeatM: 3
  },
  glow: {
    mode: `fit`,
    repeatM: 1
  },
  pavers: {
    mode: `world`,
    repeatM: 2
  },
  plywood: {
    mode: `world`,
    repeatM: 2.4
  }
};
var Xt = {
  plaster: 0.6,
  plasterWarm: 0.6,
  stone: 2,
  stoneDark: 2,
  tiles: 1.6,
  cobble: 2.6,
  wood: 1.4,
  metal: 0.8,
  grass: 1.2,
  terracotta: 2.2,
  crateGreen: 0.8,
  crateBeige: 1.2,
  generator: 0.8,
  tarp: 0.8,
  trim: 0.6,
  window: 0,
  shutter: 1.2,
  cloth: 0.7,
  glow: 0,
  pavers: 1.8,
  plywood: 1
};
var Zt = {
  plinthM: {
    plaster: 0.95,
    plasterWarm: 0.6
  },
  peelBaseM: -0.4,
  peelSpreadM: 1.9,
  patchThreshold: 0.8,
  patchTopM: 6.5,
  repeatM: 2,
  noiseTileM: 16,
  noiseSize: {
    normal: 512,
    lowEnd: 256
  },
  peelOctaves: [{
    perMX: 0.55,
    perMY: 0.8,
    weight: 0.62
  }, {
    perMX: 2.1,
    perMY: 2.1,
    weight: 0.26
  }, {
    perMX: 7.3,
    perMY: 7.3,
    weight: 0.12
  }],
  patchOctaves: [{
    perMX: 0.7,
    perMY: 0.7,
    weight: 0.62
  }, {
    perMX: 2.6,
    perMY: 2.6,
    weight: 0.26
  }, {
    perMX: 8.1,
    perMY: 8.1,
    weight: 0.12
  }]
};
function Qt(e, t, n) {
  let r = Math.imul(e | 0, 668265261) ^ Math.imul(t | 0, 374761393) ^ Math.imul(n | 0, 2654435761);
  r = Math.imul(r ^ r >>> 15, 2246822507);
  r = Math.imul(r ^ r >>> 13, 3266489909);
  r ^= r >>> 16;
  return (r >>> 0) / 4294967296;
}
var $t = e => e * e * (3 - e * 2);
var en = e => e < 0 ? 0 : e > 1 ? 1 : e;
var tn = (e, t) => (e % t + t) % t;
function nn(e, t, n, r, i, a) {
  let o = Math.max(1, Math.round(n));
  let s = Math.max(1, Math.round(r));
  let c = new Float32Array(o * s);
  for (let e = 0; e < s; e += 1) {
    for (let t = 0; t < o; t += 1) {
      c[e * o + t] = Qt(t, e, i);
    }
  }
  let l = new Int32Array(t);
  let u = new Int32Array(t);
  let d = new Float32Array(t);
  for (let e = 0; e < t; e += 1) {
    let n = (e + 0.5) * o / t;
    let r = Math.floor(n);
    l[e] = r % o;
    u[e] = (r + 1) % o;
    d[e] = $t(n - r);
  }
  for (let n = 0; n < t; n += 1) {
    let r = (n + 0.5) * s / t;
    let i = Math.floor(r);
    let f = $t(r - i);
    let p = i % s * o;
    let m = (i + 1) % s * o;
    let h = n * t;
    for (let n = 0; n < t; n += 1) {
      let t = c[p + l[n]];
      let r = c[p + u[n]];
      let i = c[m + l[n]];
      let o = c[m + u[n]];
      let s = d[n];
      let g = t + (r - t) * s;
      let _ = i + (o - i) * s;
      e[h + n] += (g + (_ - g) * f) * a;
    }
  }
}
function rn(e, t, n, r, i) {
  let a = new Float32Array(e * e);
  let o = 1;
  let s = 0;
  for (let c = 0; c < r; c += 1) {
    nn(a, e, t * 2 ** c, n * 2 ** c, i + c * 101, o);
    s += o;
    o *= 0.5;
  }
  for (let e = 0; e < a.length; e += 1) {
    a[e] /= s;
  }
  return a;
}
function an(e, t, n) {
  let r = new Float32Array(e * e);
  nn(r, e, t, t, n, 1);
  return r;
}
function on(e, t, n, r) {
  let {
    size: i,
    tone: a
  } = e;
  let o = tn(Math.round(n), i) * i + tn(Math.round(t), i);
  a[o] -= r;
}
function sn(e, t, n, r) {
  let i = s(r);
  let {
    size: a,
    k: o
  } = e;
  for (let r = 0; r < t; r += 1) {
    let t = i() * a;
    let r = i() * a;
    let s = i() * Math.PI * 2;
    let c = Math.round((40 + i() * 110) * o);
    for (let a = 0; a < c; a += 1) {
      s += (i() - 0.5) * 0.7;
      t += Math.cos(s) * 1.1;
      r += Math.sin(s) * 1.1;
      let l = 1 - a / c;
      on(e, t, r, n * (0.55 + l * 0.45));
      on(e, t + 1, r, n * 0.25 * l);
      if (i() < 0.012) {
        let a = t;
        let c = r;
        let l = s + (i() < 0.5 ? 1 : -1) * (0.6 + i() * 0.6);
        let u = Math.round((10 + i() * 25) * o);
        for (let t = 0; t < u; t += 1) {
          l += (i() - 0.5) * 0.8;
          a += Math.cos(l);
          c += Math.sin(l);
          on(e, a, c, n * 0.5 * (1 - t / u));
        }
      }
    }
  }
}
function cn(e, t) {
  let {
    size: n,
    tone: r,
    seed: i,
    k: a
  } = e;
  let o = n / t.rows;
  let s = n / t.cols;
  let c = t.mortar * a;
  let l = t.bevel * a;
  let u = rn(n, 6, 6, 4, i + 7);
  let d = an(n, n / 4, i + 11);
  for (let e = 0; e < n; e += 1) {
    let a = Math.floor(e / o);
    let f = e + 0.5 - a * o;
    let p = a % 2 * t.bond * s;
    for (let m = 0; m < n; m += 1) {
      let h = tn(m + 0.5 + p, n);
      let g = Math.floor(h / s);
      let _ = h - g * s;
      let v = Math.min(_, s - _, f, o - f);
      let y = e * n + m;
      let b = (Qt(g, a, i + 3) - 0.5) * 2 * t.tint;
      let x = (u[y] - 0.5) * t.roughness + (d[y] - 0.5) * 0.08;
      if (v < c) {
        r[y] = t.mortarTone + (d[y] - 0.5) * 0.1;
      } else if (v < c + l) {
        let e = (v - c) / l;
        let n = f < o / 2 && f <= Math.min(_, s - _) ? 0.08 : _ < s / 2 && _ <= Math.min(f, o - f) ? 0.04 : -0.06;
        r[y] = t.mortarTone + (0.86 + b + x + n - t.mortarTone) * (0.6 + e * 0.4);
      } else {
        r[y] = 0.86 + b + x;
      }
    }
  }
}
function ln(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = rn(t, 3, 3, 4, r);
  let a = an(t, t / 4, r + 1);
  let o = an(t, t / 32, r + 2);
  let s = new Float32Array(t * t);
  nn(s, t, 24, 2, r + 3, 0.7);
  nn(s, t, 48, 3, r + 4, 0.3);
  for (let e = 0; e < n.length; e += 1) {
    let t = Math.max(0, s[e] - 0.62) * 0.55;
    n[e] = 0.8 + $t(en(i[e] * 1.4 - 0.2)) * 0.24 - t + (o[e] - 0.5) * 0.04 + (a[e] - 0.5) * 0.035;
  }
  sn(e, 5, 0.22, r + 5);
}
function un(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = t / 2 / 2;
  let a = i * 0.115;
  let o = i * 0.135;
  let s = i * 0.014;
  let c = rn(t, 8, 8, 3, r + 9);
  let l = an(t, t / 4, r + 13);
  for (let e = 0; e < t; e += 1) {
    let u = e + 0.5;
    let d = Math.floor(u / i);
    for (let f = 0; f < t; f += 1) {
      let p = f + 0.5;
      let m = 0;
      let h = 0;
      let g = 0;
      let _ = 0;
      let v = false;
      for (let e = d + 1; e >= d - 1 && !v; --e) {
        let t = e * i;
        let n = tn(e, 2) === 1 ? i : 0;
        let r = Math.floor((p - n) / (i * 2));
        for (let a of [r, r + 1]) {
          let r = p - (a * 2 * i + n);
          let o = u - t;
          if (r * r + o * o < i * i) {
            m = e;
            h = a;
            g = r;
            _ = o;
            v = true;
            break;
          }
        }
      }
      let y = e * t + f;
      let b = Math.sqrt(g * g + _ * _);
      let x = Math.floor(b / a);
      let S = b / a - x;
      let C = (x + 0.5) * a;
      let w = Math.atan2(-_, g);
      let T = (Math.PI - w) * C / o + Qt(x, tn(m, 4) * 7 + tn(h, 2), r + 4) * 3;
      let E = Math.floor(T);
      let D = T - E;
      let O = Math.min(S, 1 - S) * a;
      let k = Math.min(D, 1 - D) * o;
      let A = Math.min(O, k) - Math.max(0, s * 0.6 - Math.hypot(Math.max(0, s * 1.6 - O), Math.max(0, s * 1.6 - k)));
      let j = tn(m, 4) * 1000 + tn(h, 2) * 100 + x * 7 + E;
      let M = 1 - (S - 0.5) ** 2 * 4 * 0.5 - (D - 0.5) ** 2 * 4 * 0.3;
      let N = 0.72 + (Qt(j, 3, r + 2) - 0.5) * 0.26 + M * 0.12 + (c[y] - 0.5) * 0.18 + (l[y] - 0.5) * 0.06;
      n[y] = !v || A < s ? 0.3 + (l[y] - 0.5) * 0.1 : A < s * 2.2 ? 0.3 + (N - 0.3) * $t((A - s) / (s * 1.2)) : N;
    }
  }
}
function dn(e) {
  let {
    size: t,
    tone: n,
    seed: r,
    k: i
  } = e;
  let a = t * 0.05;
  let o = (t - a) / 4;
  let s = i * 2.4;
  let c = i * 3;
  let l = rn(t, 6, 6, 4, r + 7);
  let u = an(t, t / 4, r + 11);
  for (let e = 0; e < t; e += 1) {
    let i = e + 0.5;
    for (let d = 0; d < t; d += 1) {
      let f = d + 0.5;
      let p = e * t + d;
      let m = (l[p] - 0.5) * 0.16 + (u[p] - 0.5) * 0.06;
      let h = f < a;
      let g = i < a;
      let _;
      if (h || g) {
        let e = Math.min(h ? Math.min(f, a - f) : a, g ? Math.min(i, a - i) : a);
        _ = 0.66 + m * 0.8;
        if (e < s) {
          _ = 0.52;
        }
      } else {
        let e = (f - a) / o;
        let t = (i - a) / o;
        let n = Math.floor(e);
        let l = Math.floor(t);
        let u = (e - n) * o;
        let d = (t - l) * o;
        let p = Math.min(u, o - u, d, o - d);
        let h = 0.86 + (Qt(n, l, r + 3) - 0.5) * 0.14 + m;
        _ = p < s ? 0.56 : p < s + c ? 0.56 + (h - 0.56) * (0.72 + (p - s) / c * 0.28) : h;
      }
      n[p] = _;
    }
  }
  sn(e, 3, 0.16, r + 21);
}
function fn(e) {
  let {
    size: t,
    tone: n,
    seed: r,
    k: i
  } = e;
  let a = t / 8;
  let o = new Float32Array(t * t);
  nn(o, t, 3, t / 6, r, 0.6);
  nn(o, t, 7, t / 3, r + 1, 0.4);
  let c = an(t, t / 2, r + 2);
  let l = i * 1.6;
  for (let e = 0; e < t; e += 1) {
    let i = Math.floor(e / a);
    let s = e + 0.5 - i * a;
    let u = Qt(i, 0, r + 4) * t;
    let d = (Qt(i, 1, r + 5) - 0.5) * 0.24;
    for (let r = 0; r < t; r += 1) {
      let i = e * t + r;
      let f = Math.abs(tn(r + 0.5 - u + t / 2, t) - t / 2);
      let p = 0.78 + d + (o[i] - 0.5) * 0.45 + (c[i] - 0.5) * 0.06;
      n[i] = s < l || a - s < l * 0.6 || f < l * 0.7 ? 0.05 : s < l * 2.5 ? p - 0.12 : p;
    }
  }
  let u = s(r + 6);
  for (let n = 0; n < 5; n += 1) {
    let n = u() * t;
    let r = (Math.floor(u() * 8) + 0.5) * a;
    let o = (6 + u() * 6) * i;
    let s = o * 0.45;
    for (let t = -Math.ceil(s); t <= Math.ceil(s); t += 1) {
      for (let i = -Math.ceil(o); i <= Math.ceil(o); i += 1) {
        let a = Math.sqrt((i / o) ** 2 + (t / s) ** 2);
        if (a < 1) {
          on(e, n + i, r + t, (1 - a) * 0.32 + (a > 0.7 ? 0.08 : 0));
        }
      }
    }
  }
}
function pn(e) {
  let {
    size: t,
    tone: n,
    seed: r,
    k: i
  } = e;
  let a = new Float32Array(t * t);
  nn(a, t, 4, t / 2, r, 0.7);
  nn(a, t, 2, t / 8, r + 1, 0.3);
  let o = rn(t, 4, 4, 3, r + 2);
  let s = t / 2;
  let c = i * 1.5;
  for (let e = 0; e < t; e += 1) {
    let r = (e + 0.5) % s;
    for (let i = 0; i < t; i += 1) {
      let l = (i + 0.5) % s;
      let u = e * t + i;
      let d = Math.min(l, s - l, r, s - r);
      let f = 0.82 + (a[u] - 0.5) * 0.22 - Math.max(0, o[u] - 0.55) * 0.5;
      if (d < c) {
        f = 0.1;
      } else if (d < c * 2.5) {
        f += 0.12;
      }
      n[u] = f;
    }
  }
  let l = i * 10;
  for (let n = 0; n < t; n += s) {
    for (let r = 0; r < t; r += s) {
      for (let [t, i] of [[l, l], [s - l, l], [l, s - l], [s - l, s - l]]) {
        on(e, r + t, n + i, 0.35);
        on(e, r + t + 1, n + i, 0.2);
        on(e, r + t, n + i - 1, -0.2);
      }
    }
  }
}
function mn(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = rn(t, 5, 5, 4, r);
  let a = an(t, t / 2, r + 1);
  let o = an(t, t / 8, r + 2);
  for (let e = 0; e < n.length; e += 1) {
    n[e] = 0.55 + (i[e] - 0.5) * 0.6 + (a[e] - 0.5) * 0.45 + (o[e] - 0.5) * 0.3;
  }
}
function hn(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = t / 8;
  let a = t / 6;
  let o = rn(t, 8, 8, 3, r);
  let s = an(t, t / 4, r + 1);
  for (let e = 0; e < t; e += 1) {
    let c = Math.floor(e / a);
    let l = (e + 0.5 - c * a) / a;
    for (let a = 0; a < t; a += 1) {
      let u = Math.floor(a / i);
      let d = (a + 0.5 - u * i) / i;
      let f = e * t + a;
      let p = Math.sin(Math.PI * d);
      let m = (Qt(u, c, r + 2) - 0.5) * 0.22;
      let h = 0.42 + p * 0.62 + m + (o[f] - 0.5) * 0.18 + (s[f] - 0.5) * 0.06;
      if (l > 0.9) {
        h -= (l - 0.9) / 0.1 * 0.45;
      } else if (l < 0.06) {
        h += 0.08;
      }
      n[f] = h;
    }
  }
}
function gn(e) {
  let {
    size: t,
    tone: n,
    seed: r,
    k: i
  } = e;
  let a = t * 0.1;
  let o = (t - a * 2) / 5;
  let s = new Float32Array(t * t);
  nn(s, t, 3, t / 6, r, 1);
  let c = new Float32Array(t * t);
  nn(c, t, t / 6, 3, r + 1, 1);
  let l = rn(t, 4, 4, 3, r + 2);
  let u = an(t, t / 2, r + 3);
  let d = i * 1.6;
  for (let e = 0; e < t; e += 1) {
    for (let i = 0; i < t; i += 1) {
      let f = e * t + i;
      let p = i + 0.5;
      let m = e + 0.5;
      let h = Math.min(p, t - p, m, t - m);
      let g = h < a;
      let _;
      if (g) {
        _ = 0.98 + ((Math.min(m, t - m) < Math.min(p, t - p) ? s[f] : c[f]) - 0.5) * 0.3;
        if (h < d || Math.abs(h - a) < d) {
          _ = 0.12;
        }
      } else {
        let e = m - a;
        let t = Math.floor(e / o);
        let n = e - t * o;
        _ = 0.8 + (Qt(t, 0, r + 4) - 0.5) * 0.16 + (s[f] - 0.5) * 0.3;
        if (n < d * 0.8 || o - n < d * 0.8) {
          _ = 0.18;
        }
      }
      _ -= Math.max(0, 1 - h / (t * 0.18)) * 0.1 + Math.max(0, l[f] - 0.6) * 0.4;
      n[f] = _ + (u[f] - 0.5) * 0.05;
    }
  }
  let f = a / 2;
  for (let n of [f, t / 2, t - f]) {
    for (let r of [f, t - f]) {
      on(e, n, r, 0.4);
      on(e, r, n, 0.4);
    }
  }
}
function _n(e) {
  let {
    size: t,
    tone: n,
    seed: r,
    k: i
  } = e;
  let a = t * 0.09;
  let o = t * 0.06;
  let s = i * 1.8;
  let c = rn(t, 4, 4, 3, r + 2);
  let l = an(t, t / 2, r + 3);
  let u = rn(t, 2, 2, 2, r + 4);
  for (let e = 0; e < t; e += 1) {
    for (let r = 0; r < t; r += 1) {
      let i = e * t + r;
      let d = r + 0.5;
      let f = e + 0.5;
      let p = Math.min(d, t - d, f, t - f);
      let m = Math.abs(d - f) / Math.SQRT2;
      let h = Math.abs(d + f - t) / Math.SQRT2;
      let g = Math.min(m, h);
      let _;
      if (p < a) {
        _ = 1.04 + (l[i] - 0.5) * 0.06;
        if (p < s * 0.7) {
          _ = 0.55;
        } else if (Math.abs(p - a) < s) {
          _ = 0.2;
        }
      } else if (g < o / 2) {
        _ = 1.02 + (l[i] - 0.5) * 0.06;
        if (Math.abs(g - o / 2) < s) {
          _ = 0.25;
        }
      } else {
        _ = 0.42 + (u[i] - 0.5) * 0.24 + (l[i] - 0.5) * 0.05;
      }
      _ -= Math.max(0, c[i] - 0.62) * 0.35;
      n[i] = _;
    }
  }
}
function vn(e) {
  let {
    size: t,
    tone: n,
    accent: r,
    seed: i,
    k: a
  } = e;
  let o = t / 2;
  let s = t / 2;
  let c = rn(t, 4, 4, 4, i);
  let l = an(t, t / 3, i + 1);
  let u = an(t, t / 6, i + 5);
  let d = a * 1.8;
  let f = t * 0.05;
  for (let e = 0; e < t; e += 1) {
    let p = Math.floor(e / s);
    let m = e + 0.5 - p * s;
    for (let h = 0; h < t; h += 1) {
      let g = Math.floor(h / o);
      let _ = h + 0.5 - g * o;
      let v = e * t + h;
      let y = Math.min(_, o - _, m, s - m);
      let b = 0.82 + (c[v] - 0.5) * 0.3 + (l[v] - 0.5) * 0.06;
      if (Qt(g, p, i + 2) < 0.3 && y > o * 0.3 && m > s * 0.55) {
        let e = m % (a * 10) / (a * 10);
        b -= e < 0.35 ? 0.45 : 0;
      }
      if (y < d) {
        b = 0.05;
      } else if (y < d * 2.2) {
        b += 0.18;
      }
      if (y < d * 6 && u[v] > 0.72) {
        b += 0.22;
      }
      n[v] = b;
      if (e < f) {
        r[v] = 0.92;
      }
    }
  }
}
function yn(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = rn(t, 3, 3, 3, r);
  let a = rn(t, 2, 2, 2, r + 1);
  let o = an(t, t / 2, r + 2);
  for (let e = 0; e < t; e += 1) {
    for (let r = 0; r < t; r += 1) {
      let s = e * t + r;
      let c = Math.PI * 2 * (r * 3 + e * 2) / t + i[s] * 5;
      let l = Math.sin(c);
      n[s] = 0.76 + (l > 0 ? l ** 3 : l * 0.6) * 0.2 + (a[s] - 0.5) * 0.2 + (o[s] - 0.5) * 0.08;
    }
  }
  sn(e, 3, 0.12, r + 3);
}
function bn(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = rn(t, 3, 2, 3, r);
  let a = rn(t, 4, 4, 4, r + 1);
  let o = an(t, t / 2, r + 2);
  for (let e = 0; e < t; e += 1) {
    for (let r = 0; r < t; r += 1) {
      let s = e * t + r;
      let c = Math.PI * 2 * 5 * r / t + i[s] * 4;
      let l = Math.sin(c);
      n[s] = 0.86 + (l > 0 ? l ** 2 : l * 0.7) * 0.14 - Math.max(0, a[s] - 0.6) * 0.6 + (o[s] - 0.5) * 0.05;
    }
  }
}
function xn(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = t * 0.085;
  let a = t * 0.035;
  let o = t * 0.03;
  let s = an(t, t / 4, r + 1);
  for (let e = 0; e < t; e += 1) {
    for (let r = 0; r < t; r += 1) {
      let c = e * t + r;
      let l = (r + 0.5) / t;
      let u = (e + 0.5) / t;
      let d = Math.min(r + 0.5, t - r - 0.5, e + 0.5, t - e - 0.5);
      let f = Math.abs(r + 0.5 - t / 2) < a / 2;
      let p = Math.abs(e + 0.5 - t * 0.36) < o / 2;
      let m;
      if (d < i || f || p) {
        m = 0.96 + (s[c] - 0.5) * 0.06;
        if (d < 1.5) {
          m = 0.6;
        }
      } else {
        let e = (1 - u) * 0.3;
        let n = (l + u * 0.7) % 1;
        let r = n > 0.38 && n < 0.47 ? 0.14 : 0;
        let a = Math.max(0, 1 - (d - i) / (t * 0.05)) * 0.12;
        m = 0.06 + e + r - a + (s[c] - 0.5) * 0.03;
      }
      n[c] = m;
    }
  }
}
function Sn(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = t * 0.09;
  let a = t * 0.045;
  let o = t * 0.055;
  let s = rn(t, 4, 6, 3, r);
  let c = an(t, t / 4, r + 1);
  for (let e = 0; e < t; e += 1) {
    for (let r = 0; r < t; r += 1) {
      let l = e * t + r;
      let u = Math.min(r + 0.5, t - r - 0.5, e + 0.5, t - e - 0.5);
      let d = Math.abs(e + 0.5 - t / 2) < a / 2;
      let f;
      if (u < i || d) {
        f = 0.92 + (c[l] - 0.5) * 0.06;
        if (u < 1.5) {
          f = 0.35;
        }
      } else {
        let t = (e + 0.5) % o / o;
        f = t < 0.2 ? 1.02 : t < 0.82 ? 0.78 - t * 0.12 : 0.28;
      }
      f -= Math.max(0, s[l] - 0.62) * 0.5;
      n[l] = f + (c[l] - 0.5) * 0.03;
    }
  }
}
function Cn(e) {
  let {
    size: t,
    tone: n,
    seed: r,
    k: i
  } = e;
  let a = t / (Math.SQRT2 * 2 * 7);
  let o = i * 1.6;
  let s = rn(t, 6, 6, 3, r + 5);
  let c = an(t, t / 4, r + 6);
  let l = 1 / (Math.SQRT2 * a);
  for (let e = 0; e < t; e += 1) {
    for (let i = 0; i < t; i += 1) {
      let u = i + 0.5;
      let d = e + 0.5;
      let f = (u + d) * l;
      let p = (d - u) * l;
      let m = Math.floor(f);
      let h = Math.floor(p);
      let g = tn(m - h, 4);
      let _ = m;
      let v = h;
      let y = 1;
      let b = 1;
      if (g === 0) {
        y = 2;
      } else if (g === 1) {
        _ = m - 1;
        y = 2;
      } else {
        if (g !== 3) {
          v = h - 1;
        }
        b = 2;
      }
      let x = Math.min(f - _, _ + y - f, p - v, v + b - p) * a;
      let S = e * t + i;
      let C = 0.82 + (Qt(tn(_ + v, 28) * 32 + tn(_ - v, 28), g < 2 ? 1 : 2, r + 3) - 0.5) * 0.22 + (s[S] - 0.5) * 0.16 + (c[S] - 0.5) * 0.06;
      n[S] = x < o ? 0.42 + (c[S] - 0.5) * 0.08 : x < o * 2.2 ? 0.42 + (C - 0.42) * $t((x - o) / (o * 1.2)) : C;
    }
  }
}
function wn(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = an(t, t / 8, r);
  for (let e = 0; e < t; e += 1) {
    for (let r = 0; r < t; r += 1) {
      let a = (r + 0.5) / t - 0.5;
      let o = (e + 0.5) / t - 0.5;
      n[e * t + r] = 1 - Math.min(1, Math.sqrt(a * a + o * o) * 1.6) * 0.45 + (i[e * t + r] - 0.5) * 0.04;
    }
  }
}
function Tn(e) {
  let {
    size: t,
    tone: n,
    seed: r
  } = e;
  let i = rn(t, 4, 4, 3, r);
  let a = an(t, t / 4, r + 1);
  for (let e = 0; e < n.length; e += 1) {
    n[e] = 0.88 + (i[e] - 0.5) * 0.16 + (a[e] - 0.5) * 0.05;
  }
  sn(e, 2, 0.12, r + 2);
}
function En(e) {
  let {
    size: t,
    tone: n,
    seed: r,
    k: i
  } = e;
  let a = t / 2;
  let o = new Float32Array(t * t);
  nn(o, t, 2, t / 10, r, 0.7);
  nn(o, t, 5, t / 4, r + 1, 0.3);
  let s = rn(t, 3, 3, 3, r + 2);
  let c = an(t, t / 3, r + 3);
  let l = i * 1.4;
  for (let e = 0; e < t; e += 1) {
    let u = e + 0.5;
    let d = Math.min(u, t - u);
    for (let u = 0; u < t; u += 1) {
      let f = e * t + u;
      let p = u + 0.5;
      let m = Math.floor(p / a);
      let h = p - m * a;
      let g = Math.min(h, a - h, d);
      let _ = 0.86 + (Qt(m, 0, r + 4) - 0.5) * 0.12 + (o[f] - 0.5) * 0.22 + (c[f] - 0.5) * 0.05;
      _ -= Math.max(0, 1 - g / (i * 14)) * 0.1 + Math.max(0, s[f] - 0.62) * 0.5;
      n[f] = g < l ? 0.08 : _;
    }
  }
  let u = i * 5;
  let d = t / 8;
  for (let n = 0; n < 2; n += 1) {
    let r = n * a + u;
    let i = (n + 1) * a - u;
    for (let n = d / 2; n < t; n += d) {
      on(e, r, n, 0.35);
      on(e, i, n, 0.35);
    }
    for (let r = n * a + d / 2; r < (n + 1) * a; r += d) {
      on(e, r, u, 0.35);
      on(e, r, t - u, 0.35);
    }
  }
}
var Dn = {
  rows: 4,
  cols: 2,
  bond: 0.5,
  mortar: 3,
  bevel: 7,
  tint: 0.08,
  roughness: 0.24,
  mortarTone: 0.42
};
var On = {
  rows: 6,
  cols: 3,
  bond: 0.5,
  mortar: 3,
  bevel: 6,
  tint: 0.1,
  roughness: 0.28,
  mortarTone: 0.3
};
var kn = {
  rows: 20,
  cols: 8,
  bond: 0.5,
  mortar: 2.2,
  bevel: 2.4,
  tint: 0.09,
  roughness: 0.22,
  mortarTone: 0.62
};
var An = {
  plaster: ln,
  plasterWarm: ln,
  stone: e => cn(e, Dn),
  stoneDark: e => cn(e, On),
  tiles: dn,
  cobble: un,
  wood: fn,
  metal: pn,
  grass: mn,
  terracotta: hn,
  crateGreen: _n,
  crateBeige: gn,
  generator: vn,
  tarp: yn,
  trim: Tn,
  window: xn,
  shutter: Sn,
  cloth: bn,
  glow: wn,
  pavers: Cn,
  plywood: En
};
function jn(e) {
  let t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t) {
    return [128, 128, 128];
  }
  let n = Number.parseInt(t[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function Mn(e, t = Jt) {
  let n = t | 0;
  for (let t = 0; t < e.length; t += 1) {
    n = Math.imul(n ^ e.charCodeAt(t), 16777619);
  }
  return n >>> 0;
}
function Nn(e, t, n, r) {
  let {
    size: i
  } = e;
  let a = new Uint8ClampedArray(i * i * 4);
  for (let i = 0; i < e.tone.length; i += 1) {
    let o = e.tone[i];
    let s = e.accent[i];
    let c = i * 4;
    for (let e = 0; e < 3; e += 1) {
      let i = n[e] + (t[e] - n[e]) * o;
      a[c + e] = s > 0 ? i + (r[e] * (0.75 + o * 0.25) - i) * s : i;
    }
    a[c + 3] = 255;
  }
  return a;
}
var Pn = (e, t) => ({
  size: e,
  tone: new Float32Array(e * e),
  accent: new Float32Array(e * e),
  seed: t,
  k: e / Kt.normal
});
function Fn(e, t, n, r = Jt) {
  let i = Pn(t, Mn(e, r));
  An[e](i);
  return Nn(i, jn(n.materials[e].base), jn(n.materials[e].shade), jn(n.accent));
}
function In(e, t, n = Jt) {
  let r = Pn(e, Mn(`brick`, n));
  cn(r, kn);
  return Nn(r, jn(t.materials.stone.base), jn(t.materials.stone.shade), jn(t.accent));
}
function Ln(e, t = Jt) {
  let n = Zt.noiseTileM;
  let r = (t, r) => {
    let i = new Float32Array(e * e);
    t.forEach((t, a) => nn(i, e, t.perMX * n, t.perMY * n, r + a * 101, t.weight));
    return i;
  };
  let i = r(Zt.peelOctaves, Mn(`plasterPeel`, t));
  let a = r(Zt.patchOctaves, Mn(`plasterPatch`, t));
  let o = new Uint8ClampedArray(e * e * 4);
  for (let t = 0; t < e * e; t += 1) {
    o[t * 4] = Math.round(i[t] * 255);
    o[t * 4 + 1] = Math.round(a[t] * 255);
    o[t * 4 + 3] = 255;
  }
  return o;
}
var Rn = `
uniform sampler2D clutchBrickMap;
uniform sampler2D clutchPlinthMap;
uniform sampler2D clutchNoiseMap;
uniform float clutchPlinthHeight;
varying float vClutchHeight;
`;
var zn = e => `
#ifdef USE_MAP
  vec4 clutchPlaster = texture2D(map, vMapUv);
  vec2 clutchWall = vMapUv * ${e.toFixed(1)};
  float clutchH = vClutchHeight;
  vec2 clutchNoiseRg = texture2D(clutchNoiseMap, clutchWall / ${Zt.noiseTileM.toFixed(1)}).rg;
  float clutchN = clutchNoiseRg.r;
  float clutchLine = clutchPlinthHeight + ${Zt.peelBaseM.toFixed(2)} + smoothstep(0.3, 0.75, clutchN) * ${Zt.peelSpreadM.toFixed(2)};
  float clutchAa = max(fwidth(clutchH - clutchLine), 0.004);
  float clutchBand = 1.0 - smoothstep(clutchLine - clutchAa, clutchLine + clutchAa, clutchH);
  float clutchPatchN = clutchNoiseRg.g;
  float clutchPatchAa = max(fwidth(clutchPatchN), 0.002);
  float clutchPatch = smoothstep(${Zt.patchThreshold.toFixed(2)} - clutchPatchAa, ${Zt.patchThreshold.toFixed(2)} + clutchPatchAa, clutchPatchN) * (1.0 - smoothstep(${(Zt.patchTopM - 1).toFixed(1)}, ${Zt.patchTopM.toFixed(1)}, clutchH));
  float clutchBricks = max(clutchBand, clutchPatch);
  vec2 clutchLocal = vec2(clutchWall.x, clutchH) / ${Zt.repeatM.toFixed(1)};
  vec4 clutchBrick = texture2D(clutchBrickMap, clutchLocal);
  vec4 clutchPlinth = texture2D(clutchPlinthMap, clutchLocal);
  float clutchUnder = clutchBand * smoothstep(clutchLine - 0.12, clutchLine - 0.01, clutchH);
  clutchBrick.rgb *= 0.93 - 0.28 * clutchUnder;
  float clutchLip = smoothstep(clutchLine, clutchLine + 0.03, clutchH) * (1.0 - smoothstep(clutchLine + 0.03, clutchLine + 0.07, clutchH));
  clutchPlaster.rgb *= 1.0 + 0.1 * clutchLip;
  vec4 clutchTexel = mix(clutchPlaster, clutchBrick, clutchBricks);
  float clutchBaseAa = max(fwidth(clutchH), 0.004);
  float clutchBase = 1.0 - smoothstep(clutchPlinthHeight - clutchBaseAa, clutchPlinthHeight + clutchBaseAa, clutchH);
  float clutchCap = smoothstep(clutchPlinthHeight - 0.09, clutchPlinthHeight - 0.07, clutchH);
  clutchPlinth.rgb *= 1.0 + 0.1 * clutchCap;
  clutchTexel = mix(clutchTexel, clutchPlinth, clutchBase);
  diffuseColor *= clutchTexel;
#endif
`;
function Bn(e, t, n, r, i) {
  let a = zn(Yt.plaster.repeatM);
  e.onBeforeCompile = e => {
    e.uniforms.clutchBrickMap = {
      value: t
    };
    e.uniforms.clutchPlinthMap = {
      value: n
    };
    e.uniforms.clutchNoiseMap = {
      value: r
    };
    e.uniforms.clutchPlinthHeight = {
      value: i
    };
    e.vertexShader = e.vertexShader.replace(`#include <common>`, `#include <common>
attribute float clutchHeight;
varying float vClutchHeight;`).replace(`#include <begin_vertex>`, `#include <begin_vertex>
  vClutchHeight = clutchHeight;`);
    e.fragmentShader = e.fragmentShader.replace(`#include <common>`, `#include <common>\n${Rn}`).replace(`#include <map_fragment>`, a);
  };
  e.customProgramCacheKey = () => `clutch-plaster-v2`;
}
function Vn(e, t, n, r, i = we) {
  let a = document.createElement(`canvas`);
  a.width = t;
  a.height = t;
  let o = a.getContext(`2d`);
  if (o) {
    let e = o.createImageData(t, t);
    e.data.set(n());
    o.putImageData(e, 0, 0);
  }
  let s = new J(a);
  s.name = e;
  s.colorSpace = i;
  s.wrapS = E;
  s.wrapT = E;
  s.anisotropy = r;
  return s;
}
function Hn(e, t) {
  let n = t.lowEnd ? 4 : 8;
  let r = Math.max(1, Math.min(n, t.maxAnisotropy ?? 1));
  let i = e => t.lowEnd ? Kt.lowEnd : qt.has(e) ? Kt.floor : Kt.normal;
  let a = {};
  let o = {};
  for (let n of Ke) {
    let a = i(n);
    o[n] = Vn(`clutch-${n}`, a, () => Fn(n, a, e, t.seed), r);
  }
  let s = t.lowEnd ? Kt.lowEnd : Kt.normal;
  let c = Vn(`clutch-brick`, s, () => In(s, e, t.seed), r);
  let l = t.lowEnd ? Zt.noiseSize.lowEnd : Zt.noiseSize.normal;
  let u = Vn(`clutch-plaster-noise`, l, () => Ln(l, t.seed), 1, ``);
  for (let e of Ke) {
    let n = o[e];
    let r = t.lowEnd ? 0 : Xt[e];
    let i = new Y({
      map: n,
      vertexColors: true
    });
    if (r > 0) {
      i.bumpMap = n;
      i.bumpScale = r;
    }
    if (e === `glow`) {
      i.emissive = new Q(1, 1, 1);
      i.emissiveMap = n;
      i.emissiveIntensity = 1.5;
      i.toneMapped = false;
    }
    if (e === `plaster` || e === `plasterWarm`) {
      Bn(i, c, o.stone, u, Zt.plinthM[e]);
    }
    i.name = `clutch-${e}`;
    a[e] = i;
  }
  return {
    materials: a,
    textures: o,
    brickTexture: c,
    plasterNoiseTexture: u,
    forEachTexture(e) {
      for (let t of Ke) {
        e(o[t]);
      }
      e(c);
      e(u);
    },
    dispose() {
      for (let e of Ke) {
        a[e].dispose();
        o[e].dispose();
      }
      c.dispose();
      u.dispose();
    }
  };
}
var Un = {
  min: 8,
  max: 24,
  perMeter: 40
};
var Wn = {
  normal: 18,
  lowEnd: 10
};
var Gn = {
  lat: 10,
  lon: 14,
  lowEndLat: 6,
  lowEndLon: 8
};
var Kn = 0.6;
var qn = {
  radiusM: 1.25,
  strength: 0.42,
  extentM: 0.9,
  floor: 0.42,
  flushM: 0.03
};
var Jn = 4;
var Yn = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
var Xn = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
var Zn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
var Qn = e => Math.sqrt(Zn(e, e));
var $n = e => {
  let t = Qn(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
};
var er = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n];
function tr(e, t) {
  let n = Math.abs(t[0]);
  let r = Math.abs(t[1]);
  let i = Math.abs(t[2]);
  if (r >= n && r >= i) {
    return [e[0], e[2]];
  } else if (n >= i) {
    return [e[2], e[1]];
  } else {
    return [e[0], e[1]];
  }
}
var nr = {
  kind: `project`
};
var rr = [0, 1, 0, 1];
var ir = 0.0001;
function ar(e, t) {
  let n = [];
  for (let r of e) {
    if (t[1] <= r[0] + ir || t[0] >= r[1] - ir || t[3] <= r[2] + ir || t[2] >= r[3] - ir) {
      n.push(r);
      continue;
    }
    let e = Math.max(r[0], t[0]);
    let i = Math.min(r[1], t[1]);
    let a = Math.max(r[2], t[2]);
    let o = Math.min(r[3], t[3]);
    if (e - r[0] > ir) {
      n.push([r[0], e, r[2], r[3]]);
    }
    if (r[1] - i > ir) {
      n.push([i, r[1], r[2], r[3]]);
    }
    if (a - r[2] > ir) {
      n.push([e, i, r[2], a]);
    }
    if (r[3] - o > ir) {
      n.push([e, i, o, r[3]]);
    }
  }
  return n;
}
function or(e, t, n) {
  let r = Math.max(1, Math.ceil(e / t - 0.000001));
  let i = [];
  for (let e = 0; e <= r; e += 1) {
    i.push(e / r);
  }
  if (n <= 0 || e < n * 6) {
    return i;
  }
  let a = [n / e, 1 - n / e];
  let o = [...i, ...a].sort((e, t) => e - t);
  let s = [];
  let c = n / 4 / e;
  for (let e of o) {
    let t = s[s.length - 1];
    if (t === undefined || e - t > c) {
      s.push(e);
    } else if (e === 1) {
      s[s.length - 1] = 1;
    }
  }
  return s;
}
var sr = [{
  normal: 0,
  u: 2,
  v: 1
}, {
  normal: 2,
  u: 0,
  v: 1
}, {
  normal: 1,
  u: 0,
  v: 2
}];
var cr = (e, t, n) => e.maxX >= t.minX - n && e.minX <= t.maxX + n && e.maxZ >= t.minZ - n && e.minZ <= t.maxZ + n;
var lr = e => [e.maxX - e.minX, e.maxY - e.minY, e.maxZ - e.minZ].sort((e, t) => e - t)[1] < Kn;
var ur = e => e.maxX > e.minX && e.maxY > e.minY && e.maxZ > e.minZ;
var dr = (e, t) => t === 0 ? e.minX : t === 1 ? e.minY : e.minZ;
var fr = (e, t) => t === 0 ? e.maxX : t === 1 ? e.maxY : e.maxZ;
var pr = e => e.shape === `box` && e.bevel && e.bevel > 0 ? Math.min(e.bevel, Math.min(e.maxX - e.minX, e.maxY - e.minY, e.maxZ - e.minZ) * 0.45) : 0;
var mr = class e {
  buffers = new Map();
  occluders = [];
  baseSegmentM;
  baseEdgeRowM;
  aoBounds;
  segmentM;
  edgeRowM;
  flat;
  lowEnd;
  uvSpec;
  owner = -1;
  constructor(e) {
    this.flat = e.flat ?? false;
    this.baseSegmentM = this.flat ? Infinity : e.segmentM ?? 2;
    this.baseEdgeRowM = this.flat ? 0 : e.edgeRowM ?? 0.4;
    this.segmentM = this.baseSegmentM;
    this.edgeRowM = this.baseEdgeRowM;
    this.aoBounds = e.aoBounds;
    this.lowEnd = e.lowEnd ?? false;
    this.uvSpec = {
      ...Yt,
      ...e.uv
    };
  }
  result() {
    return this.buffers;
  }
  setOccluders(e) {
    this.occluders = e.filter(e => e.shape === `box` && ur(e) && pr(e) === 0);
  }
  setOwner(e) {
    this.owner = e;
  }
  target(e) {
    let t = this.buffers.get(e);
    if (!t) {
      t = {
        positions: [],
        normals: [],
        uvs: [],
        indices: [],
        colors: [],
        heights: [],
        owners: []
      };
      this.buffers.set(e, t);
    }
    return t;
  }
  vertex(e, t, n, r, i) {
    let a = e.positions.length / 3;
    e.positions.push(t[0], t[1], t[2]);
    e.normals.push(n[0], n[1], n[2]);
    e.uvs.push(r, i);
    e.colors.push(1, 1, 1);
    e.heights.push(99);
    e.owners.push(this.owner);
    return a;
  }
  uvOf(e, t, n, r, i) {
    let a = this.uvSpec[e];
    if (a.mode === `fit`) {
      return [r[0], r[1]];
    }
    let [o, s] = i ?? tr(t, n);
    return [o / a.repeatM, s / a.repeatM];
  }
  triangleIndices(e, t, n, r, i) {
    let a = e.positions;
    let o = [a[t * 3], a[t * 3 + 1], a[t * 3 + 2]];
    let s = Xn(Yn([a[n * 3], a[n * 3 + 1], a[n * 3 + 2]], o), Yn([a[r * 3], a[r * 3 + 1], a[r * 3 + 2]], o));
    if (!(Qn(s) < 1e-10)) {
      if (Zn(s, i) < 0) {
        e.indices.push(t, r, n);
      } else {
        e.indices.push(t, n, r);
      }
    }
  }
  quad(e, t, n, r, i, a, o = nr, s = rr, c, l) {
    let u = this.target(e);
    let d = this.uvSpec[e];
    let f = $n(Xn(Yn(n, t), Yn(i, t)));
    let p = Zn(f, a) < 0;
    if (p) {
      f = [-f[0], -f[1], -f[2]];
    }
    let m = c ?? or(Qn(Yn(n, t)), this.segmentM, 0);
    let h = l ?? or(Qn(Yn(i, t)), this.segmentM, 0);
    let g = u.positions.length / 3;
    for (let e of h) {
      let a = er(t, i, e);
      let c = er(n, r, e);
      for (let t of m) {
        let n = er(a, c, t);
        let r;
        let i;
        if (d.mode === `fit`) {
          r = s[0] + (s[1] - s[0]) * t;
          i = s[2] + (s[3] - s[2]) * e;
        } else if (o.kind === `local`) {
          let n = o.corners;
          let a = n[0] + (n[6] - n[0]) * e;
          let s = n[1] + (n[7] - n[1]) * e;
          let c = n[2] + (n[4] - n[2]) * e;
          let l = n[3] + (n[5] - n[3]) * e;
          r = (a + (c - a) * t) / d.repeatM;
          i = (s + (l - s) * t) / d.repeatM;
        } else {
          let [e, t] = tr(n, f);
          r = e / d.repeatM;
          i = t / d.repeatM;
        }
        this.vertex(u, n, f, r, i);
      }
    }
    let _ = m.length;
    for (let e = 0; e < h.length - 1; e += 1) {
      for (let t = 0; t < m.length - 1; t += 1) {
        let n = g + e * _ + t;
        let r = n + 1;
        let i = n + _;
        let a = i + 1;
        if (p) {
          u.indices.push(n, a, r, n, i, a);
        } else {
          u.indices.push(n, r, a, n, a, i);
        }
      }
    }
  }
  triangle(e, t, n, r, i) {
    let a = this.target(e);
    let o = $n(Xn(Yn(n, t), Yn(r, t)));
    if (Zn(o, i) < 0) {
      o = [-o[0], -o[1], -o[2]];
    }
    let s = [[0, 0], [1, 0], [0.5, 1]];
    let c = [t, n, r].map((t, n) => {
      let [r, i] = this.uvOf(e, t, o, s[n]);
      return this.vertex(a, t, o, r, i);
    });
    this.triangleIndices(a, c[0], c[1], c[2], i);
  }
  box(e) {
    let t = e.material;
    let n = ir;
    let r = this.occluders.filter(t => t !== e && t.minX <= e.maxX + n && t.maxX >= e.minX - n && t.minY <= e.maxY + n && t.maxY >= e.minY - n && t.minZ <= e.maxZ + n && t.maxZ >= e.minZ - n);
    for (let {
      normal: n,
      u: i,
      v: a
    } of sr) {
      for (let o of [1, -1]) {
        let s = o > 0 ? fr(e, n) : dr(e, n);
        let c = [[dr(e, i), fr(e, i), dr(e, a), fr(e, a)]];
        for (let e of r) {
          if ((o > 0 ? dr(e, n) <= s + ir && fr(e, n) > s + ir : fr(e, n) >= s - ir && dr(e, n) < s - ir) && (c = ar(c, [dr(e, i), fr(e, i), dr(e, a), fr(e, a)]), c.length === 0)) {
            break;
          }
        }
        let l = [dr(e, i), fr(e, i), dr(e, a), fr(e, a)];
        let u = [0, 0, 0];
        u[n] = o;
        for (let e of c) {
          let r = (e, t) => {
            let r = [0, 0, 0];
            r[n] = s;
            r[i] = e;
            r[a] = t;
            return r;
          };
          let o = [(e[0] - l[0]) / (l[1] - l[0]), (e[1] - l[0]) / (l[1] - l[0]), (e[2] - l[2]) / (l[3] - l[2]), (e[3] - l[2]) / (l[3] - l[2])];
          this.quad(t, r(e[0], e[2]), r(e[1], e[2]), r(e[1], e[3]), r(e[0], e[3]), u, nr, o, or(e[1] - e[0], this.segmentM, this.edgeRowM), or(e[3] - e[2], this.segmentM, this.edgeRowM));
        }
      }
    }
  }
  bevelBox(e, t) {
    let n = e.material;
    let r = [e.minX, e.minY, e.minZ];
    let i = [e.maxX, e.maxY, e.maxZ];
    let a = (e, t) => t > 0 ? i[e] : r[e];
    for (let {
      normal: e,
      u: o,
      v: s
    } of sr) {
      for (let c of [1, -1]) {
        let l = [0, 0, 0];
        l[e] = c;
        let u = (t, n) => {
          let r = [0, 0, 0];
          r[e] = a(e, c);
          r[o] = t;
          r[s] = n;
          return r;
        };
        let d = r[o] + t;
        let f = i[o] - t;
        let p = r[s] + t;
        let m = i[s] - t;
        let h = t / (i[o] - r[o]);
        let g = t / (i[s] - r[s]);
        this.quad(n, u(d, p), u(f, p), u(f, m), u(d, m), l, nr, [h, 1 - h, g, 1 - g], or(f - d, this.segmentM, this.edgeRowM), or(m - p, this.segmentM, this.edgeRowM));
      }
    }
    let o = [0.04, 0.5];
    let s = (e, t) => tr(e, t[0] !== 0 || t[2] !== 0 ? [t[0], 0, t[2]] : t);
    let c = [[0, 1, 2], [0, 2, 1], [1, 2, 0]];
    let l = this.target(n);
    for (let [e, u, d] of c) {
      for (let c of [1, -1]) {
        for (let f of [1, -1]) {
          let p = [0, 0, 0];
          p[e] = c;
          p[u] = f;
          let m = $n(p);
          let h = (n, r) => {
            let i = [0, 0, 0];
            i[e] = n ? a(e, c) : a(e, c) - c * t;
            i[u] = n ? a(u, f) - f * t : a(u, f);
            i[d] = r;
            return i;
          };
          let g = r[d] + t;
          let _ = i[d] - t;
          let v = [h(true, g), h(true, _), h(false, _), h(false, g)].map(e => {
            let [t, r] = this.uvOf(n, e, m, o, s(e, m));
            return this.vertex(l, e, m, t, r);
          });
          this.triangleIndices(l, v[0], v[1], v[2], p);
          this.triangleIndices(l, v[0], v[2], v[3], p);
        }
      }
    }
    for (let e of [1, -1]) {
      for (let r of [1, -1]) {
        for (let i of [1, -1]) {
          let c = [e, r, i];
          let u = $n(c);
          let d = a(0, e);
          let f = a(1, r);
          let p = a(2, i);
          let m = [[d, f - r * t, p - i * t], [d - e * t, f, p - i * t], [d - e * t, f - r * t, p]].map(e => {
            let [t, r] = this.uvOf(n, e, u, o, s(e, u));
            return this.vertex(l, e, u, t, r);
          });
          this.triangleIndices(l, m[0], m[1], m[2], c);
        }
      }
    }
  }
  static frame(e) {
    if (e === `x`) {
      return (e, t, n) => [e, n, t];
    } else {
      return (e, t, n) => [t, n, e];
    }
  }
  cylinder(e) {
    let t = e.axis ?? `y`;
    let n = e.material;
    let r = this.uvSpec[n];
    let i = t === `y` ? (e, t, n) => [t, e, n] : t === `x` ? (e, t, n) => [e, n, t] : (e, t, n) => [t, n, e];
    let a = t === `y` ? {
      a0: e.minY,
      a1: e.maxY,
      s0: e.minX,
      s1: e.maxX,
      t0: e.minZ,
      t1: e.maxZ
    } : t === `x` ? {
      a0: e.minX,
      a1: e.maxX,
      s0: e.minZ,
      s1: e.maxZ,
      t0: e.minY,
      t1: e.maxY
    } : {
      a0: e.minZ,
      a1: e.maxZ,
      s0: e.minX,
      s1: e.maxX,
      t0: e.minY,
      t1: e.maxY
    };
    let o = (a.s0 + a.s1) / 2;
    let s = (a.t0 + a.t1) / 2;
    let c = (a.s1 - a.s0) / 2;
    let l = (a.t1 - a.t0) / 2;
    let u = (c + l) / 2;
    let d = Math.round(u * Un.perMeter);
    let f = Math.max(Un.min, Math.min(Un.max, d));
    if (this.lowEnd) {
      f = Math.max(Un.min, Math.round(f / 2));
    }
    let p = Math.max(1, Math.ceil((a.a1 - a.a0) / this.segmentM - 0.000001));
    let m = this.target(n);
    let h = m.positions.length / 3;
    for (let e = 0; e <= p; e += 1) {
      let t = e / p;
      let n = a.a0 + (a.a1 - a.a0) * t;
      for (let e = 0; e <= f; e += 1) {
        let a = e / f * Math.PI * 2;
        let d = Math.cos(a);
        let p = Math.sin(a);
        let h = i(n, o + c * d, s + l * p);
        let g = $n(Yn(i(0, d / Math.max(c, 0.000001), p / Math.max(l, 0.000001)), i(0, 0, 0)));
        if (r.mode === `fit`) {
          this.vertex(m, h, g, e / f, t);
        } else {
          this.vertex(m, h, g, a * u / r.repeatM, n / r.repeatM);
        }
      }
    }
    let g = i(a.a0, o + c, s);
    let _ = i(a.a0, o + c * Math.cos(Math.PI * 2 / f), s + l * Math.sin(Math.PI * 2 / f));
    let v = i(a.a1, o + c, s);
    let y = Yn(i(0, 1, 0), i(0, 0, 0));
    let b = Zn(Xn(Yn(_, g), Yn(v, g)), y) < 0;
    let x = f + 1;
    for (let e = 0; e < p; e += 1) {
      for (let t = 0; t < f; t += 1) {
        let n = h + e * x + t;
        let r = n + 1;
        let i = n + x;
        let a = i + 1;
        if (b) {
          m.indices.push(n, a, r, n, i, a);
        } else {
          m.indices.push(n, r, a, n, a, i);
        }
      }
    }
    for (let e of [0, 1]) {
      let t = e === 0 ? a.a0 : a.a1;
      let r = $n(Yn(i(e === 0 ? -1 : 1, 0, 0), i(0, 0, 0)));
      let u = i(t, o, s);
      let d = m.positions.length / 3;
      let p = (e, t, i) => {
        let [a, o] = this.uvOf(n, e, r, [t, i]);
        this.vertex(m, e, r, a, o);
      };
      p(u, 0.5, 0.5);
      for (let e = 0; e < f; e += 1) {
        let n = e / f * Math.PI * 2;
        let r = Math.cos(n);
        let a = Math.sin(n);
        p(i(t, o + c * r, s + l * a), 0.5 + r * 0.5, 0.5 + a * 0.5);
      }
      let h = i(t, o + c, s);
      let g = i(t, o + c * Math.cos(Math.PI * 2 / f), s + l * Math.sin(Math.PI * 2 / f));
      let _ = Zn(Xn(Yn(h, u), Yn(g, u)), r) < 0;
      for (let e = 0; e < f; e += 1) {
        let t = d + 1 + e;
        let n = d + 1 + (e + 1) % f;
        if (_) {
          m.indices.push(d, n, t);
        } else {
          m.indices.push(d, t, n);
        }
      }
    }
  }
  gable(t) {
    let n = t.axis === `z` ? `z` : `x`;
    let r = t.material;
    let i = e.frame(n);
    let a = n === `x` ? t.minX : t.minZ;
    let o = n === `x` ? t.maxX : t.maxZ;
    let s = n === `x` ? t.minZ : t.minX;
    let c = n === `x` ? t.maxZ : t.maxX;
    let l = (s + c) / 2;
    let u = t.minY;
    let d = t.maxY;
    let f = Math.hypot(l - s, d - u);
    let p = e => $n(i(0, e * (d - u), l - s));
    let m = () => ({
      kind: `local`,
      corners: [a, 0, o, 0, o, f, a, f]
    });
    this.quad(r, i(a, s, u), i(o, s, u), i(o, l, d), i(a, l, d), p(-1), m());
    this.quad(r, i(o, c, u), i(a, c, u), i(a, l, d), i(o, l, d), p(1), m());
    this.triangle(r, i(a, s, u), i(a, c, u), i(a, l, d), i(-1, 0, 0));
    this.triangle(r, i(o, c, u), i(o, s, u), i(o, l, d), i(1, 0, 0));
    this.quad(r, i(a, s, u), i(a, c, u), i(o, c, u), i(o, s, u), [0, -1, 0]);
  }
  wedge(t) {
    let n = t.rise ?? `+x`;
    let r = n === `+x` || n === `-x` ? `x` : `z`;
    let i = e.frame(r);
    let a = t.material;
    let o = n === `+x` || n === `+z`;
    let s = r === `x` ? o ? t.minX : t.maxX : o ? t.minZ : t.maxZ;
    let c = r === `x` ? o ? t.maxX : t.minX : o ? t.maxZ : t.minZ;
    let l = r === `x` ? t.minZ : t.minX;
    let u = r === `x` ? t.maxZ : t.maxX;
    let d = t.minY;
    let f = t.maxY;
    let p = Math.sign(c - s) || 1;
    let m = Math.abs(c - s);
    let h = Math.hypot(m, f - d);
    this.quad(a, i(s, l, d), i(s, u, d), i(c, u, f), i(c, l, f), $n(i(-p * (f - d), 0, m)), {
      kind: `local`,
      corners: [l, 0, u, 0, u, h, l, h]
    });
    this.quad(a, i(c, l, d), i(c, u, d), i(c, u, f), i(c, l, f), i(p, 0, 0));
    this.quad(a, i(s, l, d), i(c, l, d), i(c, u, d), i(s, u, d), [0, -1, 0]);
    this.triangle(a, i(s, l, d), i(c, l, d), i(c, l, f), i(0, -1, 0));
    this.triangle(a, i(s, u, d), i(c, u, d), i(c, u, f), i(0, 1, 0));
  }
  archFrame(t) {
    let n = t.axis === `z` ? `z` : `x`;
    let r = n === `x` ? t.minX : t.minZ;
    let i = n === `x` ? t.maxX : t.maxZ;
    let a = n === `x` ? t.minZ : t.minX;
    let o = n === `x` ? t.maxZ : t.maxX;
    let s = Math.min((o - a) / 2, t.maxY - t.minY);
    let c = this.lowEnd ? Wn.lowEnd : Wn.normal;
    return {
      at: e.frame(n),
      a0: r,
      a1: i,
      c0: a,
      c1: o,
      cm: (a + o) / 2,
      y0: t.minY,
      y1: t.maxY,
      radius: s,
      segments: c
    };
  }
  sweep(e, t, n, r, i, a) {
    let o = this.target(e);
    let s = 0;
    let c = [];
    for (let l = 0; l < i.length; l += 1) {
      if (l > 0) {
        s += Math.hypot(i[l][0] - i[l - 1][0], i[l][1] - i[l - 1][1]);
      }
      let [u, d] = i[l];
      let f = $n(Yn(t(0, a[l][0], a[l][1]), t(0, 0, 0)));
      let p = l / (i.length - 1);
      let m = t(n, u, d);
      let h = t(r, u, d);
      let [g, _] = this.uvOf(e, m, f, [p, 0], [s, 0]);
      let [v, y] = this.uvOf(e, h, f, [p, 1], [s, r - n]);
      c.push([this.vertex(o, m, f, g, _), this.vertex(o, h, f, v, y)]);
    }
    for (let e = 0; e < c.length - 1; e += 1) {
      let [t, n] = c[e];
      let [r, i] = c[e + 1];
      let a = $n([o.normals[t * 3] + o.normals[r * 3], o.normals[t * 3 + 1] + o.normals[r * 3 + 1], o.normals[t * 3 + 2] + o.normals[r * 3 + 2]]);
      this.triangleIndices(o, t, n, i, a);
      this.triangleIndices(o, t, i, r, a);
    }
  }
  capTriangle(e, t, n, r, i, a) {
    let o = this.target(e);
    let s = $n(Yn(t(r, 0, 0), t(0, 0, 0)));
    let c = a.map(([r, a]) => {
      let c = t(n, r, a);
      let [l, u] = this.uvOf(e, c, s, [(r - i[0]) / (i[1] - i[0]), (a - i[2]) / (i[3] - i[2])]);
      return this.vertex(o, c, s, l, u);
    });
    this.triangleIndices(o, c[0], c[1], c[2], s);
  }
  arch(e) {
    let t = e.material;
    let {
      at: n,
      a0: r,
      a1: i,
      cm: a,
      y0: o,
      radius: s,
      segments: c
    } = this.archFrame(e);
    let l = e.ring === undefined ? 0 : Math.max(0, s - e.ring);
    let u = [a - s, a + s, o, o + s];
    let d = [];
    let f = [];
    let p = [];
    let m = [];
    for (let e = 0; e <= c; e += 1) {
      let t = Math.PI * e / c;
      let n = Math.cos(t);
      let r = Math.sin(t);
      d.push([a + s * n, o + s * r]);
      f.push([a + l * n, o + l * r]);
      p.push([n, r]);
      m.push([-n, -r]);
    }
    for (let [e, s] of [[r, -1], [i, 1]]) {
      for (let r = 0; r < c; r += 1) {
        if (l > 0) {
          this.capTriangle(t, n, e, s, u, [f[r], d[r], d[r + 1]]);
          this.capTriangle(t, n, e, s, u, [f[r], d[r + 1], f[r + 1]]);
        } else {
          this.capTriangle(t, n, e, s, u, [[a, o], d[r], d[r + 1]]);
        }
      }
    }
    this.sweep(t, n, r, i, d, p);
    if (l > 0) {
      this.sweep(t, n, r, i, f, m);
      this.quad(t, n(r, a + l, o), n(r, a + s, o), n(i, a + s, o), n(i, a + l, o), [0, -1, 0]);
      this.quad(t, n(r, a - s, o), n(r, a - l, o), n(i, a - l, o), n(i, a - s, o), [0, -1, 0]);
    } else {
      this.quad(t, n(r, a - s, o), n(r, a + s, o), n(i, a + s, o), n(i, a - s, o), [0, -1, 0]);
    }
  }
  archFill(e) {
    let t = e.material;
    let {
      at: n,
      a0: r,
      a1: i,
      c0: a,
      c1: o,
      cm: s,
      y0: c,
      y1: l,
      radius: u,
      segments: d
    } = this.archFrame(e);
    let f = [a, o, c, l];
    let p = Math.atan2(l - c, o - s);
    let m = new Set();
    for (let e = 0; e <= d; e += 1) {
      m.add(Math.PI * e / d);
    }
    m.add(p);
    m.add(Math.PI - p);
    let h = [...m].sort((e, t) => e - t);
    let g = [];
    let _ = [];
    let v = [];
    for (let e of h) {
      let t = Math.cos(e);
      let n = Math.sin(e);
      g.push([s + u * t, c + u * n]);
      v.push([-t, -n]);
      if (e <= p + 1e-9) {
        _.push([o, c + (o - s) * n / Math.max(t, 1e-9)]);
      } else if (e >= Math.PI - p - 1e-9) {
        _.push([a, c + (s - a) * n / Math.max(-t, 1e-9)]);
      } else {
        _.push([s + (l - c) * t / n, l]);
      }
    }
    for (let [e, a] of [[r, -1], [i, 1]]) {
      for (let r = 0; r < h.length - 1; r += 1) {
        this.capTriangle(t, n, e, a, f, [g[r], _[r], _[r + 1]]);
        this.capTriangle(t, n, e, a, f, [g[r], _[r + 1], g[r + 1]]);
      }
    }
    this.sweep(t, n, r, i, g, v);
    this.quad(t, n(r, o, c + u * 0), n(i, o, c), n(i, o, l), n(r, o, l), Yn(n(0, 1, 0), n(0, 0, 0)));
    this.quad(t, n(r, a, c), n(i, a, c), n(i, a, l), n(r, a, l), Yn(n(0, -1, 0), n(0, 0, 0)));
    this.quad(t, n(r, a, l), n(i, a, l), n(i, o, l), n(r, o, l), [0, 1, 0]);
    if (s - u > a + 0.000001) {
      this.quad(t, n(r, a, c), n(i, a, c), n(i, s - u, c), n(r, s - u, c), [0, -1, 0]);
    }
    if (s + u < o - 0.000001) {
      this.quad(t, n(r, s + u, c), n(i, s + u, c), n(i, o, c), n(r, o, c), [0, -1, 0]);
    }
  }
  ellipsoid(e) {
    let t = e.material;
    let n = this.target(t);
    let r = (e.minX + e.maxX) / 2;
    let i = (e.minY + e.maxY) / 2;
    let a = (e.minZ + e.maxZ) / 2;
    let o = (e.maxX - e.minX) / 2;
    let s = (e.maxY - e.minY) / 2;
    let c = (e.maxZ - e.minZ) / 2;
    let l = this.lowEnd ? Gn.lowEndLat : Gn.lat;
    let u = this.lowEnd ? Gn.lowEndLon : Gn.lon;
    let d = n.positions.length / 3;
    for (let e = 0; e <= l; e += 1) {
      let d = Math.PI * e / l;
      for (let f = 0; f <= u; f += 1) {
        let p = Math.PI * 2 * f / u;
        let m = Math.sin(d) * Math.cos(p);
        let h = Math.cos(d);
        let g = Math.sin(d) * Math.sin(p);
        let _ = [r + o * m, i + s * h, a + c * g];
        let v = $n([m / Math.max(o, 0.000001), h / Math.max(s, 0.000001), g / Math.max(c, 0.000001)]);
        let [y, b] = this.uvOf(t, _, v, [f / u, 1 - e / l]);
        this.vertex(n, _, v, y, b);
      }
    }
    let f = u + 1;
    for (let e = 0; e < l; e += 1) {
      for (let t = 0; t < u; t += 1) {
        let r = d + e * f + t;
        let i = r + 1;
        let a = r + f;
        let o = a + 1;
        let s = [n.normals[a * 3], n.normals[a * 3 + 1], n.normals[a * 3 + 2]];
        this.triangleIndices(n, r, a, o, s);
        this.triangleIndices(n, r, o, i, s);
      }
    }
  }
  part(e) {
    if (!ur(e)) {
      return;
    }
    let t = !this.aoBounds || cr(e, this.aoBounds, qn.radiusM);
    let n = e.shape === `box` && lr(e);
    this.segmentM = t && !n ? this.baseSegmentM : Infinity;
    this.edgeRowM = t ? this.baseEdgeRowM : 0;
    if (e.shape === `cylinder`) {
      this.cylinder(e);
    } else if (e.shape === `gable`) {
      this.gable(e);
    } else if (e.shape === `wedge`) {
      this.wedge(e);
    } else if (e.shape === `arch`) {
      this.arch(e);
    } else if (e.shape === `archFill`) {
      this.archFill(e);
    } else if (e.shape === `ellipsoid`) {
      this.ellipsoid(e);
    } else {
      let n = t && !this.flat ? pr(e) : 0;
      if (n > 0) {
        this.bevelBox(e, n);
      } else {
        this.box(e);
      }
    }
  }
};
var hr = 2.5;
var gr = 4;
var _r = class e {
  cells = new Map();
  static key(e, t, n) {
    return ((e + 512) * 1024 + (t + 512)) * 1024 + (n + 512);
  }
  add(t, n, r, i, a, o, s) {
    for (let c = t; c <= n; c += 1) {
      for (let t = r; t <= i; t += 1) {
        for (let n = a; n <= o; n += 1) {
          let r = e.key(c, t, n);
          let i = this.cells.get(r);
          if (i) {
            i.push(s);
          } else {
            this.cells.set(r, [s]);
          }
        }
      }
    }
  }
  get(t, n, r) {
    return this.cells.get(e.key(t, n, r));
  }
};
function vr(e, t, n) {
  let r = qn.radiusM;
  let i = (e, t, r, i, a) => !n || t >= n.minX - a && e <= n.maxX + a && i >= n.minZ - a && r <= n.maxZ + a;
  let a = (e, t) => Math.floor(e / t);
  let o = new _r();
  let s = new _r();
  for (let t = 0; t < e.length; t += 1) {
    let n = e[t];
    if (!!ur(n) && !!i(n.minX, n.maxX, n.minZ, n.maxZ, r * 2)) {
      o.add(a(n.minX - r, hr), a(n.maxX + r, hr), a(n.minY - r, hr), a(n.maxY + r, hr), a(n.minZ - r, hr), a(n.maxZ + r, hr), t);
      if ((n.shape === `box` || n.shape === `wedge`) && (n.maxX - n.minX) * (n.maxZ - n.minZ) >= Jn) {
        s.add(a(n.minX, gr), a(n.maxX, gr), 0, 0, a(n.minZ, gr), a(n.maxZ, gr), t);
      }
    }
  }
  let c = [];
  let l = r * r;
  for (let n of t.values()) {
    let t = n.positions.length / 3;
    for (let u = 0; u < t; u += 1) {
      let t = n.positions[u * 3];
      let d = n.positions[u * 3 + 1];
      let f = n.positions[u * 3 + 2];
      if (!i(t, t, f, f, r)) {
        continue;
      }
      let p = n.normals[u * 3];
      let m = n.normals[u * 3 + 1];
      let h = n.normals[u * 3 + 2];
      let g = n.owners[u];
      let _ = 1;
      for (let n of o.get(a(t, hr), a(d, hr), a(f, hr)) ?? c) {
        if (n === g) {
          continue;
        }
        let i = e[n];
        let a = t < i.minX ? i.minX - t : t > i.maxX ? t - i.maxX : 0;
        let o = d < i.minY ? i.minY - d : d > i.maxY ? d - i.maxY : 0;
        let s = f < i.minZ ? i.minZ - f : f > i.maxZ ? f - i.maxZ : 0;
        let c = a * a + o * o + s * s;
        if (c >= l) {
          continue;
        }
        let u = (p > 0 ? p * (i.maxX - t) : p * (i.minX - t)) + (m > 0 ? m * (i.maxY - d) : m * (i.minY - d)) + (h > 0 ? h * (i.maxZ - f) : h * (i.minZ - f));
        if (u <= qn.flushM) {
          continue;
        }
        let v = (1 - Math.sqrt(c) / r) ** 2;
        _ *= 1 - qn.strength * v * Math.min(1, u / qn.extentM);
      }
      let v = Math.max(qn.floor, _);
      n.colors[u * 3] = v;
      n.colors[u * 3 + 1] = v;
      n.colors[u * 3 + 2] = v;
      if (Math.abs(m) >= 0.5) {
        continue;
      }
      let y = t + p * 0.06;
      let b = f + h * 0.06;
      let x = -Infinity;
      for (let t of s.get(a(y, gr), 0, a(b, gr)) ?? c) {
        if (t === g) {
          continue;
        }
        let n = e[t];
        if (n.maxY <= d + 0.05 && n.maxY > x && y >= n.minX && y <= n.maxX && b >= n.minZ && b <= n.maxZ) {
          x = n.maxY;
        }
      }
      let S = Number.isFinite(x) ? x : g >= 0 ? e[g].minY : d;
      n.heights[u] = d - S;
    }
  }
}
function yr(e, t = {}) {
  let n = new mr(t);
  n.setOccluders(e);
  for (let t = 0; t < e.length; t += 1) {
    n.setOwner(t);
    n.part(e[t]);
  }
  let r = n.result();
  vr(e, r, t.aoBounds);
  return r;
}
var br = new Set([`glow`]);
function xr(e, t, n, r) {
  let i = new K();
  i.name = `clutch-arena`;
  let a = yr(t.renderParts, r);
  let o = [];
  let s = 0;
  for (let e of Ke) {
    let t = a.get(e);
    if (!t || t.indices.length === 0) {
      continue;
    }
    let c = new fe();
    c.setAttribute(`position`, new H(t.positions, 3));
    c.setAttribute(`normal`, new H(t.normals, 3));
    c.setAttribute(`uv`, new H(t.uvs, 2));
    c.setAttribute(`color`, new H(t.colors, 3));
    c.setAttribute(`clutchHeight`, new H(t.heights, 1));
    let l = t.positions.length / 3;
    c.setIndex(l > 65535 ? new me(t.indices, 1) : new ge(t.indices, 1));
    c.computeBoundingSphere();
    c.computeBoundingBox();
    let u = new k(c, n[e]);
    u.name = `clutch-${e}`;
    u.castShadow = r.shadows && !br.has(e);
    u.receiveShadow = r.shadows && !br.has(e);
    u.matrixAutoUpdate = false;
    u.updateMatrix();
    i.add(u);
    o.push(u);
    s += t.indices.length / 3;
  }
  i.matrixAutoUpdate = false;
  i.updateMatrix();
  e.add(i);
  return {
    root: i,
    meshes: o,
    drawCalls: o.length,
    triangles: s,
    dispose() {
      for (let e of o) {
        e.geometry.dispose();
      }
      i.removeFromParent();
    }
  };
}
var Sr = 0.01;
var Cr = e => e.sourceId === `floor`;
function wr(e) {
  let t = e.filter(Cr);
  let n = e.filter(e => !Cr(e));
  let r = n.reduce((e, t) => Math.max(e, t.maxY), -Infinity);
  return {
    floors: t,
    solids: n,
    caps: n.filter(e => e.maxY >= r - Sr)
  };
}
var Tr = 0.001;
var Er = 0.002;
var Dr = e => ({
  min: [e.minX, e.minY, e.minZ],
  max: [e.maxX, e.maxY, e.maxZ]
});
function Or(e) {
  let t = e.map(Dr);
  let n = e => t.some(t => e[0] > t.min[0] && e[0] < t.max[0] && e[1] > t.min[1] && e[1] < t.max[1] && e[2] > t.min[2] && e[2] < t.max[2]);
  let r = new Map();
  let i = (e, i, a, o, s) => {
    let c = (e + 1) % 3;
    let l = (e + 2) % 3;
    let u = [o, s];
    for (let n of t) {
      if (!(i < n.min[c] - Tr) && !(i > n.max[c] + Tr) && !(a < n.min[l] - Tr) && !(a > n.max[l] + Tr)) {
        for (let t of [n.min[e], n.max[e]]) {
          if (t > o && t < s) {
            u.push(t);
          }
        }
      }
    }
    u.sort((e, t) => e - t);
    let d = [0, 0, 0];
    for (let t = 0; t + 1 < u.length; t += 1) {
      let o = u[t];
      let s = u[t + 1];
      if (s - o < Tr) {
        continue;
      }
      d[e] = (o + s) / 2;
      let f = (e, t) => {
        d[c] = i + e * Er;
        d[l] = a + t * Er;
        return n(d);
      };
      let p = f(-1, -1);
      let m = f(-1, 1);
      let h = f(1, -1);
      let g = f(1, 1);
      let _ = Number(p) + Number(m) + Number(h) + Number(g);
      if (_ !== 1 && _ !== 3 && (_ !== 2 || p !== g)) {
        continue;
      }
      let v = `${e}|${Math.round(i / Tr)}|${Math.round(a / Tr)}`;
      let y = r.get(v);
      if (!y) {
        y = {
          axis: e,
          ci: i,
          cj: a,
          spans: []
        };
        r.set(v, y);
      }
      y.spans.push([o, s]);
    }
  };
  e.forEach((e, n) => {
    let {
      min: r,
      max: a
    } = t[n];
    if (Cr(e)) {
      for (let e of [r[2], a[2]]) {
        i(0, a[1], e, r[0], a[0]);
      }
      for (let e of [r[0], a[0]]) {
        i(2, e, a[1], r[2], a[2]);
      }
      return;
    }
    for (let e of [0, 1, 2]) {
      let t = (e + 1) % 3;
      let n = (e + 2) % 3;
      for (let o of [r[t], a[t]]) {
        for (let t of [r[n], a[n]]) {
          i(e, o, t, r[e], a[e]);
        }
      }
    }
  });
  let a = [];
  let o = [0, 0, 0];
  let s = [0, 0, 0];
  for (let e of r.values()) {
    let t = (e.axis + 1) % 3;
    let n = (e.axis + 2) % 3;
    o[t] = s[t] = e.ci;
    o[n] = s[n] = e.cj;
    e.spans.sort((e, t) => e[0] - t[0]);
    let [r, i] = e.spans[0];
    let c = () => {
      o[e.axis] = r;
      s[e.axis] = i;
      a.push(o[0], o[1], o[2], s[0], s[1], s[2]);
    };
    for (let t = 1; t < e.spans.length; t += 1) {
      let [n, a] = e.spans[t];
      if (n <= i + Tr) {
        i = Math.max(i, a);
      } else {
        c();
        r = n;
        i = a;
      }
    }
    c();
  }
  return a;
}
var kr = 0.0001;
function Ar(e) {
  let t = e => [{
    solid: e,
    dir: 0,
    plane: e.maxZ,
    from: e.minX,
    to: e.maxX
  }, {
    solid: e,
    dir: 1,
    plane: e.minZ,
    from: e.minX,
    to: e.maxX
  }, {
    solid: e,
    dir: 2,
    plane: e.maxX,
    from: e.minZ,
    to: e.maxZ
  }, {
    solid: e,
    dir: 3,
    plane: e.minX,
    from: e.minZ,
    to: e.maxZ
  }];
  let n = [0, Math.PI, Math.PI / 2, -Math.PI / 2];
  let r = [];
  let i = [];
  for (let a of e) {
    let e = Math.min(ot.glowHeightM, a.maxY - a.minY);
    let o = t(a);
    if (e > 0) {
      let t = a.maxY - e / 2;
      for (let a of o) {
        let o = [[a.from, a.to]];
        for (let e of r) {
          if (e.dir !== a.dir || Math.abs(e.plane - a.plane) > kr) {
            continue;
          }
          let t = [];
          for (let [n, r] of o) {
            if (e.to <= n + kr || e.from >= r - kr) {
              t.push([n, r]);
            } else {
              if (e.from > n + kr) {
                t.push([n, e.from]);
              }
              if (e.to < r - kr) {
                t.push([e.to, r]);
              }
            }
          }
          o = t;
        }
        let s = a.dir === 0 || a.dir === 2 ? tt : -tt;
        for (let [r, c] of o) {
          let o = (r + c) / 2;
          let l = a.dir < 2;
          i.push({
            length: c - r,
            height: e,
            x: l ? o : a.plane + s,
            cy: t,
            z: l ? a.plane + s : o,
            yaw: n[a.dir]
          });
        }
      }
    }
    r.push(...o);
  }
  return i;
}
function jr(e, t, n, r) {
  let i = new K();
  i.name = `skirmish-box-arena`;
  e.add(i);
  let {
    materials: a
  } = r;
  let o = [];
  let s = e => {
    o.push(e);
    return e;
  };
  let {
    floors: c,
    solids: l,
    caps: u
  } = wr(n);
  let d = c.length > 0 ? c : n;
  let f = Infinity;
  let p = -Infinity;
  let m = Infinity;
  let h = -Infinity;
  for (let e of d) {
    f = Math.min(f, e.minX);
    p = Math.max(p, e.maxX);
    m = Math.min(m, e.minZ);
    h = Math.max(h, e.maxZ);
  }
  if (Number.isFinite(f)) {
    let e = (f + p) / 2;
    let n = (m + h) / 2;
    let r = Math.max(1, Math.hypot(p - f, h - m) / 2);
    let o = new Q(t.backdrop);
    let c = new Q(t.floor);
    let l = new Q(t.wall);
    let u = new k(s(et(o.clone().lerp(c, 0.35), c.clone().lerp(l, 0.25), r)), a.floor);
    u.name = `skirmish-box-floor`;
    u.position.set(e, -Xe, n);
    i.add(u);
    let d = new xe(s(Qe(r * 1.1)), a.grid);
    d.name = `skirmish-box-grid`;
    d.position.set(e, 0, n);
    d.renderOrder = -1;
    i.add(d);
  }
  let g = Je(l.map(qe));
  if (g) {
    let e = new k(s(g), a.solids);
    e.name = `skirmish-box-solids`;
    i.add(e);
  }
  let _ = Or(n);
  let v = s(new fe());
  v.setAttribute(`position`, new H(_, 3));
  let y = new xe(v, a.edges);
  y.name = `skirmish-box-edges`;
  y.renderOrder = -1;
  i.add(y);
  let b = Je(u.map(at));
  if (b) {
    let e = new k(s(b), a.caps);
    e.name = `skirmish-box-caps`;
    i.add(e);
  }
  let x = r.lowEnd ? null : Je(Ar(u).map(e => Ye(e.length, e.height, e.x, e.cy, e.z, e.yaw)));
  if (x) {
    let e = new k(s(x), a.glow);
    e.name = `skirmish-box-glow`;
    e.renderOrder = -1;
    i.add(e);
  }
  return {
    root: i,
    stats: () => ({
      solids: l.length,
      caps: u.length,
      edgeSegments: _.length / 6,
      glow: x !== null
    }),
    dispose() {
      e.remove(i);
      for (let e of o) {
        e.dispose();
      }
    }
  };
}
function Mr(e, t, n) {
  let r = new Q(t.text);
  let o = new Q(t.text);
  let s = new Q(t.muzzle);
  let c = new Ee(t.text, 1.35);
  let l = new M(t.text, 1.5);
  l.position.set(-4, 8, 4);
  let u = new M(t.muzzle, 0.55);
  u.position.set(3, -2, -6);
  e.add(c, l, u);
  let d = it(t);
  let f = new N(d.frame.fog.clone(), 0);
  e.fog = f;
  let p = 0;
  let m = $e(e, t, {
    lowEnd: n.lowEnd,
    palette: d.frame,
    fog: false
  });
  let h = Ze(t, d.frame);
  let g = {
    horizon: 1,
    nebula: 1,
    star: 1
  };
  let _ = () => {
    let e = d.frame;
    m.applyPalette(e);
    g.horizon = e.horizonGain;
    g.nebula = e.nebulaGain;
    g.star = e.starGain;
    m.setGains(g);
    h.applyPalette(e);
    h.setLaneGain(e.laneGain);
    f.color.copy(e.fog);
    f.density = e.fogDensity;
    c.color.copy(r).lerp(e.light, a);
    l.color.copy(o).lerp(e.light, a);
    u.color.copy(s).lerp(e.light, a);
    c.intensity = e.ambient * (1 + p);
    l.intensity = e.key;
    u.intensity = e.rim;
  };
  _();
  return {
    theme: d,
    sky: m,
    fog: f,
    materials: h,
    lights: {
      ambient: c,
      key: l,
      rim: u
    },
    setTheme(e, t = 0) {
      d.mix(e);
      p = Math.max(0, Math.min(i.boost, Number.isFinite(t) ? t : 0));
      _();
    },
    setIntensity(e) {
      h.setIntensity(e);
      m.setIntensity(e);
    },
    dispose() {
      h.dispose();
      m.dispose();
    }
  };
}
var Nr = {
  rimPower: 3,
  flashColor: 16777215,
  flashGain: 0.55
};
var Pr = `valofy-agent-material-v1`;
var Fr = {
  rimPower: 3,
  noiseShare: 0.35,
  noisePerM: 13,
  edgeWidth: 0.16,
  edgeGain: 1.8
};
var Ir = e => Math.max(0, Math.min(1, e));
function Lr() {
  let e = {
    agentReveal: {
      value: 1
    },
    agentOpacity: {
      value: 1
    },
    agentDissolve: {
      value: 0
    },
    agentDissolveFrom: {
      value: new z(0, 0, 0, 1)
    },
    agentSilhouette: {
      value: new Q(0, 0, 0)
    },
    agentSilhouetteRim: {
      value: new Q(0, 0, 0)
    },
    agentDissolveEdge: {
      value: new Q(0, 0, 0)
    }
  };
  let t = e => e.toFixed(3);
  let n = {
    silhouette: null,
    rim: null,
    edge: null
  };
  return {
    patch(n) {
      Object.assign(n.uniforms, e);
      n.fragmentShader = n.fragmentShader.replace(`void main() {`, [`uniform float agentReveal;`, `uniform float agentOpacity;`, `uniform float agentDissolve;`, `uniform vec4 agentDissolveFrom;`, `uniform vec3 agentSilhouette;`, `uniform vec3 agentSilhouetteRim;`, `uniform vec3 agentDissolveEdge;`, `float agentRvHash( vec3 p ) {`, `  p = fract( p * 0.3183099 + 0.1 ) * 17.0;`, `  return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) );`, `}`, `float agentRvNoise( vec3 p ) {`, `  vec3 i = floor( p );`, `  vec3 u = fract( p );`, `  u = u * u * ( 3.0 - 2.0 * u );`, `  return mix(`, `    mix( mix( agentRvHash( i ), agentRvHash( i + vec3( 1.0, 0.0, 0.0 ) ), u.x ), mix( agentRvHash( i + vec3( 0.0, 1.0, 0.0 ) ), agentRvHash( i + vec3( 1.0, 1.0, 0.0 ) ), u.x ), u.y ),`, `    mix( mix( agentRvHash( i + vec3( 0.0, 0.0, 1.0 ) ), agentRvHash( i + vec3( 1.0, 0.0, 1.0 ) ), u.x ), mix( agentRvHash( i + vec3( 0.0, 1.0, 1.0 ) ), agentRvHash( i + vec3( 1.0 ) ), u.x ), u.y ),`, `    u.z );`, `}`, `void main() {`].join(`
`)).replace(`#include <alphatest_fragment>`, [`#include <alphatest_fragment>`, `float agentRvEdge = 0.0;`, `if ( agentOpacity < 1.0 && fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) >= agentOpacity ) discard;`, `if ( agentDissolve > 0.0 ) {`, `  vec3 agentRvWorld = ( vec4( - vViewPosition, 0.0 ) * viewMatrix ).xyz + cameraPosition;`, `  float agentRvFar = clamp( distance( agentRvWorld, agentDissolveFrom.xyz ) / max( agentDissolveFrom.w, 1e-3 ), 0.0, 1.0 );`, `  float agentRvMargin = agentRvFar * ${t(1 - Fr.noiseShare)} + clamp( agentRvNoise( agentRvWorld * ${t(Fr.noisePerM)} ) * 1.7 - 0.35, 0.0, 1.0 ) * ${t(Fr.noiseShare)} - agentDissolve * ${t(1 + Fr.edgeWidth)};`, `  if ( agentRvMargin < 0.0 ) discard;`, `  agentRvEdge = 1.0 - smoothstep( 0.0, ${t(Fr.edgeWidth)}, agentRvMargin );`, `}`].join(`
`)).replace(`#include <opaque_fragment>`, [`{`, `  float agentRvFres = pow( 1.0 - clamp( abs( dot( normal, normalize( vViewPosition ) ) ), 0.0, 1.0 ), ${t(Fr.rimPower)} );`, `  vec3 agentRvFlat = agentSilhouette + agentSilhouetteRim * agentRvFres;`, `  vec3 agentRvGlow = agentDissolveEdge * ( agentRvEdge * ${t(Fr.edgeGain)} );`, `  #ifdef TONE_MAPPING`, `  agentRvFlat /= max( toneMappingExposure, 1e-3 );`, `  agentRvGlow /= max( toneMappingExposure, 1e-3 );`, `  #endif`, `  outgoingLight = mix( agentRvFlat, outgoingLight, agentReveal ) + agentRvGlow;`, `}`, `#include <opaque_fragment>`].join(`
`));
    },
    set(t) {
      e.agentReveal.value = Ir(t.reveal);
      e.agentOpacity.value = Ir(t.opacity);
      e.agentDissolve.value = Ir(t.dissolve);
      e.agentDissolveFrom.value.set(t.dissolveFrom.x, t.dissolveFrom.y, t.dissolveFrom.z, t.dissolveReachM);
      if (n.silhouette !== t.silhouetteColor) {
        e.agentSilhouette.value.set(n.silhouette = t.silhouetteColor);
      }
      if (n.rim !== t.silhouetteRimColor) {
        e.agentSilhouetteRim.value.set(n.rim = t.silhouetteRimColor);
      }
      if (n.edge !== t.dissolveEdgeColor) {
        e.agentDissolveEdge.value.set(n.edge = t.dissolveEdgeColor);
      }
    }
  };
}
var Rr = null;
function zr(e, t, n, r, i) {
  let a = new T(new Uint8Array([e, t, n, r]), 1, 1, De);
  a.colorSpace = i ? we : ``;
  a.needsUpdate = true;
  return a;
}
function Br() {
  Rr ??= {
    color: zr(200, 200, 200, 255, true),
    normal: zr(128, 128, 255, 255, false),
    orm: zr(255, 200, 0, 255, false)
  };
  return Rr;
}
function Vr(e) {
  let t = Array.isArray(e) ? e[0] : e;
  let n = Br();
  let r = t.metalnessMap ?? t.roughnessMap ?? t.aoMap ?? n.orm;
  return {
    map: t.map ?? n.color,
    normalMap: t.normalMap ?? n.normal,
    orm: r,
    occlusion: t.aoMap ?? r,
    metalness: typeof t.metalness == `number` ? t.metalness : 1,
    roughness: typeof t.roughness == `number` ? t.roughness : 1,
    normalScale: t.normalScale?.clone() ?? new A(1, 1),
    aoMapIntensity: typeof t.aoMapIntensity == `number` ? t.aoMapIntensity : 1
  };
}
function Hr() {
  let e = Br();
  return {
    map: e.color,
    normalMap: e.normal,
    orm: e.orm,
    occlusion: e.orm,
    metalness: 1,
    roughness: 1,
    normalScale: new A(1, 1),
    aoMapIntensity: 1
  };
}
function Ur(e, t) {
  let n = t.reveal ? Lr() : null;
  if (t.software) {
    let r = new Y({
      map: e.map,
      alphaTest: t.alphaTest ? 0.5 : 0,
      fog: false
    });
    r.name = t.alphaTest ? `agent-body-soft` : `agent-weapon-soft`;
    if (n) {
      r.onBeforeCompile = e => n.patch(e);
      r.customProgramCacheKey = () => `valofy-agent-material-soft-reveal-v1`;
    }
    return {
      material: r,
      setFlash(e) {
        r.emissive.setScalar(Math.max(0, Math.min(1, e)) * Nr.flashGain);
      },
      setRim() {},
      ...(n && {
        setReveal: n.set
      }),
      dispose: () => r.dispose()
    };
  }
  let r = {
    agentRimColor: {
      value: new Q(0, 0, 0)
    },
    agentRim: {
      value: 0
    },
    agentFlashColor: {
      value: new Q(Nr.flashColor)
    },
    agentFlash: {
      value: 0
    }
  };
  let i = new R({
    map: e.map,
    normalMap: e.normalMap,
    normalScale: e.normalScale,
    roughnessMap: e.orm,
    metalnessMap: e.orm,
    aoMap: e.occlusion,
    aoMapIntensity: e.aoMapIntensity,
    metalness: e.metalness,
    roughness: e.roughness,
    alphaTest: t.alphaTest ? 0.5 : 0,
    fog: false
  });
  i.name = t.alphaTest ? `agent-body` : `agent-weapon`;
  i.onBeforeCompile = e => {
    Object.assign(e.uniforms, r);
    e.fragmentShader = e.fragmentShader.replace(`void main() {`, `uniform vec3 agentRimColor;
uniform float agentRim;
uniform vec3 agentFlashColor;
uniform float agentFlash;
void main() {`).replace(`#include <emissivemap_fragment>`, [`#include <emissivemap_fragment>`, `float agentFres = 1.0 - clamp( dot( normal, normalize( vViewPosition ) ), 0.0, 1.0 );`, `totalEmissiveRadiance += agentRimColor * ( agentRim * pow( agentFres, ${Nr.rimPower.toFixed(1)} ) ) + agentFlashColor * agentFlash;`].join(`
`));
    n?.patch(e);
  };
  i.customProgramCacheKey = () => n ? `valofy-agent-material-reveal-v1` : Pr;
  return {
    material: i,
    setFlash(e) {
      r.agentFlash.value = Math.max(0, Math.min(1, e)) * Nr.flashGain;
    },
    setRim(e, t) {
      r.agentRimColor.value.set(e);
      r.agentRim.value = t;
    },
    ...(n && {
      setReveal: n.set
    }),
    dispose: () => i.dispose()
  };
}
var Wr = [[[1, 0.8692], [0.9955, 0.9641], [0.9509, 0.9982], [0.4131, 0.9821], [0.3854, 0.6807], [0.3026, 0.4914], [0.1947, 0.3804], [0.0547, 0.307], [-0.2885, 0.29], [-0.3262, -0.0681], [-0.463, -0.2835], [-0.6584, -0.3949], [-0.9496, -0.3951], [-0.9896, -0.4192], [-0.9832, -0.9821], [-0.413, -0.9821], [-0.3839, -0.6804], [-0.301, -0.4911], [-0.1932, -0.3801], [-0.0532, -0.3067], [0.2852, -0.2851], [0.3277, 0.0684], [0.4646, 0.2838], [0.66, 0.3952], [0.9509, 0.3957], [0.9881, 0.4173]], [[-1, 0.9987], [-0.3965, 0.9987], [-0.3965, 0.3952], [-1, 0.3952]], [[0.3964, -0.3952], [1, -0.3952], [1, -0.9987], [0.3964, -0.9987]]];
var Gr = {
  limbSides: 6,
  upperLimb: [0.86, 0.68],
  lowerLimb: [0.8, 0.58],
  neck: [0.62, 0.58],
  limbOverlap: 0.5,
  domeRing: [0.22, 0.72],
  domeTip: 0.4,
  torsoSides: 10,
  torsoWidth: [0.78, 0.7, 0.74, 0.88, 0.9, 0.8],
  torsoDepth: [0.8, 0.7, 0.72, 0.8, 0.82, 0.78],
  plate: {
    halfWidth: 0.56,
    front: [-0.8, 0.3],
    back: [-0.3, 0.8],
    chamfer: 0.24,
    standOffM: 0.006,
    thicknessM: 0.03
  },
  mark: {
    plate: 0.8,
    visor: 0.84,
    plateLiftM: 0.004,
    visorLiftM: 0.003
  },
  headFit: 0.97,
  visorHalfAngleDeg: 66,
  visorElevationDeg: [-12, 28],
  visorColumns: 3,
  visorLift: 1.035,
  visorSink: 0.9,
  tone: {
    limbLower: 0.3,
    neck: 0.55,
    extremity: 0.75,
    plate: 1,
    visor: 1,
    weapon: 1,
    mark: 0
  },
  weaponBone: `R_WeaponPoint`,
  weapon: [[-0.1, 0.42, -0.13, -0.035, -0.125, -0.045, 0.028], [0.42, 0.86, -0.108, -0.068, -0.104, -0.072, 0.015], [-0.38, -0.1, -0.1, 0, -0.125, -0.05, 0.022], [0.1, 0.2, -0.04, 0.16, -0.04, 0.15, 0.018], [-0.065, -0.005, -0.04, 0.09, -0.04, 0.075, 0.018]]
};
var Kr = class {
  positions = [];
  bones = [];
  tones = [];
  partStart = 0;
  tri(e, t, n, r, i, a, o) {
    this.positions.push(e.x, e.y, e.z, t.x, t.y, t.z, n.x, n.y, n.z);
    this.bones.push(r, i, a);
    this.tones.push(o, o, o);
  }
  quad(e, t, n, r, i, a, o, s, c) {
    this.tri(e, t, n, i, a, o, c);
    this.tri(e, n, r, i, o, s, c);
  }
  beginPart() {
    this.partStart = this.positions.length;
  }
  endPart() {
    let e = this.positions;
    let t = 0;
    let n = 0;
    let r = 0;
    let i = 0;
    let a = (e.length - this.partStart) / 3;
    if (a === 0) {
      return;
    }
    for (let t = this.partStart; t < e.length; t += 3) {
      n += e[t];
      r += e[t + 1];
      i += e[t + 2];
    }
    n /= a;
    r /= a;
    i /= a;
    for (let a = this.partStart; a < e.length; a += 9) {
      let o = e[a] - n;
      let s = e[a + 1] - r;
      let c = e[a + 2] - i;
      let l = e[a + 3] - n;
      let u = e[a + 4] - r;
      let d = e[a + 5] - i;
      let f = e[a + 6] - n;
      let p = e[a + 7] - r;
      let m = e[a + 8] - i;
      t += o * (u * m - d * p) - s * (l * m - d * f) + c * (l * p - u * f);
    }
    if (t >= 0) {
      return;
    }
    let o = this.partStart / 3;
    for (let t = this.partStart, n = o; t < e.length; t += 9, n += 3) {
      for (let n = 0; n < 3; n++) {
        let r = e[t + 3 + n];
        e[t + 3 + n] = e[t + 6 + n];
        e[t + 6 + n] = r;
      }
      let r = this.bones[n + 1];
      this.bones[n + 1] = this.bones[n + 2];
      this.bones[n + 2] = r;
      let i = this.tones[n + 1];
      this.tones[n + 1] = this.tones[n + 2];
      this.tones[n + 2] = i;
    }
  }
};
var qr = (e, t, n) => e + (t - e) * n;
var Jr = (() => {
  let e = [];
  for (let t of Wr) {
    let n = t.map(([e, t]) => new A(e, t));
    for (let [r, i, a] of w.triangulateShape(n, [])) {
      e.push(t[r], t[i], t[a]);
    }
  }
  return e;
})();
function Yr(e, t, n, r, i, a, o, s) {
  let c = Gr.tone.mark;
  let l = ([e, t]) => n.clone().addScaledVector(r, e * o).addScaledVector(i, t * o).addScaledVector(a, s);
  let u = new O();
  let d = new O();
  for (let n = 0; n < Jr.length; n += 3) {
    let r = l(Jr[n]);
    let i = l(Jr[n + 1]);
    let o = l(Jr[n + 2]);
    if (u.subVectors(i, r).cross(d.subVectors(o, r)).dot(a) >= 0) {
      e.tri(r, i, o, t, t, t, c);
    } else {
      e.tri(r, o, i, t, t, t, c);
    }
  }
}
function Xr(e, t) {
  let n = Math.min(1, Math.max(0, t)) * (e.length - 1);
  let r = Math.min(e.length - 2, Math.floor(n));
  return qr(e[r], e[r + 1], n - r);
}
function Zr(e, t) {
  let n = new O().crossVectors(e, t);
  if (n.lengthSq() < 0.000001) {
    n.crossVectors(e, Math.abs(e.x) < 0.9 ? new O(1, 0, 0) : new O(0, 1, 0));
  }
  n.normalize();
  return [n, new O().crossVectors(e, n).normalize()];
}
function Qr(e, t, n, r, i) {
  let a = [];
  for (let o = 0; o < i; o++) {
    let s = o / i * Math.PI * 2;
    a.push(e.clone().addScaledVector(t, Math.cos(s) * r).addScaledVector(n, Math.sin(s) * r));
  }
  return a;
}
function $r(e, t, n, r, i, a) {
  let o = t.length;
  for (let s = 0; s < o; s++) {
    let c = (s + 1) % o;
    e.quad(t[s], t[c], n[c], n[s], r, r, i, i, typeof a == `number` ? a : a(s));
  }
}
function ei(e, t, n, r, i, a) {
  let o = t.length;
  for (let s = 0; s < o; s++) {
    let c = (s + 1) % o;
    if (a) {
      e.tri(t[c], t[s], n, r, r, r, i);
    } else {
      e.tri(t[s], t[c], n, r, r, r, i);
    }
  }
}
function ti(e, t, n, r, i, a) {
  let o = Gr;
  let {
    def: s
  } = t;
  let c = t.y.clone().multiplyScalar(-n);
  let l = s.halfLength + s.radius * o.limbOverlap;
  let u = s.radius * r[0];
  let d = s.radius * r[1];
  let [f, p] = Zr(c, a);
  let m = e => t.center.clone().addScaledVector(c, e);
  let h = [Qr(m(-l - u * o.domeRing[0]), f, p, u * o.domeRing[1], o.limbSides), Qr(m(-l), f, p, u, o.limbSides), Qr(m(l), f, p, d, o.limbSides), Qr(m(l + d * o.domeRing[0]), f, p, d * o.domeRing[1], o.limbSides)];
  e.beginPart();
  ei(e, h[0], m(-l - u * o.domeTip), s.bone, i, true);
  for (let t = 0; t < h.length - 1; t++) {
    $r(e, h[t], h[t + 1], s.bone, s.bone, i);
  }
  ei(e, h[3], m(l + d * o.domeTip), s.bone, i, false);
  e.endPart();
}
function ni(e, t, n, r) {
  let {
    def: i
  } = t;
  let a = [t.x, t.y, t.z];
  let o = t.center.clone().sub(t.bonePos);
  let s = 0;
  if (n) {
    for (let e = 1; e < 3; e++) {
      if (i.half[e] > i.half[s]) {
        s = e;
      }
    }
  } else {
    for (let e = 1; e < 3; e++) {
      if (Math.abs(o.dot(a[e])) > Math.abs(o.dot(a[s]))) {
        s = e;
      }
    }
  }
  let c = [0, 1, 2].filter(e => e !== s);
  let l = i.half[c[0]] <= i.half[c[1]] ? c[0] : c[1];
  let u = c[0] === l ? c[1] : c[0];
  let d = a[s].clone().multiplyScalar(o.dot(a[s]) < 0 ? -1 : 1);
  let f = n ? Math.abs(o.dot(a[l])) > 0.0001 ? -o.dot(a[l]) : r.dot(a[l]) : 1;
  let p = a[l].clone().multiplyScalar(f < 0 ? -1 : 1);
  let m = a[u];
  let h = i.half[s];
  let g = i.half[l];
  let _ = i.half[u];
  let v = (e, n, r) => t.center.clone().addScaledVector(d, e * h).addScaledVector(m, n * _).addScaledVector(p, r * g);
  let y = n ? [v(-0.72, -0.6, -0.95), v(-0.72, 0.6, -0.95), v(-0.6, 0.55, 0.7), v(-0.6, -0.55, 0.7)] : [v(-0.85, -0.6, -0.6), v(-0.85, 0.6, -0.6), v(-0.85, 0.6, 0.6), v(-0.85, -0.6, 0.6)];
  let b = n ? [v(0.8, -0.5, -0.95), v(0.8, 0.5, -0.95), v(0.74, 0.45, -0.4), v(0.74, -0.45, -0.4)] : [v(0.8, -0.48, -0.28), v(0.8, 0.48, -0.28), v(0.8, 0.48, 0.28), v(0.8, -0.48, 0.28)];
  let x = Gr.tone.extremity;
  let S = i.bone;
  e.beginPart();
  $r(e, y, b, S, S, x);
  e.quad(y[3], y[2], y[1], y[0], S, S, S, S, x);
  e.quad(b[0], b[1], b[2], b[3], S, S, S, S, x);
  e.endPart();
}
function ri(e, t, n) {
  let r = Gr.tone.weapon;
  for (let [i, a, o, s, c, l, u] of Gr.weapon) {
    let d = [n(o, i, -u), n(s, i, -u), n(s, i, u), n(o, i, u)];
    let f = [n(c, a, -u), n(l, a, -u), n(l, a, u), n(c, a, u)];
    e.beginPart();
    $r(e, d, f, t, t, r);
    e.quad(d[3], d[2], d[1], d[0], t, t, t, t, r);
    e.quad(f[0], f[1], f[2], f[3], t, t, t, t, r);
    e.endPart();
  }
}
function ii(e, t, n, r, i) {
  let a = Gr.torsoSides;
  let o = [];
  let s = 2 / 2.6;
  for (let c = 0; c < a; c++) {
    let l = (c + 0.5) / a * Math.PI * 2;
    let u = Math.cos(l);
    let d = Math.sin(l);
    let f = Math.sign(d) * Math.abs(d) ** s;
    let p = Math.sign(u) * Math.abs(u) ** s;
    o.push(e.clone().addScaledVector(t, f * r).addScaledVector(n, p * i));
  }
  return o;
}
function ai(e, t, n, r, i, a) {
  let o = Gr;
  let s = [...t].sort((e, t) => e.center.dot(i) - t.center.dot(i));
  let c = s.length;
  let l = [];
  let u = s[0];
  let d = s[c - 1];
  let f = s.map((e, t) => {
    let n = c === 1 ? 0.5 : t / (c - 1);
    return {
      shape: e,
      t: n,
      w: (e.def.halfLength + e.def.radius) * Xr(o.torsoWidth, n),
      dp: e.def.radius * Xr(o.torsoDepth, n)
    };
  });
  l.push({
    ring: ii(u.center.clone().addScaledVector(i, -u.def.radius * 0.72), n, r, f[0].w * 0.62, f[0].dp * 0.6),
    bone: u.def.bone
  });
  for (let e of f) {
    l.push({
      ring: ii(e.shape.center, n, r, e.w, e.dp),
      bone: e.shape.def.bone
    });
  }
  l.push({
    ring: ii(d.center.clone().addScaledVector(i, d.def.radius * 0.55), n, r, f[c - 1].w * 0.5, f[c - 1].dp * 0.62),
    bone: d.def.bone
  });
  e.beginPart();
  ei(e, l[0].ring, u.center.clone().addScaledVector(i, -u.def.radius * 0.85), u.def.bone, 0, true);
  for (let t = 0; t < l.length - 1; t++) {
    $r(e, l[t].ring, l[t + 1].ring, l[t].bone, l[t + 1].bone, 0);
  }
  ei(e, l[l.length - 1].ring, d.center.clone().addScaledVector(i, d.def.radius * 0.7), d.def.bone, 0, false);
  e.endPart();
  let p = f.reduce((e, t) => t.shape.def.radius > e.shape.def.radius ? t : e);
  let m = p.shape.def.radius;
  let h = p.shape.center.dot(i);
  let g = o.plate.halfWidth * m;
  for (let t of [`chest`, `back`]) {
    let s = t === `chest` ? o.plate.front : o.plate.back;
    let c = h + s[0] * m;
    let l = h + s[1] * m;
    let u = (c + l) / 2;
    let d = r.clone().multiplyScalar(t === `chest` ? 1 : -1);
    let _ = f.map(e => ({
      y: e.shape.center.dot(i),
      reach: e.shape.center.dot(d) + e.dp
    }));
    let v = e => {
      if (e <= _[0].y) {
        return _[0].reach;
      }
      for (let t = 1; t < _.length; t++) {
        if (e <= _[t].y) {
          return qr(_[t - 1].reach, _[t].reach, (e - _[t - 1].y) / Math.max(0.000001, _[t].y - _[t - 1].y));
        }
      }
      return _[_.length - 1].reach;
    };
    let y = v(c);
    let b = v(l);
    let x = 0;
    let S = p;
    for (let e = 0; e < f.length; e++) {
      let {
        y: t,
        reach: n
      } = _[e];
      if (t > c && t < l) {
        x = Math.max(x, n - qr(y, b, (t - c) / (l - c)));
      }
      if (Math.abs(t - u) < Math.abs(S.shape.center.dot(i) - u)) {
        S = f[e];
      }
    }
    let C = S.shape.def.bone;
    let w = x + o.plate.standOffM;
    let T = p.shape.center.dot(n);
    let E = new O().addScaledVector(n, T).addScaledVector(i, c).addScaledVector(d, y + w);
    let D = new O().addScaledVector(n, T).addScaledVector(i, l).addScaledVector(d, b + w);
    let k = new O().subVectors(D, E);
    let A = k.length() / 2;
    k.normalize();
    let j = new O().crossVectors(i, d).normalize();
    let M = new O().crossVectors(j, k).normalize();
    if (M.dot(d) < 0) {
      M.negate();
    }
    let N = new O().addVectors(D, E).multiplyScalar(0.5);
    let P = o.plate.chamfer * g;
    let F = [[-g + P, -A], [g - P, -A], [g, -A + P], [g, A - P], [g - P, A], [-g + P, A], [-g, A - P], [-g, -A + P]];
    let I = e => F.map(([t, n]) => N.clone().addScaledVector(j, t).addScaledVector(k, n).addScaledVector(M, e));
    let L = I(-o.plate.thicknessM);
    let R = I(0);
    e.beginPart();
    ei(e, L, N.clone().addScaledVector(M, -o.plate.thicknessM), C, o.tone.plate, true);
    $r(e, L, R, C, C, o.tone.plate);
    ei(e, R, N, C, o.tone.plate, false);
    e.endPart();
    Yr(e, C, N, j, k, M, o.mark.plate * Math.min(g, A), o.mark.plateLiftM);
    a.push({
      placement: t,
      bone: C
    });
  }
}
function oi(e) {
  let t = new be();
  let n = new O();
  for (let r of e) {
    let {
      def: e
    } = r;
    n.setScalar(e.radius);
    let i = e.kind === `capsule` ? [r.center.clone().addScaledVector(r.y, e.halfLength), r.center.clone().addScaledVector(r.y, -e.halfLength)] : [r.center];
    for (let e of i) {
      t.expandByPoint(e.clone().add(n));
      t.expandByPoint(e.clone().sub(n));
    }
  }
  return t;
}
function si(e, t, n, r, i, a) {
  let o = Gr;
  let s = t[0].def.bone;
  let c = oi(t);
  let l = c.getCenter(new O());
  let u = c.getSize(new O()).multiplyScalar(o.headFit * 0.5);
  let d = e => Math.abs(e.x) * u.x + Math.abs(e.y) * u.y + Math.abs(e.z) * u.z;
  let f = d(n);
  let p = d(i);
  let m = d(r);
  let h = (e, t) => l.clone().addScaledVector(n, e.x * f * t).addScaledVector(i, e.y * p * t).addScaledVector(r, e.z * m * t);
  let g = new B(1, 1);
  let _ = g.getAttribute(`position`);
  let v = new O();
  let y = new O();
  let b = new O();
  e.beginPart();
  for (let t = 0; t < _.count; t += 3) {
    v.fromBufferAttribute(_, t);
    y.fromBufferAttribute(_, t + 1);
    b.fromBufferAttribute(_, t + 2);
    e.tri(h(v, 1), h(y, 1), h(b, 1), s, s, s, 0);
  }
  e.endPart();
  g.dispose();
  let x = o.visorColumns;
  let S = o.visorHalfAngleDeg * Math.PI / 180;
  let [C, w] = o.visorElevationDeg.map(e => e * Math.PI / 180);
  let T = [];
  let E = [C - 0.09, C, w, w + 0.09];
  for (let e = 0; e < E.length; e++) {
    let t = [];
    for (let n = -1; n <= x + 1; n++) {
      let r = e === 0 || e === E.length - 1 || n < 0 || n > x;
      let i = qr(-S, S, Math.min(x, Math.max(0, n)) / x) + (n < 0 ? -0.09 : n > x ? 0.09 : 0);
      let a = E[e];
      let s = new O(Math.sin(i) * Math.cos(a), Math.sin(a), Math.cos(i) * Math.cos(a));
      t.push(h(s, r ? o.visorSink : o.visorLift));
    }
    T.push(t);
  }
  let D = new O();
  let k = new O();
  for (let t = 0; t < T.length - 1; t++) {
    for (let n = 0; n < T[t].length - 1; n++) {
      let r = T[t][n];
      let i = T[t][n + 1];
      let a = T[t + 1][n];
      let c = T[t + 1][n + 1];
      k.crossVectors(D.subVectors(i, r), v.subVectors(c, r));
      D.copy(r).add(c).multiplyScalar(0.5).sub(l);
      if (k.dot(D) >= 0) {
        e.quad(r, i, c, a, s, s, s, s, o.tone.visor);
      } else {
        e.quad(a, c, i, r, s, s, s, s, o.tone.visor);
      }
    }
  }
  let A = 1 + Math.floor(x / 2);
  let j = T[1][A];
  let M = T[1][A + 1];
  let N = T[2][A];
  let P = T[2][A + 1];
  let F = new O().add(j).add(M).add(N).add(P).multiplyScalar(0.25);
  let I = new O().add(N).add(P).sub(j).sub(M);
  let L = I.length() / 2;
  I.normalize();
  let R = new O().crossVectors(new O().subVectors(M, j), I).normalize();
  if (R.dot(new O().subVectors(F, l)) < 0) {
    R.negate();
  }
  let z = new O().crossVectors(I, R).normalize();
  let ee = Math.min(j.distanceTo(M), N.distanceTo(P));
  Yr(e, s, F, z, I, R, o.mark.visor * Math.min(ee, L) / 2, o.mark.visorLiftM);
  a.push({
    placement: `visor`,
    bone: s
  });
}
function ci(i, a) {
  if (a.length === 0) {
    return null;
  }
  let o = r(i.boneCount);
  let s = n(i.boneCount);
  let c = n(i.boneCount);
  e(s, i, `base`, o);
  t(c, s, i, o);
  let l = e => new G(c.rot[e * 4], c.rot[e * 4 + 1], c.rot[e * 4 + 2], c.rot[e * 4 + 3]);
  let u = e => new O(c.pos[e * 3], c.pos[e * 3 + 1], c.pos[e * 3 + 2]);
  let d = a.map(e => {
    let t = l(e.bone);
    let n = u(e.bone);
    let r = t.clone().multiply(new G(e.rot[0], e.rot[1], e.rot[2], e.rot[3]));
    return {
      def: e,
      bonePos: n,
      center: new O(e.center[0], e.center[1], e.center[2]).applyQuaternion(t).add(n),
      x: new O(1, 0, 0).applyQuaternion(r),
      y: new O(0, 1, 0).applyQuaternion(r),
      z: new O(0, 0, 1).applyQuaternion(r)
    };
  });
  let f = new O(0, 1, 0);
  let p = new O();
  for (let e of d) {
    if (e.def.kind !== `box` || e.def.zone !== `legs`) {
      continue;
    }
    let t = e.center.clone().sub(e.bonePos);
    t.y = 0;
    if (t.lengthSq() > 0.000001) {
      p.add(t.normalize());
    }
  }
  if (p.lengthSq() < 0.000001) {
    p.set(0, 0, -1);
  }
  p.normalize();
  let m = new O().crossVectors(p, f).normalize();
  let h = new Set(d.filter(e => e.def.kind === `sphere`).map(e => e.def.bone));
  let g = d.filter(e => e.def.kind !== `box` && h.has(e.def.bone));
  let _ = e => e.def.kind === `capsule` && !h.has(e.def.bone) && e.def.zone !== `head` && Math.abs(e.y.dot(m)) > 0.75;
  let v = d.filter(_);
  let y = d.filter(e => e.def.kind === `capsule` && !h.has(e.def.bone) && !_(e));
  let b = new Set(y.filter(e => e.def.zone !== `head`).map(e => e.def.bone));
  let x = e => {
    for (let t = i.parents[e]; t >= 0; t = i.parents[t]) {
      if (b.has(t)) {
        return true;
      }
    }
    return false;
  };
  let S = new Kr();
  let C = [];
  if (v.length > 0) {
    ai(S, v, m, p, f, C);
  }
  let w = Gr;
  for (let e of y) {
    let t = e.bonePos.clone().sub(e.center).dot(e.y);
    let n = e.def.zone === `head`;
    let r = !n && x(e.def.bone);
    ti(S, e, t >= 0 ? 1 : -1, n ? w.neck : r ? w.lowerLimb : w.upperLimb, n ? w.tone.neck : r ? w.tone.limbLower : 0, p);
  }
  for (let e of d) {
    if (e.def.kind === `box`) {
      ni(S, e, e.def.zone === `legs`, f);
    }
  }
  if (g.length > 0) {
    si(S, g, m, p, f, C);
  }
  let T = i.index.get(w.weaponBone);
  if (T !== undefined && S.positions.length > 0) {
    let e = l(T);
    let t = u(T);
    ri(S, T, (n, r, i) => new O(n, r, i).applyQuaternion(e).add(t));
  }
  if (S.positions.length === 0) {
    return null;
  }
  let E = S.positions.length / 3;
  let D = new fe();
  D.setAttribute(`position`, new q(Float32Array.from(S.positions), 3));
  D.setAttribute(`figureBone`, new q(Float32Array.from(S.bones), 1));
  D.setAttribute(`figureTone`, new q(Float32Array.from(S.tones), 1));
  let k = E > 0 ? Re(D, 0.00001) : D;
  D.dispose();
  k.computeVertexNormals();
  let A = k.getAttribute(`position`);
  let j = k.getAttribute(`normal`);
  let M = k.getAttribute(`figureBone`);
  let N = A.count;
  let P = new Uint16Array(N * 4);
  let F = new Float32Array(N * 4);
  let I = new Map();
  let L = new O();
  for (let e = 0; e < N; e++) {
    let t = Math.round(M.getX(e));
    let n = I.get(t);
    if (!n) {
      n = {
        q: l(t).invert(),
        p: u(t)
      };
      I.set(t, n);
    }
    L.fromBufferAttribute(A, e).sub(n.p).applyQuaternion(n.q);
    A.setXYZ(e, L.x, L.y, L.z);
    L.fromBufferAttribute(j, e).applyQuaternion(n.q);
    j.setXYZ(e, L.x, L.y, L.z);
    P[e * 4] = t;
    F[e * 4] = 1;
  }
  k.deleteAttribute(`figureBone`);
  k.setAttribute(`skinIndex`, new ge(P, 4));
  k.setAttribute(`skinWeight`, new H(F, 4));
  k.name = `agent-dummy`;
  k.userData.marks = C;
  return k;
}
var li = {
  toneFloor: 0.1,
  shadow: 0.2,
  bandFrom: 0.34,
  bandTo: 0.7,
  sky: 0.16,
  gain: 0.8,
  sheen: 0.03,
  rimWhiten: 0.3,
  rimStrength: 0.4,
  rimPower: 3
};
var ui = `valofy-agent-dummy-v1`;
function di(e = {}) {
  let t = e.reveal ? Lr() : null;
  let n = li;
  let r = new Y({
    color: 16777215,
    fog: false,
    flatShading: true
  });
  r.name = `agent-dummy`;
  let i = new Q(0, 0, 0);
  let a = {
    value: 0
  };
  let o = e => e.toFixed(3);
  r.onBeforeCompile = e => {
    e.uniforms.figureRimColor = {
      value: i
    };
    e.uniforms.figureRim = a;
    e.vertexShader = e.vertexShader.replace(`void main() {`, `attribute float figureTone;
varying float vFigureTone;
varying vec3 vFigureNormal;
void main() {`).replace(`#include <defaultnormal_vertex>`, `#include <defaultnormal_vertex>
vFigureTone = figureTone;
vFigureNormal = normalize( transformedNormal );`);
    e.fragmentShader = e.fragmentShader.replace(`void main() {`, `uniform vec3 figureRimColor;
uniform float figureRim;
varying float vFigureTone;
varying vec3 vFigureNormal;
void main() {`).replace(`#include <opaque_fragment>`, [`{`, `  vec3 figureKey = normalize( vec3( -0.62, 0.66, 0.42 ) );`, `  float figureHalf = 0.5 + 0.5 * dot( normal, figureKey );`, `  float figureBand = smoothstep( ${o(n.bandFrom)}, ${o(n.bandTo)}, figureHalf );`, `  float figureShade = mix( ${o(n.shadow)}, 1.0, figureBand ) + ${o(n.sky)} * normal.y;`, `  float figureToneMul = mix( 1.0, ${o(n.toneFloor)}, clamp( vFigureTone, 0.0, 1.0 ) );`, `  float figureFres = 1.0 - clamp( abs( dot( normalize( vFigureNormal ), normalize( vViewPosition ) ) ), 0.0, 1.0 );`, `  vec3 figureRimLight = mix( figureRimColor, vec3( 1.0 ), ${o(n.rimWhiten)} ) * ( figureRim * pow( figureFres, ${n.rimPower.toFixed(1)} ) );`, `  outgoingLight = ( diffuseColor.rgb * figureShade + vec3( ${o(n.sheen)} ) * figureBand ) * ( figureToneMul * ${o(n.gain)} ) + figureRimLight * figureToneMul + totalEmissiveRadiance;`, `  #ifdef TONE_MAPPING`, `  outgoingLight /= max( toneMappingExposure, 1e-3 );`, `  #endif`, `}`, `#include <opaque_fragment>`].join(`
`));
    t?.patch(e);
  };
  r.customProgramCacheKey = () => t ? `valofy-agent-dummy-reveal-v1` : ui;
  return {
    material: r,
    rimColor: i,
    rim: a,
    ...(t && {
      setReveal: t.set
    })
  };
}
var fi = new j();
var pi = new O();
var mi = new G();
var hi = new O(1, 1, 1);
function gi(e, t) {
  let n = new Set();
  for (let t of e.lods) {
    for (let e of t) {
      for (let t of e.skeleton.bones) {
        n.add(t);
      }
    }
  }
  let r = e => {
    let t = 0;
    for (let r = e.parent; r && n.has(r); r = r.parent) {
      t++;
    }
    return t;
  };
  let i = [...n].sort((e, t) => r(e) - r(t));
  let a = new Map(i.map((e, t) => [e, t]));
  e.scene.updateMatrixWorld(true);
  let o = new Int32Array(i.length);
  let s = new Int32Array(i.length);
  let c = [];
  let l = 0;
  for (let e = 0; e < i.length; e++) {
    let n = i[e];
    let r = t.index.get(n.name);
    o[e] = r ?? -1;
    if (r !== undefined) {
      l++;
    }
    let u = n.parent ? a.get(n.parent) : undefined;
    s[e] = u ?? -1;
    c.push(u === undefined ? n.matrixWorld.clone() : n.matrix.clone());
  }
  for (let e of i) {
    e.matrixAutoUpdate = false;
    e.matrixWorldAutoUpdate = false;
  }
  for (let t of e.lods) {
    for (let e of t) {
      e.frustumCulled = false;
    }
  }
  return {
    bones: i,
    core: o,
    parent: s,
    refLocal: c,
    mapped: l,
    derived: i.length - l
  };
}
function _i(e, t, n, r) {
  pi.set(t.pos[n * 3], t.pos[n * 3 + 1], t.pos[n * 3 + 2]);
  mi.set(t.rot[n * 4], t.rot[n * 4 + 1], t.rot[n * 4 + 2], t.rot[n * 4 + 3]);
  fi.compose(pi, mi, hi);
  return e.multiplyMatrices(r, fi);
}
function vi(e, t, n) {
  let {
    bones: r,
    core: i,
    parent: a,
    refLocal: o
  } = e;
  for (let e = 0; e < r.length; e++) {
    let s = r[e].matrixWorld;
    let c = i[e];
    if (c >= 0) {
      _i(s, t, c, n);
    } else {
      s.multiplyMatrices(a[e] >= 0 ? r[a[e]].matrixWorld : n, o[e]);
    }
  }
}
function yi(e, t) {
  let n = Math.min(t, e.length - 1);
  while (n > 0 && e[n].length === 0) {
    n--;
  }
  for (let t = 0; t < e.length; t++) {
    for (let r of e[t]) {
      r.visible = t === n;
    }
  }
}
var bi = {
  lod1DistanceM: 14,
  cullCenterM: 0.9,
  cullRadiusM: 2.2,
  rimStrength: 0.85,
  figureRimStrength: 0.35,
  figureRimPower: 2,
  figureShadeBase: 0.05,
  figureShadeRange: 0.95,
  figureStyledGain: 0.7
};
var xi = `valofy-agent-figure-v2`;
function Si(e = false) {
  let t = e ? Lr() : null;
  let n = new Y({
    color: 16777215,
    fog: false
  });
  n.name = `agent-hit-figure`;
  let r = new Q(0, 0, 0);
  let i = {
    value: 0
  };
  let a = {
    value: 0
  };
  let o = e => e.toFixed(3);
  n.onBeforeCompile = e => {
    e.uniforms.figureRimColor = {
      value: r
    };
    e.uniforms.figureRim = i;
    e.uniforms.figureStyled = a;
    e.fragmentShader = e.fragmentShader.replace(`void main() {`, `uniform vec3 figureRimColor;
uniform float figureRim;
uniform float figureStyled;
void main() {`).replace(`#include <emissivemap_fragment>`, [`#include <emissivemap_fragment>`, `float figureFres = 1.0 - clamp( abs( dot( normal, normalize( vViewPosition ) ) ), 0.0, 1.0 );`, `totalEmissiveRadiance += figureRimColor * ( figureRim * pow( figureFres, ${bi.figureRimPower.toFixed(1)} ) );`].join(`
`)).replace(`#include <opaque_fragment>`, [`if ( figureStyled > 0.5 ) {`, `  vec3 figureKey = normalize( vec3( -0.45, 0.6, 0.65 ) );`, `  float figureLit = pow( max( dot( normal, figureKey ), 0.0 ), 1.5 );`, `  float figureSky = 0.5 + 0.5 * normal.y;`, `  float figureShade = ${o(bi.figureShadeBase)} + ${o(bi.figureShadeRange)} * ( 0.85 * figureLit + 0.15 * figureSky );`, `  outgoingLight = diffuseColor.rgb * ( figureShade * ${o(bi.figureStyledGain)} ) + totalEmissiveRadiance;`, `  #ifdef TONE_MAPPING`, `  outgoingLight /= max( toneMappingExposure, 1e-3 );`, `  #endif`, `}`, `#include <opaque_fragment>`].join(`
`));
    t?.patch(e);
  };
  n.customProgramCacheKey = () => t ? `valofy-agent-figure-reveal-v1` : xi;
  return {
    material: n,
    rimColor: r,
    rim: i,
    styled: a,
    ...(t && {
      setReveal: t.set
    })
  };
}
var Ci = new j();
var wi = new j();
var Ti = new O();
var Ei = new G();
var Di = new O(1, 1, 1);
var Oi = new j();
var ki = new ve();
var Ai = new O();
var ji = new j();
var Mi = new j();
var Ni = new j();
var Pi = new O(1, 1, 1);
var Fi = new O(0.0001, 0.0001, 0.0001);
function Ii(e, t, n = 1) {
  Ti.set(e[0], e[1], e[2]);
  Ei.set(t[0], t[1], t[2], t[3]);
  if (n === 1) {
    return wi.compose(Ti, Ei, Di);
  } else {
    Pi.set(n, n, n);
    return wi.compose(Ti, Ei, Pi);
  }
}
var Li = 1.9;
var Ri = 0.05;
var zi = {
  reveal: 1,
  opacity: 1,
  dissolve: 0,
  dissolveFrom: {
    x: 0,
    y: 0,
    z: 0
  },
  dissolveReachM: 1,
  silhouetteColor: 0,
  silhouetteRimColor: 0,
  dissolveEdgeColor: 0
};
function Bi(e, t, n) {
  let r = zi;
  if (!e) {
    r.reveal = 1;
    r.opacity = 1;
    r.dissolve = 0;
    return r;
  }
  r.reveal = e.reveal;
  r.opacity = e.opacity;
  r.dissolve = e.dissolve;
  r.dissolveFrom = e.dissolveFrom;
  let i = e.dissolveFrom.y - t;
  r.dissolveReachM = Math.max(i, Li * n - i) + Ri;
  r.silhouetteColor = e.silhouetteColor;
  r.silhouetteRimColor = e.silhouetteRimColor;
  r.dissolveEdgeColor = e.dissolveEdgeColor;
  return r;
}
function Vi(e) {
  let t = [];
  let n = new j();
  let r = new O();
  let i = new G();
  for (let a of e) {
    let e = a.kind === `sphere` ? new ce(a.radius, 10, 7) : a.kind === `capsule` ? new pe(a.radius, a.halfLength * 2, 3, 8) : new Z(a.half[0] * 2, a.half[1] * 2, a.half[2] * 2);
    e.deleteAttribute(`uv`);
    r.set(a.center[0], a.center[1], a.center[2]);
    i.set(a.rot[0], a.rot[1], a.rot[2], a.rot[3]);
    e.applyMatrix4(n.compose(r, i, Di));
    let o = e.getAttribute(`position`).count;
    let s = new Uint16Array(o * 4);
    let c = new Float32Array(o * 4);
    for (let e = 0; e < o; e++) {
      s[e * 4] = a.bone;
      c[e * 4] = 1;
    }
    e.setAttribute(`skinIndex`, new ge(s, 4));
    e.setAttribute(`skinWeight`, new H(c, 4));
    t.push(e);
  }
  let a = ze(t, false);
  for (let e of t) {
    e.dispose();
  }
  if (!a) {
    throw Error(`agent figure: geometry merge failed`);
  }
  a.name = `agent-hit-figure`;
  return a;
}
function Hi(e) {
  let t = [];
  for (let n = 0; n < e; n++) {
    let e = new le();
    e.matrixAutoUpdate = false;
    e.matrixWorldAutoUpdate = false;
    t.push(e);
  }
  return {
    bones: t,
    skeleton: new ke(t, t.map(() => new j()))
  };
}
function Ui(e, t = false) {
  let n = new fe();
  n.setAttribute(`position`, new H([0, 0, 0, 0.01, 0, 0, 0, 0.01, 0], 3));
  n.setAttribute(`normal`, new H([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  if (e) {
    n.setAttribute(`uv`, new H([0, 0, 1, 0, 0, 1], 2));
  }
  if (t) {
    n.setAttribute(`figureTone`, new H([0, 0, 0], 1));
  }
  n.setAttribute(`skinIndex`, new ge(new Uint16Array(12), 4));
  n.setAttribute(`skinWeight`, new H([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], 4));
  return n;
}
function Wi(e, t, n) {
  let r = new K();
  r.name = `clutch-agents`;
  e.add(r);
  let i = n.software || n.lowEnd;
  let a = n.reveal === true;
  let o = new WeakMap();
  let s = new WeakMap();
  let c = [];
  let l = new L();
  let u = Hr();
  let d = Ur(u, {
    alphaTest: true,
    software: n.software,
    reveal: a
  });
  let f = Ur(u, {
    alphaTest: false,
    software: n.software
  });
  let p = Si(a).material;
  let m = di({
    reveal: a
  }).material;
  let h = [Ui(true), Ui(false), Ui(false, true)];
  let g = new fe();
  g.setAttribute(`position`, new H([0, 0, 0, 0.01, 0, 0, 0, 0.01, 0], 3));
  g.setAttribute(`normal`, new H([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  g.setAttribute(`uv`, new H([0, 0, 1, 0, 0, 1], 2));
  let _ = Hi(1).skeleton;
  let v = Hi(1).skeleton;
  let y = new Se(h[0], d.material);
  y.bind(_, Ci);
  let b = new Se(h[1], p);
  b.bind(v, Ci);
  let x = Hi(1).skeleton;
  let S = new Se(h[2], m);
  S.bind(x, Ci);
  let C = new Ce(g, f.material, 1);
  for (let e of [y, b, S, C]) {
    e.name = `clutch-agent-warmup`;
    e.visible = false;
    e.frustumCulled = false;
    r.add(e);
  }
  let w = [];
  let T = new Map();
  function E(e) {
    let t = T.get(e);
    if (t) {
      return t;
    }
    let n = new K();
    n.name = `ambush-knife`;
    n.matrixAutoUpdate = false;
    let i = new k(new Z(0.14, 0.036, 0.032), new R({
      color: 2697524
    }));
    let a = new oe();
    a.moveTo(0.06, -0.024);
    a.lineTo(0.24, -0.014);
    a.lineTo(0.33, 0.024);
    a.lineTo(0.06, 0.024);
    a.closePath();
    let o = new k(new re(a, {
      depth: 0.006,
      bevelSize: 0.002,
      bevelThickness: 0.002,
      bevelSegments: 1
    }), new R({
      color: 11979736,
      metalness: 0.35,
      roughness: 0.38
    }));
    let s = new k(new Z(0.016, 0.074, 0.036), i.material.clone());
    s.geometry.translate(0.058, 0, 0);
    for (let e of [i, o, s]) {
      e.rotation.set(0, Math.PI / 2, Math.PI / 2);
      e.position.set(-0.044, 0.009, 0.087);
      n.add(e);
    }
    T.set(e, n);
    r.add(n);
    return n;
  }
  let D = new Map();
  let O = null;
  function A() {
    if (O) {
      for (let e of O.meshes) {
        r.remove(e);
        e.dispose();
      }
      for (let e of O.materials) {
        e.dispose();
      }
      O = null;
    }
  }
  function M(e) {
    e.updateMatrixWorld(true);
    Ni.copy(e.matrixWorld).invert();
    let t = [];
    let i = [];
    let a = [];
    e.traverse(e => {
      if (!(e instanceof k)) {
        return;
      }
      let o = e.material;
      let s = new Y({
        name: `clutch-agent-defuser-${o.name}`,
        map: o.map,
        color: o.color.clone(),
        transparent: o.transparent,
        opacity: o.opacity,
        depthWrite: !o.transparent
      });
      if (s.transparent) {
        s.forceSinglePass = true;
      }
      if (s.map) {
        n.initTexture?.(s.map);
      }
      a.push(s);
      let c = new Ce(e.geometry, s, Math.max(1, w.length));
      c.name = `clutch-agent-defuser`;
      c.count = 0;
      c.frustumCulled = false;
      c.matrixAutoUpdate = false;
      c.castShadow = false;
      c.receiveShadow = false;
      r.add(c);
      t.push(c);
      i.push(new j().multiplyMatrices(Ni, e.matrixWorld));
    });
    return {
      source: e,
      meshes: t,
      locals: i,
      materials: a,
      count: 0
    };
  }
  let N = null;
  let P = null;
  let F = -1;
  let I = -1;
  let z = false;
  function ee(e) {
    let t = n.initTexture;
    if (!t) {
      return;
    }
    let r = e;
    for (let e of new Set([r.map, r.normalMap, r.roughnessMap, r.metalnessMap, r.aoMap])) {
      if (e) {
        t(e);
      }
    }
  }
  function B(e) {
    let t = w[e];
    if (!t) {
      return;
    }
    let n = T.get(e);
    if (n) {
      n.visible = false;
    }
    t.figure.visible = false;
    if (t.dummy) {
      t.dummy.visible = false;
    }
    if (t.model) {
      t.model.scene.visible = false;
    }
    t.weaponShown = false;
    t.defuserShown = false;
    t.state = `hidden`;
  }
  function V(e, t) {
    let r = o.get(e);
    if (r) {
      return r;
    }
    let i = e.lods[0][0].material;
    let s = Ur(Vr(i), {
      alphaTest: true,
      software: n.software,
      reveal: a
    });
    let c = new Set();
    for (let t of e.lods) {
      for (let e of t) {
        for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
          c.add(t);
        }
        e.material = s.material;
        e.castShadow = false;
        e.receiveShadow = false;
      }
    }
    for (let e of c) {
      e.dispose();
    }
    ee(s.material);
    e.scene.position.set(0, 0, 0);
    e.scene.quaternion.identity();
    e.scene.scale.set(1, 1, 1);
    let l = {
      binding: gi(e, t),
      material: s
    };
    o.set(e, l);
    return l;
  }
  function te(e) {
    let t = s.get(e);
    if (t) {
      return t;
    }
    let r = Ur(Vr(e.lods[0][0].material), {
      alphaTest: false,
      software: n.software
    });
    c.push(r);
    let i = new Set();
    for (let t of e.lods) {
      for (let e of t) {
        for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
          i.add(t);
        }
        e.material = r.material;
        e.castShadow = false;
        e.receiveShadow = false;
      }
    }
    for (let e of i) {
      e.dispose();
    }
    ee(r.material);
    let a = {
      material: r
    };
    s.set(e, a);
    return a;
  }
  function ne(e) {
    let t = D.get(e);
    if (t) {
      return t;
    }
    let n = te(e).material.material;
    e.scene.updateMatrixWorld(true);
    Ni.copy(e.scene.matrixWorld).invert();
    let i = [];
    let a = [];
    for (let t of e.lods[0]) {
      let e = new Ce(t.geometry, n, Math.max(1, w.length));
      e.name = `clutch-agent-weapon`;
      e.count = 0;
      e.frustumCulled = false;
      e.matrixAutoUpdate = false;
      e.castShadow = false;
      e.receiveShadow = false;
      r.add(e);
      i.push(e);
      a.push(new j().multiplyMatrices(Ni, t.matrixWorld));
    }
    let o = {
      meshes: i,
      locals: a,
      muzzleLocal: e.muzzle ? new j().multiplyMatrices(Ni, e.muzzle.matrixWorld) : null,
      count: 0
    };
    D.set(e, o);
    return o;
  }
  function U(e) {
    if (e.model) {
      r.remove(e.model.scene);
    }
    e.model = null;
    e.prepared = null;
  }
  function W(e) {
    e.weaponAsset = null;
    e.weaponShown = false;
  }
  let G = null;
  return {
    setLowEnd(e) {
      i = n.software || e;
    },
    prepare(e, t, n) {
      if (!z && G === null) {
        G = e;
        F = e.index.get(`R_Hand`) ?? -1;
        I = e.index.get(`R_WeaponPoint`) ?? -1;
        N = Vi(t);
        P = ci(e, t);
        for (let t = 0; t < n; t++) {
          let {
            bones: t,
            skeleton: n
          } = Hi(e.boneCount);
          let i = Si(a);
          let o = i.material;
          let s = new Se(N, o);
          s.name = `clutch-agent-figure`;
          s.bind(n, Ci);
          s.frustumCulled = false;
          s.visible = false;
          r.add(s);
          let c = null;
          let l = null;
          if (P) {
            l = di({
              reveal: a
            });
            c = new Se(P, l.material);
            c.name = `clutch-agent-dummy`;
            c.bind(n, Ci);
            c.frustumCulled = false;
            c.visible = false;
            r.add(c);
          }
          w.push({
            figure: s,
            figureBones: t,
            figureMaterial: o,
            figureLook: i,
            dummy: c,
            dummyLook: l,
            model: null,
            prepared: null,
            weaponAsset: null,
            weaponShown: false,
            defuserShown: false,
            state: `hidden`
          });
        }
        if (O) {
          let e = O.source;
          A();
          O = M(e);
        }
      }
    },
    preloadModel(e) {
      if (z || !G || o.has(e)) {
        return false;
      } else {
        V(e, G);
        return true;
      }
    },
    setSlot(e, t, n) {
      let i = w[e];
      if (!!i && !!G) {
        if (i.model !== t && (U(i), t)) {
          for (let e of w) {
            if (e !== i && e.model === t) {
              U(e);
            }
          }
          i.prepared = V(t, G);
          i.model = t;
          t.scene.visible = false;
          r.add(t.scene);
        }
        if (i.weaponAsset !== n) {
          W(i);
          if (n) {
            ne(n);
            i.weaponAsset = n;
          }
        }
      }
    },
    beginFrame() {
      t.updateMatrixWorld();
      Oi.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse);
      l.setFromProjectionMatrix(Oi);
      for (let e of D.values()) {
        e.count = 0;
        for (let t of e.meshes) {
          t.count = 0;
        }
      }
      if (O) {
        O.count = 0;
        for (let e of O.meshes) {
          e.count = 0;
          e.visible = false;
        }
      }
    },
    inView(e) {
      ki.center.set(e[0], e[1] + bi.cullCenterM, e[2]);
      ki.radius = bi.cullRadiusM;
      return l.intersectsSphere(ki);
    },
    poseSlot(e, n, r, a, o, s = 1) {
      let c = w[e];
      if (!c) {
        return;
      }
      ki.center.set(r[0], r[1] + bi.cullCenterM, r[2]);
      ki.radius = bi.cullRadiusM;
      if (!l.intersectsSphere(ki)) {
        B(e);
        return;
      }
      let u = Ii(r, a, s);
      let d = c.prepared;
      if (c.model && d) {
        let e = t.position;
        let a = r[0] - e.x;
        let l = r[2] - e.z;
        let f = i || a * a + l * l > bi.lod1DistanceM * bi.lod1DistanceM;
        yi(c.model.lods, +!!f);
        vi(d.binding, n, u);
        d.material.setFlash(o.flash);
        d.material.setRim(o.rimColor ?? 0, o.rimColor ? bi.rimStrength : 0);
        d.material.setReveal?.(Bi(o.reveal, r[1], s));
        c.model.scene.visible = true;
        c.figure.visible = false;
        if (c.dummy) {
          c.dummy.visible = false;
        }
        c.state = `model`;
      } else {
        let e = c.figureBones;
        for (let t = 0; t < e.length; t++) {
          _i(e[t].matrixWorld, n, t, u);
        }
        let t = o.figureStyled === true;
        if (t && c.dummy && c.dummyLook) {
          if (!o.weaponVisible && I >= 0) {
            e[I].matrixWorld.scale(Fi);
          }
          c.dummyLook.material.color.set(o.figureColor);
          c.dummyLook.material.emissive.setScalar(o.flash * 0.6);
          if (o.rimColor) {
            c.dummyLook.rimColor.set(o.rimColor);
          }
          c.dummyLook.rim.value = o.rimColor ? li.rimStrength : 0;
          c.dummyLook.setReveal?.(Bi(o.reveal, r[1], s));
          c.dummy.visible = true;
          c.figure.visible = false;
        } else {
          c.figureMaterial.color.set(o.figureColor);
          c.figureMaterial.emissive.setScalar(o.flash * 0.6);
          if (t && o.rimColor) {
            c.figureLook.rimColor.set(o.rimColor);
          }
          c.figureLook.rim.value = t && o.rimColor ? bi.figureRimStrength : 0;
          c.figureLook.styled.value = +!!t;
          c.figureLook.setReveal?.(Bi(o.reveal, r[1], s));
          c.figure.visible = true;
          if (c.dummy) {
            c.dummy.visible = false;
          }
        }
        if (c.model) {
          c.model.scene.visible = false;
        }
        c.state = `figure`;
      }
      if (o.knifeVisible && F >= 0) {
        let t = E(e);
        _i(t.matrix, n, F, u);
        t.matrixWorldNeedsUpdate = true;
        t.visible = true;
      } else {
        let t = T.get(e);
        if (t) {
          t.visible = false;
        }
      }
      let f = c.weaponAsset ? D.get(c.weaponAsset) : undefined;
      c.weaponShown = false;
      if (f && o.weaponVisible && c.state === `model` && I >= 0 && f.count < w.length) {
        _i(ji, n, I, u);
        let e = f.count;
        for (let t = 0; t < f.meshes.length; t++) {
          let n = f.meshes[t];
          n.setMatrixAt(e, Mi.multiplyMatrices(ji, f.locals[t]));
          n.count = e + 1;
          n.instanceMatrix.needsUpdate = true;
        }
        f.count = e + 1;
        c.weaponShown = true;
      }
      c.defuserShown = false;
      let p = O;
      if (p && o.defuserVisible && c.state === `model` && I >= 0 && p.count < w.length) {
        _i(ji, n, I, u);
        let e = p.count;
        for (let t = 0; t < p.meshes.length; t++) {
          let n = p.meshes[t];
          n.setMatrixAt(e, Mi.multiplyMatrices(ji, p.locals[t]));
          n.count = e + 1;
          n.visible = true;
          n.instanceMatrix.needsUpdate = true;
        }
        p.count = e + 1;
        c.defuserShown = true;
      }
    },
    setDefuser(e) {
      if (!z && (O?.source ?? null) !== (e?.scene ?? null)) {
        A();
        if (e) {
          O = M(e.scene);
        }
      }
    },
    slotDefuser: e => w[e]?.defuserShown ?? false,
    hideSlot: B,
    muzzleWorld(e, t, n, r, i, a = 1) {
      let o = w[e];
      let s = o?.weaponAsset ? D.get(o.weaponAsset)?.muzzleLocal ?? null : null;
      if (!o || !s || I < 0) {
        return false;
      }
      let c = Ii(n, r, a);
      _i(Oi, t, I, c);
      Ai.setFromMatrixPosition(s).applyMatrix4(Oi);
      i.x = Ai.x;
      i.y = Ai.y;
      i.z = Ai.z;
      return true;
    },
    slotState: e => w[e]?.state ?? `hidden`,
    slotWeapon: e => w[e]?.weaponShown ?? false,
    textures: () => [u.map, u.normalMap, u.orm],
    dispose() {
      if (!z) {
        z = true;
        for (let e of w) {
          U(e);
          W(e);
          e.figure.skeleton.dispose();
          e.figureMaterial.dispose();
          e.dummyLook?.material.dispose();
        }
        w = [];
        for (let e of T.values()) {
          r.remove(e);
          for (let t of e.children) {
            if (t instanceof k) {
              t.geometry.dispose();
              t.material.dispose();
            }
          }
        }
        T.clear();
        for (let e of D.values()) {
          for (let t of e.meshes) {
            r.remove(t);
            t.dispose();
          }
        }
        D.clear();
        A();
        N?.dispose();
        P?.dispose();
        _.dispose();
        v.dispose();
        x.dispose();
        for (let e of [...h, g]) {
          e.dispose();
        }
        d.dispose();
        f.dispose();
        p.dispose();
        m.dispose();
        for (let e of c) {
          e.dispose();
        }
        e.remove(r);
      }
    }
  };
}
var Gi = {
  core: [0.75, 9.06, 15],
  coreDefusing: [20, 1, 1],
  coreOff: [0.004, 0.048, 0.08],
  blink: [0.141, 0.982, 0.982],
  blinkDefusing: [1, 0.1, 0.1],
  blinkSizeM: 0.32,
  blendS: 0.2,
  explosion: {
    startRadiusM: 0.18,
    maxRadiusM: 35,
    expandMs: 1250,
    holdMs: 3750,
    shrinkMps: 15,
    color: [0.75, 0.97, 1]
  }
};
var Ki = [`Spike_Light1`, `Spike_Light2`, `Spike_Light3`, `Spike_LightRoot`];
var qi = [`pulse`, `defuse`, `halfDefuse`, `defused`, `intro`];
function Ji(e) {
  let t = Be(e.scene);
  let n = {
    materials: [],
    geometries: []
  };
  let r = [];
  let i = [];
  t.traverse(e => {
    if (!(e instanceof k)) {
      return;
    }
    let t = e.material;
    if (/Temp_(Core_)?Emissive/.test(t.name) && e instanceof Se) {
      r.push(e);
    } else {
      i.push(e);
    }
  });
  for (let e of i) {
    let t = e.material;
    let r = new Y({
      name: t.name,
      map: t.map,
      normalMap: t.normalMap,
      emissiveMap: t.emissiveMap,
      emissive: t.emissive.clone(),
      color: t.color.clone()
    });
    n.materials.push(r);
    e.material = r;
    e.castShadow = false;
    e.receiveShadow = false;
  }
  let a = new ee({
    name: `clutch-spike-lights`,
    vertexColors: true,
    color: new Q(...Gi.core)
  });
  n.materials.push(a);
  if (r.length > 0) {
    let e = r[0].geometry;
    let i = new fe();
    for (let [t, n] of Object.entries(e.attributes)) {
      i.setAttribute(t, n);
    }
    let o = e.attributes.position.count;
    let s = new Float32Array(o * 3);
    let c = [];
    for (let e of r) {
      let t = e.geometry.index;
      if (!t) {
        continue;
      }
      let n = /Core_Emissive/.test(e.material.name) ? 1 : Gi.coreOff[2] / Gi.core[2];
      for (let e = 0; e < t.count; e += 1) {
        let r = t.getX(e);
        c.push(r);
        s[r * 3] = s[r * 3 + 1] = s[r * 3 + 2] = n;
      }
    }
    i.setIndex(c);
    i.setAttribute(`color`, new q(s, 3));
    n.geometries.push(i);
    let l = new Se(i, a);
    l.name = `clutch-spike-lights`;
    l.bind(r[0].skeleton, r[0].bindMatrix);
    l.frustumCulled = false;
    let u = r[0].parent ?? t;
    for (let e of r) {
      e.removeFromParent();
    }
    u.add(l);
  }
  t.traverse(e => {
    if (e instanceof k) {
      e.frustumCulled = false;
    }
  });
  let o = new se(t);
  let s = {};
  for (let t of qi) {
    let n = e.clips.find(e => e.name === t);
    if (!n) {
      continue;
    }
    let r = o.clipAction(n);
    if (t !== `pulse`) {
      r.setLoop(te, 1);
      r.clampWhenFinished = true;
    }
    if (t === `intro`) {
      r.time = 0;
      r.paused = true;
    }
    r.enabled = true;
    r.setEffectiveWeight(+(t === `pulse`));
    r.play();
    s[t] = r;
  }
  return {
    asset: e,
    root: t,
    mixer: o,
    actions: s,
    weights: {
      pulse: 1,
      defuse: 0,
      halfDefuse: 0,
      defused: 0,
      intro: 0
    },
    blinkNodes: Ki.map(e => t.getObjectByName(e)).filter(e => e !== undefined),
    owned: n,
    lightMaterial: a,
    lastPhase: null,
    lastHalfSaved: false
  };
}
function Yi(e) {
  e.mixer.stopAllAction();
  e.mixer.uncacheRoot(e.root);
  e.root.removeFromParent();
  for (let t of e.owned.materials) {
    t.dispose();
  }
  for (let t of e.owned.geometries) {
    t.dispose();
  }
}
function Xi() {
  return new W({
    name: `clutch-spike-explosion`,
    uniforms: {
      uColor: {
        value: new Q(...Gi.explosion.color)
      },
      uOpacity: {
        value: 0
      }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 world = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-world.xyz);
        gl_Position = projectionMatrix * world;
      }`,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float rim = 1.0 - abs(dot(normalize(vNormal), normalize(vView)));
        float glow = 0.25 + 0.75 * pow(rim, 2.0);
        gl_FragColor = vec4(uColor * glow * uOpacity, 1.0);
      }`,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: 2,
    side: 2,
    fog: false
  });
}
function Zi(e, t, n) {
  let r = null;
  let i = lt();
  let a = new fe();
  let o = new Float32Array(Ki.length * 3);
  a.setAttribute(`position`, new q(o, 3));
  let s = new I({
    map: i,
    color: new Q(...Gi.blink),
    size: Gi.blinkSizeM,
    sizeAttenuation: true,
    transparent: true,
    depthWrite: false,
    blending: 2,
    fog: false
  });
  let c = new Te(a, s);
  c.name = `clutch-spike-blink`;
  c.frustumCulled = false;
  c.visible = false;
  e.add(c);
  let l = new B(1, 4);
  let u = Xi();
  let d = new k(l, u);
  d.name = `clutch-spike-explosion`;
  d.frustumCulled = false;
  d.visible = false;
  d.renderOrder = 2;
  e.add(d);
  let f = new Q();
  let p = new Q();
  let m = new O();
  let h = false;
  let g = () => {
    if (!n) {
      return;
    }
    let e = [t.visible, c.visible, d.visible];
    t.visible = c.visible = d.visible = true;
    n.compile();
    [t.visible, c.visible, d.visible] = e;
    n.initTexture(i);
    r?.root.traverse(e => {
      if (!(e instanceof k)) {
        return;
      }
      let t = e.material;
      for (let e of [t.map, t.normalMap, t.emissiveMap]) {
        if (e) {
          n.initTexture(e);
        }
      }
    });
  };
  let _ = (e, t, n, r) => {
    let i = e.actions[t];
    if (!i) {
      return;
    }
    let a = r / Gi.blendS;
    let o = e.weights[t];
    let s = r <= 0 ? o : o < n ? Math.min(n, o + a) : Math.max(n, o - a);
    e.weights[t] = s;
    i.setEffectiveWeight(s);
  };
  return {
    setAsset(e) {
      if (!h && (r?.asset ?? null) !== e) {
        if (r) {
          Yi(r);
        }
        r = e ? Ji(e) : null;
        if (r) {
          t.add(r.root);
        }
        g();
      }
    },
    hasModel: () => r !== null,
    sync(e, n) {
      let i = r;
      if (!i || !e) {
        c.visible = false;
        if (i) {
          i.root.visible = false;
        }
        return;
      }
      i.root.visible = true;
      if (n.phase === `carried`) {
        i.lastPhase = `carried`;
        for (let e of qi) {
          _(i, e, +(e === `intro`), 1000000000);
        }
        i.mixer.update(0);
        let e = Gi.coreOff;
        p.setRGB(e[0], e[1], e[2]);
        if (!i.lightMaterial.color.equals(p)) {
          i.lightMaterial.color.copy(p);
        }
        c.visible = false;
        return;
      }
      _(i, `intro`, 0, 1000000000);
      let l = n.phase === `defusing`;
      let u = n.phase === `defused`;
      let d = i.actions.defused;
      let h = i.lastPhase === null || i.lastHalfSaved && !n.halfSaved || i.lastPhase === `carried` || (i.lastPhase === `defused` || i.lastPhase === `detonated`) && !u && n.phase !== `detonated`;
      i.lastHalfSaved = n.halfSaved;
      if (n.phase !== i.lastPhase) {
        if (u && d) {
          d.reset();
          d.paused = false;
          d.play();
        }
        i.lastPhase = n.phase;
      }
      let g = h ? 1000000000 : n.dtS;
      _(i, `defuse`, 0, g);
      _(i, `halfDefuse`, !u && n.halfSaved ? 1 : 0, g);
      _(i, `defused`, +!!u, g);
      let v = i.weights.defuse + i.weights.halfDefuse + i.weights.defused;
      _(i, `pulse`, v >= 1 ? 0 : 1 - v, 1000000000);
      if (i.actions.pulse) {
        i.actions.pulse.timeScale = n.pulseRate;
      }
      i.mixer.update(n.dtS);
      let y = u || n.phase === `detonated` ? Gi.coreOff : l ? Gi.coreDefusing : Gi.core;
      p.setRGB(y[0], y[1], y[2]);
      if (!i.lightMaterial.color.equals(p)) {
        i.lightMaterial.color.copy(p);
      }
      let b = n.intervalMs > 0 ? 1 - n.sinceBeepMs / n.intervalMs : 0;
      let x = u || n.phase === `detonated` ? 0 : b > 0 ? b : 0;
      c.visible = x > 0.01 && i.blinkNodes.length > 0;
      if (c.visible) {
        t.updateMatrixWorld(true);
        for (let e = 0; e < i.blinkNodes.length; e += 1) {
          i.blinkNodes[e].getWorldPosition(m);
          o[e * 3] = m.x;
          o[e * 3 + 1] = m.y;
          o[e * 3 + 2] = m.z;
        }
        a.attributes.position.needsUpdate = true;
        a.setDrawRange(0, i.blinkNodes.length);
        let e = l ? Gi.blinkDefusing : Gi.blink;
        f.setRGB(e[0] * x, e[1] * x, e[2] * x);
        s.color.copy(f);
      }
    },
    syncExplosion(e, t, n, r) {
      let i = Gi.explosion;
      if (e < 0) {
        d.visible = false;
        return;
      }
      let a = Math.min(1, e / i.expandMs);
      let o = i.startRadiusM + (i.maxRadiusM - i.startRadiusM) * a;
      if (e > i.holdMs) {
        o = Math.max(i.startRadiusM, i.maxRadiusM - (e - i.holdMs) / 1000 * i.shrinkMps);
      }
      let s = e < i.expandMs ? 1 : Math.max(0, 1 - (e - i.expandMs) / (i.holdMs + i.maxRadiusM / i.shrinkMps * 1000 - i.expandMs));
      d.visible = s > 0.01;
      if (d.visible) {
        d.position.set(t, n, r);
        d.scale.setScalar(o);
        u.uniforms.uOpacity.value = s;
      }
    },
    dispose() {
      if (!h) {
        h = true;
        if (r) {
          Yi(r);
        }
        r = null;
        e.remove(c, d);
        a.dispose();
        s.dispose();
        i.dispose();
        l.dispose();
        u.dispose();
      }
    }
  };
}
var Qi = {
  schema: 1,
  note: `VAL-485: oyunun tahta mermi deligi decal'lari (build-wallbang-decals.mjs uretir). Atlas sunucuda valorant-weapon-fx/<dir>/.`,
  gameVersion: `13.09`,
  dir: `e4af9aaab312`,
  atlas: {
    file: `wallbang-decals.png`,
    sha256: `e4af9aaab312fca3c3a85a94c527bc3d20be06e58b915a276a081caa6ef28dfd`,
    bytes: 21279,
    width: 384,
    height: 128,
    tile: 128
  },
  blend: `modulate2x`,
  kinds: {
    entry: {
      tile: 0,
      source: {
        fx: `FXC_Impact_Gun`,
        material: `Wood_Pen_Medium_Decal`,
        texture: `Wood_Pen_Medium_Decal_TFX`,
        curve: `HitImpactWoodDecalScaleDist_CURVE`
      },
      decalSizeCm: 15,
      scaleByDistanceM: [[7, 0.55], [37, 1.5]],
      lifeSpanS: 10,
      fadeOutS: 1,
      rotationRangeDeg: 180
    },
    exit: {
      tile: 1,
      source: {
        fx: `FXC_Impact_Gun_Exit`,
        material: `Wood_Exit_Decal`,
        texture: `Wood_Exit_Decal_TFX`,
        curve: `HitImpactExitWoodDecalScaleDist_CURVE`
      },
      decalSizeCm: 20,
      scaleByDistanceM: [[7, 0.425], [37, 1.75]],
      lifeSpanS: 10,
      fadeOutS: 1,
      rotationRangeDeg: 180
    },
    reentry: {
      tile: 2,
      source: {
        fx: `FXC_Impact_Gun_Reentry`,
        material: `Wood_Pen_Light_Decal`,
        texture: `Wood_Pen_Light_Decal_TFX`,
        curve: `HitImpactLightWoodDecalScaleDist_CURVE`
      },
      decalSizeCm: 15,
      scaleByDistanceM: [[7, 0.355], [37, 1.35]],
      lifeSpanS: 10,
      fadeOutS: 1,
      rotationRangeDeg: 180
    }
  }
};
var $i = [`entry`, `exit`, `reentry`];
var ea = {
  gameVersion: `13.09`,
  dir: null,
  atlas: null,
  kinds: {
    entry: {
      tile: 0,
      decalSizeCm: 15,
      scaleByDistanceM: [[7, 0.55], [37, 1.5]],
      lifeSpanS: 10,
      fadeOutS: 1,
      rotationRangeDeg: 180
    },
    exit: {
      tile: 1,
      decalSizeCm: 20,
      scaleByDistanceM: [[7, 0.425], [37, 1.75]],
      lifeSpanS: 10,
      fadeOutS: 1,
      rotationRangeDeg: 180
    },
    reentry: {
      tile: 2,
      decalSizeCm: 15,
      scaleByDistanceM: [[7, 0.355], [37, 1.35]],
      lifeSpanS: 10,
      fadeOutS: 1,
      rotationRangeDeg: 180
    }
  }
};
var ta = e => typeof e == `number` && Number.isFinite(e) && e > 0;
var na = e => typeof e == `number` && Number.isFinite(e) && e >= 0;
function ra(e, t) {
  if (!e || typeof e != `object`) {
    return null;
  }
  let n = e;
  let r = n.scaleByDistanceM;
  if (!Number.isInteger(n.tile) || n.tile < 0 || n.tile >= t || !ta(n.decalSizeCm) || !ta(n.lifeSpanS) || !na(n.fadeOutS) || !na(n.rotationRangeDeg) || !Array.isArray(r) || r.length === 0) {
    return null;
  }
  let i = -Infinity;
  for (let e of r) {
    if (!Array.isArray(e) || e.length !== 2 || !na(e[0]) || !ta(e[1]) || e[0] <= i) {
      return null;
    }
    i = e[0];
  }
  return {
    tile: n.tile,
    decalSizeCm: n.decalSizeCm,
    scaleByDistanceM: r.map(([e, t]) => [e, t]),
    lifeSpanS: n.lifeSpanS,
    fadeOutS: n.fadeOutS,
    rotationRangeDeg: n.rotationRangeDeg
  };
}
function ia(e) {
  if (!e || typeof e != `object`) {
    return ea;
  }
  let t = e;
  let n = t.atlas;
  let r = !!n && typeof n.file == `string` && /^[\w.-]+\.png$/.test(n.file) && typeof n.sha256 == `string` && /^[0-9a-f]{64}$/.test(n.sha256) && ta(n.bytes) && Number.isInteger(n.tile) && n.tile > 0 && n.height === n.tile && n.width === n.tile * $i.length && typeof t.dir == `string` && t.dir === n.sha256.slice(0, 12);
  let i = t.kinds;
  let a = {};
  for (let e of $i) {
    let t = ra(i?.[e], $i.length);
    if (!t) {
      return ea;
    }
    a[e] = t;
  }
  return {
    gameVersion: typeof t.gameVersion == `string` ? t.gameVersion : ea.gameVersion,
    dir: r ? t.dir : null,
    atlas: r ? {
      file: n.file,
      sha256: n.sha256,
      bytes: n.bytes,
      width: n.width,
      height: n.height,
      tile: n.tile
    } : null,
    kinds: a
  };
}
var aa = ia(Qi);
function oa(e, t = `/`) {
  if (!e.atlas || !e.dir) {
    return null;
  } else {
    return `${t.endsWith(`/`) ? t : `${t}/`}valorant-weapon-fx/${e.dir}/${e.atlas.file}`;
  }
}
function sa(e, t) {
  let n = e.scaleByDistanceM;
  let r = Number.isFinite(t) ? t : 0;
  if (r <= n[0][0]) {
    return n[0][1];
  }
  for (let e = 1; e < n.length; e += 1) {
    let [t, i] = n[e];
    if (r <= t) {
      let [a, o] = n[e - 1];
      return o + (i - o) * (r - a) / (t - a);
    }
  }
  return n[n.length - 1][1];
}
function ca(e, t, n) {
  let r = e.kinds[t];
  return r.decalSizeCm * 2 * sa(r, n) / 100;
}
function la(e, t, n) {
  if (Number.isNaN(n)) {
    return 0;
  }
  let r = e.kinds[t];
  let i = r.lifeSpanS * 1000;
  if (n <= i) {
    return 1;
  }
  let a = r.fadeOutS * 1000;
  if (!(a > 0) || n >= i + a) {
    return 0;
  } else {
    return 1 - (n - i) / a;
  }
}
var ua = 0.004;
function da(e = 64) {
  let t = Math.max(1, Math.floor(e));
  return {
    holes: Array.from({
      length: t
    }, () => ({
      x: 0,
      y: 0,
      z: 0,
      nx: 0,
      ny: 0,
      nz: 1,
      sizeM: 0,
      rotation: 0,
      kind: `entry`,
      bornMs: 0,
      serial: 0
    })),
    next: 0,
    count: 0,
    serial: 0
  };
}
function fa(e) {
  e.count = 0;
  e.next = 0;
}
function pa(e, t) {
  return (e * 0.6180339887498949 % 1 * 2 - 1) * t * Math.PI / 180;
}
function ma(e, t, n, r, i, a, o, s, c) {
  let l = Math.sqrt(i * i + a * a + o * o);
  if (!(l > 0.000001)) {
    return null;
  }
  let u = e.holes[e.next];
  e.serial += 1;
  u.x = r.x;
  u.y = r.y;
  u.z = r.z;
  u.nx = i / l;
  u.ny = a / l;
  u.nz = o / l;
  u.sizeM = ca(t, n, s);
  u.rotation = pa(e.serial, t.kinds[n].rotationRangeDeg);
  u.kind = n;
  u.bornMs = c;
  u.serial = e.serial;
  e.next = (e.next + 1) % e.holes.length;
  e.count = Math.min(e.count + 1, e.holes.length);
  return u;
}
var ha = 2;
function ga(e = 128) {
  let t = $i.length;
  let n = e * t;
  let r = new Uint8Array(n * e * 4);
  let i = (e, t) => Array.from({
    length: t
  }, (t, n) => {
    let r = Math.sin((n + 1) * 12.9898 + e * 78.233) * 43758.5453;
    return r - Math.floor(r);
  });
  let a = [{
    core: 0.13,
    ring: 0.36,
    spikes: i(1, 11),
    crack: 0.46
  }, {
    core: 0.11,
    ring: 0.42,
    spikes: i(2, 13),
    crack: 0.5
  }, {
    core: 0.15,
    ring: 0.3,
    spikes: i(3, 9),
    crack: 0.4
  }];
  for (let i = 0; i < t; i += 1) {
    let t = a[i];
    for (let a = 0; a < e; a += 1) {
      for (let o = 0; o < e; o += 1) {
        let s = (o + 0.5) / e - 0.5;
        let c = (a + 0.5) / e - 0.5;
        let l = Math.sqrt(s * s + c * c);
        let u = (Math.atan2(c, s) / (Math.PI * 2) + 1) % 1 * t.spikes.length;
        let d = Math.floor(u);
        let f = t.spikes[d];
        let p = t.ring * (0.65 + f * 0.35) * (1 - Math.abs(u - d - 0.5) * 0.25);
        let m = t.core * (0.85 + t.spikes[(d + 3) % t.spikes.length] * 0.3);
        let h = 128;
        if (l < m) {
          h = 4;
        } else if (l < p) {
          let e = (l - m) / Math.max(0.001, p - m);
          h = 40 + e * 80;
          if (!(d + Math.floor(e * 3) & 1)) {
            h += 18;
          }
        } else if (l < t.crack && f > 0.72 && Math.abs(u - d - 0.5) < 0.06) {
          h = 92;
        }
        let g = (a * n + i * e + o) * 4;
        r[g] = r[g + 1] = r[g + 2] = Math.max(0, Math.min(255, Math.round(h)));
        r[g + 3] = 255;
      }
    }
  }
  let o = new T(r, n, e, De, Me);
  _a(o);
  o.name = `clutch-wallbang-atlas-fallback`;
  o.needsUpdate = true;
  return o;
}
function _a(e) {
  e.colorSpace = ``;
  e.wrapS = je;
  e.wrapT = je;
  e.magFilter = _e;
  e.minFilter = he;
  e.generateMipmaps = true;
  e.flipY = false;
}
var va = `
  attribute vec3 aCenter;
  attribute vec3 aAxisU;
  attribute vec3 aAxisV;
  attribute vec2 aStyle;
  varying vec2 vUv;
  varying float vTile;
  varying float vOpacity;
  void main() {
    vec3 p = aCenter + position.x * aAxisU + position.y * aAxisV;
    vUv = uv;
    vTile = aStyle.x;
    vOpacity = aStyle.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }`;
var ya = `
  uniform sampler2D uAtlas;
  uniform float uTiles;
  varying vec2 vUv;
  varying float vTile;
  varying float vOpacity;
  void main() {
    if (vOpacity <= 0.0) discard;
    vec2 uv = vec2((vTile + clamp(vUv.x, 0.002, 0.998)) / uTiles, 1.0 - clamp(vUv.y, 0.002, 0.998));
    float t = texture2D(uAtlas, uv).r;
    gl_FragColor = vec4(vec3(mix(0.5, t, vOpacity)), 1.0);
  }`;
function ba(e, t = aa, n = {}) {
  let r = ga();
  let i = null;
  let a = new P(1, 1);
  let o = new X();
  o.index = a.index;
  o.setAttribute(`position`, a.getAttribute(`position`));
  o.setAttribute(`uv`, a.getAttribute(`uv`));
  let s = (e, t) => {
    let n = new de(new Float32Array(t * 64), t);
    n.setUsage(F);
    o.setAttribute(e, n);
    return n;
  };
  let c = s(`aCenter`, 3);
  let l = s(`aAxisU`, 3);
  let u = s(`aAxisV`, 3);
  let d = s(`aStyle`, 2);
  o.instanceCount = 0;
  o.boundingSphere = new ve(new O(), Infinity);
  let f = new W({
    name: `clutch-wallbang-holes`,
    uniforms: {
      uAtlas: {
        value: r
      },
      uTiles: {
        value: $i.length
      }
    },
    vertexShader: va,
    fragmentShader: ya,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: 5,
    blendEquation: 100,
    blendSrc: 208,
    blendDst: 202,
    blendEquationAlpha: 100,
    blendSrcAlpha: 200,
    blendDstAlpha: 201,
    premultipliedAlpha: false,
    side: 2,
    fog: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2
  });
  f.forceSinglePass = true;
  let p = new k(o, f);
  p.name = `clutch-wallbang-holes`;
  p.frustumCulled = false;
  p.visible = false;
  p.renderOrder = ha;
  e.add(p);
  let m = new O();
  let h = new O();
  let g = new O();
  let _ = new O();
  let v = Object.fromEntries($i.map(e => [e, t.kinds[e].tile]));
  let y = null;
  let b = -1;
  let x = -1;
  let S = NaN;
  let C = 0;
  let w = false;
  return {
    sync(e, n) {
      if (w || e === y && e.serial === b && e.count === x && n === S) {
        return;
      }
      y = e;
      b = e.serial;
      x = e.count;
      S = n;
      let r = 0;
      let i = Math.min(e.count, 64, e.holes.length);
      for (let a = 0; a < i; a += 1) {
        let i = e.holes[a];
        let o = la(t, i.kind, n - i.bornMs);
        if (!(o > 0)) {
          continue;
        }
        m.set(i.nx, i.ny, i.nz);
        h.set(Math.abs(i.ny) < 0.9 ? 0 : 1, +(Math.abs(i.ny) < 0.9), 0);
        g.crossVectors(h, m).normalize();
        _.crossVectors(m, g);
        let s = Math.cos(i.rotation);
        let f = Math.sin(i.rotation);
        let p = i.sizeM;
        let y = (g.x * s + _.x * f) * p;
        let b = (g.y * s + _.y * f) * p;
        let x = (g.z * s + _.z * f) * p;
        let S = (_.x * s - g.x * f) * p;
        let C = (_.y * s - g.y * f) * p;
        let w = (_.z * s - g.z * f) * p;
        let T = ua;
        c.setXYZ(r, i.x + i.nx * T, i.y + i.ny * T, i.z + i.nz * T);
        l.setXYZ(r, y, b, x);
        u.setXYZ(r, S, C, w);
        d.setXY(r, v[i.kind] ?? 0, o);
        r += 1;
      }
      C = r;
      o.instanceCount = r;
      p.visible = r > 0;
      if (r > 0) {
        c.needsUpdate = true;
        l.needsUpdate = true;
        u.needsUpdate = true;
        d.needsUpdate = true;
      }
    },
    setAtlas(e) {
      if (w) {
        return false;
      }
      if (e === null) {
        i?.dispose();
        i = null;
        f.uniforms.uAtlas.value = r;
        return true;
      }
      if (t.atlas && (e.width !== t.atlas.width || e.height !== t.atlas.height)) {
        return false;
      }
      let a = new Ae(e);
      _a(a);
      a.name = `clutch-wallbang-atlas`;
      a.needsUpdate = true;
      n.initTexture?.(a);
      i?.dispose();
      i = a;
      f.uniforms.uAtlas.value = a;
      return true;
    },
    atlasSource: () => i ? `loaded` : `fallback`,
    texture: () => i ?? r,
    counts: () => ({
      instances: o.instanceCount,
      live: C
    }),
    dispose() {
      if (!w) {
        w = true;
        e.remove(p);
        o.dispose();
        a.dispose();
        f.dispose();
        r.dispose();
        i?.dispose();
        i = null;
      }
    }
  };
}
var xa = {
  schema: 1,
  gameVersion: `13.08`,
  dir: `33f35fcd4355`,
  atlas: {
    file: `atlas.png`,
    sha256: `33f35fcd4355ac0421930f729fba6d508baf658d6bb32fc283b217ca036a6bbe`,
    bytes: 2518,
    width: 256,
    height: 19
  },
  sets: {
    tracer1P: {
      speedMps: 200,
      beamLengthM: 5,
      forwardOffsetM: 0.1,
      postImpactS: 0.1,
      maxTravelM: 100,
      widthM: 0.02,
      visibleS: 0.6,
      refreshS: null,
      lifetimeS: 0.6,
      startAlpha: {
        min: 0.8,
        max: 1
      },
      intensityCycle: [1, 0.1, 0.02, 0.02],
      color: [{
        t: 0,
        rgb: [15, 3, 0.3]
      }, {
        t: 1,
        rgb: [1, 1, 1]
      }],
      taper: [1, 0],
      depthTest: false,
      depthFadeM: null,
      texture: {
        across: 0,
        acrossMean: 0.3088,
        mask: null,
        image: null,
        imageMean: null
      }
    },
    tracer3P: {
      speedMps: 300,
      beamLengthM: 5,
      forwardOffsetM: 0,
      postImpactS: 0.1,
      maxTravelM: 100,
      widthM: 0.08,
      visibleS: 0.15,
      refreshS: 0.05,
      lifetimeS: 0.05,
      startAlpha: {
        min: 0.5,
        max: 0.8
      },
      intensityCycle: [1, 0.1, 0.6, 0.1],
      color: [{
        t: 0,
        rgb: [1, 1, 1]
      }],
      taper: [1, 0],
      depthTest: true,
      depthFadeM: 2,
      texture: {
        across: 0,
        acrossMean: 0.3088,
        mask: null,
        image: {
          y: 1,
          rows: 16
        },
        imageMean: 17
      }
    },
    tracerSilent1P: {
      speedMps: 200,
      beamLengthM: 5,
      forwardOffsetM: 0.2,
      postImpactS: 0,
      maxTravelM: 100,
      widthM: 0.02,
      visibleS: 0.06,
      refreshS: null,
      lifetimeS: 0.06,
      startAlpha: {
        min: 0.4,
        max: 0.6
      },
      intensityCycle: [1, 0.35, 0.15, 0.1],
      color: [{
        t: 0,
        rgb: [1, 1, 1]
      }],
      taper: [1, 0],
      depthTest: true,
      depthFadeM: 0.5,
      texture: {
        across: 0,
        acrossMean: 0.3088,
        mask: 18,
        image: null,
        imageMean: null
      }
    }
  },
  weapons: {
    vandal: {
      firstPerson: `tracer1P`,
      thirdPerson: `tracer3P`
    },
    phantom: {
      firstPerson: `tracerSilent1P`,
      thirdPerson: null
    }
  },
  sources: {
    weapons: {
      vandal: `ShooterGame/Content/Equippables/Guns/Rifles/AK/Projectile_AK.uasset`,
      phantom: `ShooterGame/Content/Equippables/Guns/Rifles/Carbine/Projectile_ACR.uasset`
    },
    sets: {
      tracer1P: {
        tracer: `ShooterGame/Content/Equippables/Guns/_Core/Tracers/Tracer_1P.uasset`,
        vfx: `ShooterGame/Content/VFX/1PSmokes_Tracers/Tracer_1P_VFX.uasset`,
        material: `ShooterGame/Content/VFX/Materials/Tracer_1P_MAT.uasset`,
        textures: [`ShooterGame/Content/VFX/Textures/AlphaGradient/GradientDouble_TEX.uasset`]
      },
      tracer3P: {
        tracer: `ShooterGame/Content/Equippables/Guns/_Core/Tracers/Tracer_3P.uasset`,
        vfx: `ShooterGame/Content/VFX/1PSmokes_Tracers/Tracer_3P_VFX.uasset`,
        material: `ShooterGame/Content/VFX/Materials/Tracer3P_MI.uasset`,
        textures: [`ShooterGame/Content/VFX/Textures/AlphaGradient/GradientDouble_TEX.uasset`, `ShooterGame/Content/VFX/Textures/ColorGradient/ColorGradientTracer.uasset`]
      },
      tracerSilent1P: {
        tracer: `ShooterGame/Content/Equippables/Guns/_Core/Tracers/TracerSilent_1P.uasset`,
        vfx: `ShooterGame/Content/VFX/1PSmokes_Tracers/Tracer_Silencer_1P_VFX.uasset`,
        material: `ShooterGame/Content/VFX/Materials/Tracer_Sov_1P_MI.uasset`,
        textures: [`ShooterGame/Content/VFX/Textures/AlphaGradient/GradientDouble_TEX.uasset`, `ShooterGame/Content/VFX/Textures/AlphaGradient/SmokeSphere_TEX.uasset`]
      }
    }
  },
  interpretation: [`Tracer_1P_MAT: derlenmis malzeme grafigi okunamaz; renk parcacik rengi, enine saydamlik GradientDouble_TEX kabul edildi (LUT anahtarlari kapali).`, `Tracer_3P.AdjustForwardDistance yok (native AresDetachedTracer varsayilani pakette degil): 0 kabul edildi. Namludan ileri kayma yok.`, `Tracer_3P: patlama olcegi 0, isin sayisi korunur kabul edildi (omur 0.05 sn'de bir yenilenir, yayici 0.1 sn).`, `TracerSilent_1P.PostImpactLife yok (native AresDetachedTracer varsayilani pakette degil): 0 kabul edildi. Carpinca iz hemen biter.`, `Tracer_Sov_1P_MI: Layer1 ikinci UV kumesini okur; isin boyunca U kabul edildi.`, `Isin hareketi native kodda (AresDetachedTracer): bas namludan hizla ilerler, isin basin arkasinda en cok isin boyu kadardir, namlunun gerisine uzanmaz, carpinca carpma sonrasi omurde soner.`, `Isin UV: U kaynaktan (bas) hedefe (kuyruk), V enine; sivrilme ve renk gorseli buna gore.`, `Yogunluk dongusu sirasi: oyunun StabilityIndex mod N; burada seri icindeki mermi sirasi.`, `Yumusak parcacik derinlik solmasi (DepthFade) ve 1P malzemesinin derinlik testsizligi cizilmez (tek cizim cagrisi).`, `Genislik Size degeridir (tam genislik kabul edildi).`]
};
var Sa = 1048576;
var Ca = 64;
var wa = /^[0-9a-f]{64}$/;
var Ta = /^[0-9a-f]{12}$/;
var Ea = /^[a-z0-9_-]+\.png$/;
var Da = (e, t, n) => typeof e == `number` && Number.isFinite(e) && e >= t && e <= n;
var Oa = (e, t) => Number.isInteger(e) && e >= 0 && e < t;
function ka(e, t) {
  let n = e;
  if (!n || typeof n != `object` || !Da(n.speedMps, 1, 2000) || !Da(n.beamLengthM, 0.01, 50) || !Da(n.forwardOffsetM, 0, 2) || !Da(n.postImpactS, 0, 2) || !Da(n.maxTravelM, 1, 1000) || !Da(n.widthM, 0.001, 1) || !Da(n.visibleS, 0.001, 10) || !Da(n.lifetimeS, 0.001, 10) || n.refreshS !== null && !Da(n.refreshS, 0.001, 10) || !n.startAlpha || !Da(n.startAlpha.min, 0, 1) || !Da(n.startAlpha.max, n.startAlpha.min, 1) || !Array.isArray(n.intensityCycle) || n.intensityCycle.length < 1 || n.intensityCycle.length > 16 || !n.intensityCycle.every(e => Da(e, 0, 1)) || !Array.isArray(n.color) || n.color.length < 1 || n.color.length > 8) {
    return false;
  }
  let r = -1;
  for (let e of n.color) {
    if (!e || !Da(e.t, 0, 1) || e.t <= r || !Array.isArray(e.rgb) || e.rgb.length !== 3 || !e.rgb.every(e => Da(e, 0, 100))) {
      return false;
    }
    r = e.t;
  }
  if (!Array.isArray(n.taper) || n.taper.length !== 2 || !n.taper.every(e => Da(e, 0, 1)) || typeof n.depthTest != `boolean` || n.depthFadeM !== null && !Da(n.depthFadeM, 0, 100)) {
    return false;
  }
  let i = n.texture;
  return !!i && !!Oa(i.across, t) && !!Da(i.acrossMean, 0, 1) && (i.mask === null || !!Oa(i.mask, t)) && (i.image === null || !!i.image && !!Oa(i.image.y, t) && !!Number.isInteger(i.image.rows) && !(i.image.rows < 1) && !(i.image.y + i.image.rows > t)) && (i.imageMean === null || !!Oa(i.imageMean, t)) && i.image === null == (i.imageMean === null);
}
function Aa(e) {
  let t = e;
  return !!t && typeof t.file == `string` && Ea.test(t.file) && typeof t.sha256 == `string` && wa.test(t.sha256) && Number.isInteger(t.bytes) && t.bytes > 0 && t.bytes <= Sa && t.width === 256 && Number.isInteger(t.height) && t.height >= 1 && t.height <= Ca;
}
var ja = [`vandal`, `phantom`];
function Ma(e) {
  let t = e;
  if (!t || t.schema !== 1 || !t.sets || typeof t.sets != `object` || !t.weapons || typeof t.weapons != `object`) {
    return null;
  }
  let n = Number.isInteger(t.atlas?.height) && t.atlas?.height >= 1 && t.atlas?.height <= Ca ? t.atlas?.height : 0;
  if (n === 0) {
    return null;
  }
  let r = {};
  for (let [e, i] of Object.entries(t.sets)) {
    if (!/^[a-zA-Z0-9]+$/.test(e) || !ka(i, n)) {
      return null;
    }
    r[e] = i;
  }
  let i = {};
  for (let e of ja) {
    let n = t.weapons[e];
    if (!n) {
      return null;
    }
    let a = e => e === null || typeof e == `string` && e in r;
    if (!a(n.firstPerson) || !a(n.thirdPerson)) {
      return null;
    }
    i[e] = {
      firstPerson: n.firstPerson,
      thirdPerson: n.thirdPerson
    };
  }
  let a = typeof t.dir == `string` && Ta.test(t.dir) ? t.dir : null;
  let o = a !== null && Aa(t.atlas) && t.atlas.height === n ? t.atlas : null;
  return {
    source: `manifest`,
    gameVersion: typeof t.gameVersion == `string` ? t.gameVersion : null,
    atlas: o,
    dir: o ? a : null,
    layout: {
      width: 256,
      height: n
    },
    sets: r,
    weapons: i
  };
}
var Na = {
  across: 0,
  acrossMean: 0.3088,
  mask: null,
  image: null,
  imageMean: null
};
var Pa = {
  source: `defaults`,
  gameVersion: `13.08`,
  atlas: null,
  dir: null,
  layout: {
    width: 256,
    height: 19
  },
  sets: {
    tracer1P: {
      speedMps: 200,
      beamLengthM: 5,
      forwardOffsetM: 0.1,
      postImpactS: 0.1,
      maxTravelM: 100,
      widthM: 0.02,
      visibleS: 0.6,
      refreshS: null,
      lifetimeS: 0.6,
      startAlpha: {
        min: 0.8,
        max: 1
      },
      intensityCycle: [1, 0.1, 0.02, 0.02],
      color: [{
        t: 0,
        rgb: [15, 3, 0.3]
      }, {
        t: 1,
        rgb: [1, 1, 1]
      }],
      taper: [1, 0],
      depthTest: false,
      depthFadeM: null,
      texture: Na
    },
    tracer3P: {
      speedMps: 300,
      beamLengthM: 5,
      forwardOffsetM: 0,
      postImpactS: 0.1,
      maxTravelM: 100,
      widthM: 0.08,
      visibleS: 0.15,
      refreshS: 0.05,
      lifetimeS: 0.05,
      startAlpha: {
        min: 0.5,
        max: 0.8
      },
      intensityCycle: [1, 0.1, 0.6, 0.1],
      color: [{
        t: 0,
        rgb: [1, 1, 1]
      }],
      taper: [1, 0],
      depthTest: true,
      depthFadeM: 2,
      texture: {
        across: 0,
        acrossMean: 0.3088,
        mask: null,
        image: {
          y: 1,
          rows: 16
        },
        imageMean: 17
      }
    },
    tracerSilent1P: {
      speedMps: 200,
      beamLengthM: 5,
      forwardOffsetM: 0.2,
      postImpactS: 0,
      maxTravelM: 100,
      widthM: 0.02,
      visibleS: 0.06,
      refreshS: null,
      lifetimeS: 0.06,
      startAlpha: {
        min: 0.4,
        max: 0.6
      },
      intensityCycle: [1, 0.35, 0.15, 0.1],
      color: [{
        t: 0,
        rgb: [1, 1, 1]
      }],
      taper: [1, 0],
      depthTest: true,
      depthFadeM: 0.5,
      texture: {
        ...Na,
        mask: 18
      }
    }
  },
  weapons: {
    vandal: {
      firstPerson: `tracer1P`,
      thirdPerson: `tracer3P`
    },
    phantom: {
      firstPerson: `tracerSilent1P`,
      thirdPerson: null
    }
  }
};
var Fa = Ma(xa) ?? Pa;
function Ia(e, t = `/`) {
  if (!e.atlas || !e.dir) {
    return null;
  } else {
    return `${t.endsWith(`/`) ? t : `${t}/`}valorant-weapon-fx/${e.dir}/${e.atlas.file}`;
  }
}
function La(e, t, n) {
  let r = e.weapons[t]?.[n] ?? null;
  if (r === null) {
    return null;
  } else {
    return e.sets[r] ?? null;
  }
}
function Ra(e) {
  let t = La(Fa, e, `firstPerson`);
  if (t) {
    if (e === `vandal`) {
      return {
        ...t,
        beamLengthM: t.beamLengthM * 0.92,
        color: [{
          t: 0,
          rgb: [5.2, 2.6, 0.95]
        }, {
          t: 1,
          rgb: [1, 1, 1]
        }]
      };
    } else {
      return {
        ...t,
        widthM: t.widthM * 0.8,
        beamLengthM: t.beamLengthM * 0.65,
        color: [{
          t: 0,
          rgb: [0.9, 0.94, 1]
        }]
      };
    }
  } else {
    return null;
  }
}
var za = {
  vandal: Ra(`vandal`),
  phantom: Ra(`phantom`)
};
function Ba(e, t, n) {
  if (n === null) {
    return null;
  } else if (t === `firstPerson` && (e === `vandal` || e === `phantom`)) {
    return za[e];
  } else {
    return Fa.sets[n] ?? null;
  }
}
function Va(e, t, n) {
  let r = (e | 0) ^ -1640531527;
  r = Math.imul(r ^ (t | 0), 2246822507);
  r ^= r >>> 13;
  r = Math.imul(r ^ (n | 0), 3266489909);
  r ^= r >>> 16;
  r = Math.imul(r, 668265261);
  r ^= r >>> 15;
  return (r >>> 0) / 4294967296;
}
function Ha(e, t) {
  let n = e.intensityCycle;
  return n[(Math.floor(t) % n.length + n.length) % n.length];
}
function Ua(e, t, n) {
  let r = Va(t, e.refreshS === null ? 0 : Math.floor(Math.max(0, n) / e.refreshS), 20973);
  return e.startAlpha.min + (e.startAlpha.max - e.startAlpha.min) * r;
}
function Wa() {
  return {
    headM: 0,
    tailM: 0,
    uHead: 0,
    uTail: 0,
    fade: 0,
    colorT: 0
  };
}
function Ga(e, t, n, r) {
  if (!(n >= 0) || n > e.visibleS || !(t > 0)) {
    return false;
  }
  let i = e.beamLengthM;
  let a = e.forwardOffsetM + e.speedMps * n;
  let o = 1;
  if (a >= t) {
    let r = n - Math.max(0, t - e.forwardOffsetM) / e.speedMps;
    if (r >= e.postImpactS) {
      return false;
    }
    o = 1 - r / e.postImpactS;
    a = t;
  }
  let s = Math.min(t, a);
  let c = Math.min(s, Math.max(0, a - i));
  if (s - c <= 0.000001) {
    return false;
  } else {
    r.headM = s;
    r.tailM = c;
    r.uHead = (a - s) / i;
    r.uTail = (a - c) / i;
    r.fade = o;
    r.colorT = Math.min(1, n / e.lifetimeS);
    return true;
  }
}
function Ka(e, t, n, r) {
  let i = e.color;
  let a = i[0];
  let o = i[0];
  for (let e = 1; e < i.length && (o = i[e], !(t <= o.t)); e += 1) {
    a = o;
  }
  let s = o.t - a.t;
  let c = s > 0 ? Math.min(1, Math.max(0, (t - a.t) / s)) : 0;
  n[r] = a.rgb[0] + (o.rgb[0] - a.rgb[0]) * c;
  n[r + 1] = a.rgb[1] + (o.rgb[1] - a.rgb[1]) * c;
  n[r + 2] = a.rgb[2] + (o.rgb[2] - a.rgb[2]) * c;
}
var qa = {
  minPixels: 1.25,
  minPixelsSoftware: 1,
  nearFadeM: [0.12, 0.5],
  minAlpha: 1 / 512
};
function Ja(e = 48) {
  let t = [];
  for (let n = 0; n < e; n += 1) {
    t.push({
      ox: 0,
      oy: 0,
      oz: 0,
      ex: 0,
      ey: 0,
      ez: 0,
      distM: 0,
      bornMs: -Infinity,
      set: null,
      setId: null,
      view: `firstPerson`,
      cycleAlpha: 0,
      seed: 0
    });
  }
  return {
    items: t,
    next: 0,
    count: 0
  };
}
function Ya(e, t, n, r, i, a, o, s, c) {
  let l = Math.sqrt((i - t) * (i - t) + (a - n) * (a - n) + (o - r) * (o - r));
  if (!(l > 0.001)) {
    return;
  }
  let u = e.items[e.next];
  u.ox = t;
  u.oy = n;
  u.oz = r;
  u.ex = i;
  u.ey = a;
  u.ez = o;
  u.distM = l;
  u.bornMs = s;
  u.set = c.set;
  u.setId = c.setId;
  u.view = c.view;
  u.cycleAlpha = c.cycleAlpha;
  u.seed = c.seed;
  e.next = (e.next + 1) % e.items.length;
  e.count = Math.min(e.count + 1, e.items.length);
}
function Xa(e) {
  for (let t of e.items) {
    t.set = null;
    t.setId = null;
    t.bornMs = -Infinity;
  }
  e.count = 0;
  e.next = 0;
}
var Za = (e, t, n) => {
  let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
var Qa = e => Math.max(0, 1 - Math.abs(e * 2 - 1)) ** 2.4;
function $a(e, t, n) {
  let r = Math.max(0, 1 - Math.abs(t * 2 - 1)) ** 1.6;
  let i = 1 - Za(0, 0.22, e);
  let a = Za(0.15, 1, e);
  n[0] = r * (0.95 - a * 0.1 + i * 0.05);
  n[1] = r * ((1 - a) * 0.85 + a * 0.12 + i * 0.15);
  n[2] = r * ((1 - a) * 0.2 + a * 0.02 + i * 0.8);
}
function eo(e = Fa) {
  let {
    width: t,
    height: n
  } = e.layout;
  let r = new Uint8Array(t * n * 4).fill(255);
  let i = (e, n, i, a, o, s) => {
    let c = (e * t + n) * 4;
    r[c] = Math.round(Math.min(1, Math.max(0, i)) * 255);
    r[c + 1] = Math.round(Math.min(1, Math.max(0, a)) * 255);
    r[c + 2] = Math.round(Math.min(1, Math.max(0, o)) * 255);
    r[c + 3] = Math.round(Math.min(1, Math.max(0, s)) * 255);
  };
  let a = [0, 0, 0];
  for (let n of Object.values(e.sets)) {
    let e = n.texture;
    for (let n = 0; n < t; n += 1) {
      let r = (n + 0.5) / t;
      i(e.across, n, 1, 1, 1, Qa(r));
      if (e.mask !== null) {
        i(e.mask, n, 1, 1, 1, Za(0, 0.045, r));
      }
      if (e.image !== null && e.imageMean !== null) {
        let t = 0;
        let o = 0;
        let s = 0;
        let c = 0;
        for (let l = 0; l < e.image.rows; l += 1) {
          let u = (l + 0.5) / e.image.rows;
          $a(r, u, a);
          i(e.image.y + l, n, a[0], a[1], a[2], 1);
          let d = Qa(u);
          t += a[0] * d;
          o += a[1] * d;
          s += a[2] * d;
          c += d;
        }
        i(e.imageMean, n, t / c, o / c, s / c, 1);
      }
    }
  }
  let o = new T(r, t, n, De, Me);
  to(o);
  o.name = `clutch-tracer-atlas-fallback`;
  o.needsUpdate = true;
  return o;
}
function to(e) {
  e.colorSpace = ``;
  e.generateMipmaps = false;
  e.minFilter = _e;
  e.magFilter = _e;
  e.wrapS = je;
  e.wrapT = je;
  e.flipY = false;
  e.premultiplyAlpha = false;
}
var no = `
  attribute vec3 aTail;
  attribute vec3 aHead;
  // x saydamlik, y genislik (m), z/w sivrilme (bas, kuyruk)
  attribute vec4 aStyle;
  attribute vec3 aColor;
  // x enine satir, y maske satiri, z gorsel ilk satiri, w gorsel ortalama satiri (-1 = yok)
  attribute vec4 aRows;
  // x/y kuyruk ve bas U'su, z gorsel satir sayisi, w enine ortalama
  attribute vec4 aUv;
  uniform vec2 uViewport;
  uniform float uMinPixels;
  uniform float uNear;
  uniform vec2 uNearFade;
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  varying vec4 vRows;
  varying vec2 vImage;
  varying float vCover;

  void main() {
    vec4 tailV = modelViewMatrix * vec4(aTail, 1.0);
    vec4 headV = modelViewMatrix * vec4(aHead, 1.0);
    float uT = aUv.x;
    float uH = aUv.y;
    float nearZ = -uNear;
    if (tailV.z > nearZ && headV.z > nearZ) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vAlpha = 0.0;
      return;
    }
    if (tailV.z > nearZ) {
      float k = (nearZ - headV.z) / (tailV.z - headV.z);
      tailV = mix(headV, tailV, k);
      uT = mix(uH, uT, k);
    } else if (headV.z > nearZ) {
      float k = (nearZ - tailV.z) / (headV.z - tailV.z);
      headV = mix(tailV, headV, k);
      uH = mix(uT, uH, k);
    }
    bool isHead = position.y > 0.5;
    vec4 view = isHead ? headV : tailV;
    float u = isHead ? uH : uT;
    vec4 clipT = projectionMatrix * tailV;
    vec4 clipH = projectionMatrix * headV;
    vec2 half_ = uViewport * 0.5;
    vec2 dir = clipH.xy / clipH.w * half_ - clipT.xy / clipT.w * half_;
    float len = length(dir);
    dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);
    vec2 normal = vec2(-dir.y, dir.x);
    float depth = max(1e-3, -view.z);
    float width = aStyle.y * mix(aStyle.z, aStyle.w, clamp(u, 0.0, 1.0));
    float halfPx = 0.5 * width * projectionMatrix[1][1] * half_.y / depth;
    float drawHalf = max(halfPx, 0.5 * uMinPixels);
    vec4 clip = isHead ? clipH : clipT;
    clip.xy += normal * position.x * drawHalf / half_ * clip.w;
    gl_Position = clip;
    vUv = vec2(u, position.x * 0.5 + 0.5);
    vCover = halfPx / drawHalf;
    vAlpha = aStyle.x * smoothstep(uNearFade.x, uNearFade.y, depth);
    vColor = aColor;
    vRows = aRows;
    vImage = aUv.zw;
  }`;
var ro = `
  uniform sampler2D uAtlas;
  uniform float uAtlasHeight;
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  varying vec4 vRows;
  varying vec2 vImage;
  varying float vCover;

  float rowY(float row) { return (row + 0.5) / uAtlasHeight; }

  void main() {
    if (vAlpha <= 0.0) discard;
    float u = clamp(vUv.x, 0.0, 1.0);
    float v = clamp(vUv.y, 0.0, 1.0);
    // Ince serit (kapsama < 1): enine profilin ortalamasi ve kapsama orani.
    float sharp = smoothstep(0.35, 1.0, vCover);
    float across = mix(vImage.y, texture2D(uAtlas, vec2(v, rowY(vRows.x))).a, sharp) * min(vCover, 1.0);
    float alpha = vAlpha * across;
    if (vRows.y >= 0.0) alpha *= texture2D(uAtlas, vec2(u, rowY(vRows.y))).a;
    vec3 color = vColor;
    if (vRows.z >= 0.0) {
      float y = (vRows.z + 0.5 + v * (vImage.x - 1.0)) / uAtlasHeight;
      vec3 image = texture2D(uAtlas, vec2(u, y)).rgb;
      vec3 mean = texture2D(uAtlas, vec2(u, rowY(vRows.w))).rgb;
      color *= mix(mean, image, sharp);
    }
    if (alpha <= 0.002) discard;
    gl_FragColor = vec4(color, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
function io(e, t = {}) {
  let n = t.params ?? Fa;
  let r = eo(n);
  let i = null;
  let a = new X();
  a.setAttribute(`position`, new q(new Float32Array([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0]), 3));
  a.setIndex([0, 1, 2, 2, 1, 3]);
  let o = (e, t) => {
    let n = new de(new Float32Array(t * 48), t);
    n.setUsage(F);
    a.setAttribute(e, n);
    return n;
  };
  let s = o(`aTail`, 3);
  let c = o(`aHead`, 3);
  let l = o(`aStyle`, 4);
  let u = o(`aColor`, 3);
  let d = o(`aRows`, 4);
  let f = o(`aUv`, 4);
  let p = [s, c, l, u, d, f];
  a.instanceCount = 0;
  a.boundingSphere = new ve(new O(), Infinity);
  let m = new A(1, 1);
  let h = new W({
    name: `clutch-tracer`,
    uniforms: {
      uAtlas: {
        value: r
      },
      uAtlasHeight: {
        value: n.layout.height
      },
      uViewport: {
        value: m
      },
      uMinPixels: {
        value: t.software ? qa.minPixelsSoftware : qa.minPixels
      },
      uNear: {
        value: 0.05
      },
      uNearFade: {
        value: new A(qa.nearFadeM[0], qa.nearFadeM[1])
      }
    },
    vertexShader: no,
    fragmentShader: ro,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: 1,
    side: 2,
    fog: false,
    toneMapped: true
  });
  h.forceSinglePass = true;
  let g = new k(a, h);
  g.name = `clutch-tracers`;
  g.frustumCulled = false;
  g.visible = false;
  g.renderOrder = 2;
  g.onBeforeRender = (e, t, n) => {
    e.getDrawingBufferSize(m);
    if (n.isPerspectiveCamera) {
      h.uniforms.uNear.value = n.near * 1.01;
    }
  };
  e.add(g);
  let _ = Wa();
  let v = [0, 0, 0];
  let y = 0;
  let b = false;
  return {
    mesh: g,
    sync(e, t) {
      if (b) {
        return;
      }
      let n = 0;
      for (let r = 0; r < e.count && n < 48; r += 1) {
        let i = e.items[r];
        let a = i.set;
        if (a === null) {
          continue;
        }
        let o = (t - i.bornMs) / 1000;
        if (!Ga(a, i.distM, o, _)) {
          continue;
        }
        let p = Ua(a, i.seed, o) * i.cycleAlpha * _.fade;
        if (p < qa.minAlpha) {
          continue;
        }
        let m = 1 / i.distM;
        let h = (i.ex - i.ox) * m;
        let g = (i.ey - i.oy) * m;
        let y = (i.ez - i.oz) * m;
        let b = n * 3;
        s.array[b] = i.ox + h * _.tailM;
        s.array[b + 1] = i.oy + g * _.tailM;
        s.array[b + 2] = i.oz + y * _.tailM;
        c.array[b] = i.ox + h * _.headM;
        c.array[b + 1] = i.oy + g * _.headM;
        c.array[b + 2] = i.oz + y * _.headM;
        Ka(a, _.colorT, v, 0);
        u.array[b] = v[0];
        u.array[b + 1] = v[1];
        u.array[b + 2] = v[2];
        b = n * 4;
        l.array[b] = p;
        l.array[b + 1] = a.widthM;
        l.array[b + 2] = a.taper[0];
        l.array[b + 3] = a.taper[1];
        let x = a.texture;
        d.array[b] = x.across;
        d.array[b + 1] = x.mask ?? -1;
        d.array[b + 2] = x.image?.y ?? -1;
        d.array[b + 3] = x.imageMean ?? -1;
        f.array[b] = _.uTail;
        f.array[b + 1] = _.uHead;
        f.array[b + 2] = x.image?.rows ?? 1;
        f.array[b + 3] = x.acrossMean;
        n += 1;
      }
      y = n;
      a.instanceCount = n;
      g.visible = n > 0;
      if (n > 0) {
        for (let e of p) {
          e.needsUpdate = true;
        }
      }
    },
    setAtlas(e) {
      if (b) {
        return false;
      }
      if (e === null) {
        if (i) {
          i.dispose();
        }
        i = null;
        h.uniforms.uAtlas.value = r;
        return true;
      }
      if (e.width !== n.layout.width || e.height !== n.layout.height) {
        return false;
      }
      let a = new Ae(e);
      to(a);
      a.name = `clutch-tracer-atlas`;
      a.needsUpdate = true;
      t.initTexture?.(a);
      i?.dispose();
      i = a;
      h.uniforms.uAtlas.value = a;
      return true;
    },
    atlasSource: () => i ? `loaded` : `fallback`,
    texture: () => i ?? r,
    drawn: () => y,
    dispose() {
      if (!b) {
        b = true;
        e.remove(g);
        a.dispose();
        h.dispose();
        r.dispose();
        i?.dispose();
        i = null;
      }
    }
  };
}
var ao = 0.5;
function oo() {
  let e = [];
  let t = [];
  let n = (n, r, i) => {
    for (let a of [n, r, i]) {
      e.push(a[0], a[1], a[2]);
      t.push(Math.min(1, Math.max(0, (Math.abs(a[0]) - 0.05) / 0.45)) * (a[3] ?? 0));
    }
  };
  let r = [0, 0.005, 0.25];
  let i = [0, -0.012, 0.31];
  let a = [0, 0, -0.14];
  let o = [0, 0.05, 0.04];
  let s = [0, -0.042, 0.04];
  let c = [-0.055, 0, 0.04];
  let l = [0.055, 0, 0.04];
  n(r, o, l);
  n(r, l, s);
  n(r, s, c);
  n(r, c, o);
  n(a, l, o);
  n(a, s, l);
  n(a, c, s);
  n(a, o, c);
  n(r, i, o);
  n(r, s, i);
  for (let e of [-1, 1]) {
    let t = [e * 0.05, 0.015, 0.12, 1];
    let r = [e * 0.05, 0.015, -0.06, 1];
    let i = [e * 0.27, 0.02, 0.15, 1];
    let a = [e * 0.26, 0.015, -0.11, 1];
    let o = [e * ao, 0.015, -0.01, 1];
    let s = [e * 0.42, 0.012, -0.16, 1];
    n(t, i, r);
    n(r, i, a);
    n(i, o, a);
    n(a, o, s);
  }
  n([0, 0, -0.1], [-0.1, 0, -0.3], [0, 0.004, -0.25]);
  n([0, 0, -0.1], [0, 0.004, -0.25], [0.1, 0, -0.3]);
  let u = new fe();
  u.setAttribute(`position`, new H(e, 3));
  u.setAttribute(`aWing`, new H(t, 1));
  u.computeBoundingSphere();
  return u;
}
function so() {
  let e = [];
  let t = [];
  for (let n of [[[0.58, 0.012], [0.9, 0.012], [1.25, 0.012], [1.6, 0.012]], [[1.5, 0.02], [1.22, 0.07], [1.02, 0.17], [0.9, 0.3]]]) {
    let r = e.length / 3;
    for (let t = 0; t < n.length; t += 1) {
      for (let r = 0; r <= 48; r += 1) {
        let i = r / 48 * Math.PI * 2;
        e.push(Math.cos(i) * n[t][0], n[t][1], Math.sin(i) * n[t][0]);
      }
    }
    for (let e = 0; e < n.length - 1; e += 1) {
      for (let n = 0; n < 48; n += 1) {
        let i = r + e * 49 + n;
        let a = i + 48 + 1;
        t.push(i, a, i + 1, i + 1, a, a + 1);
      }
    }
  }
  let n = new fe();
  n.setAttribute(`position`, new H(e, 3));
  n.setIndex(t);
  n.computeBoundingSphere();
  return n;
}
function co() {
  let e = new D(1, 1, 1, 28, 12, true);
  e.translate(0, 0.5, 0);
  return e;
}
var lo = `
float afxHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }
float afxNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(afxHash(i), afxHash(i + vec3(1, 0, 0)), f.x), mix(afxHash(i + vec3(0, 1, 0)), afxHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(afxHash(i + vec3(0, 0, 1)), afxHash(i + vec3(1, 0, 1)), f.x), mix(afxHash(i + vec3(0, 1, 1)), afxHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float afxFbm(vec3 p) { return afxNoise(p) * 0.55 + afxNoise(p * 2.1 + 3.7) * 0.3 + afxNoise(p * 4.3 + 9.1) * 0.15; }
`;
var uo = `gl_FragColor.a = min(1.0, max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)) * 0.85);
  gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(1.0));`;
var fo = `
varying vec3 vLocal;
varying vec3 vWorld;
void main() {
  vLocal = position;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;
var po = `
uniform float uFxGain;
uniform float uKind;
uniform float uTime;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
uniform sampler2D uMap;
uniform float uUseMap;
varying vec3 vLocal;
varying vec3 vWorld;
${lo}
void main() {
  vec3 n = normalize(vLocal);
  vec3 view = normalize(cameraPosition - vWorld);
  float facing = gl_FrontFacing ? max(dot(n, view), 0.0) : 1.0;
  float ang = atan(n.z, n.x);
  vec3 color;
  if (uKind < 0.5) {
    float c = cos(uTime * 0.12);
    float s = sin(uTime * 0.12);
    vec3 q = vec3(n.x * c - n.z * s, n.y, n.x * s + n.z * c);
    q.y += 0.2 * q.x;
    float w = afxFbm(vec3(q.x * 1.4, q.y * 6.5, q.z * 1.4) + vec3(0.0, uTime * 0.03, 0.0));
    float fine = afxNoise(vec3(q.x * 2.6 + 7.0, q.y * 17.0, q.z * 2.6));
    float flow = w * 0.78 + fine * 0.22;
    vec4 tex = texture2D(uMap, vec2(fract(ang / 6.28318 + uTime * 0.02), n.y * 0.5 + 0.5));
    flow = mix(flow, flow * 0.75 + tex.r * 0.35, uUseMap);
    float band = smoothstep(0.42, 0.78, flow);
    color = mix(uA, uB, band * 0.6);
    color *= 0.82 + 0.3 * clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    color = mix(color, uC, pow(1.0 - facing, 5.0) * 0.85);
  } else {
    float wav = 0.17 * sin(ang * 3.0 + uTime * 0.35) + 0.1 * sin(ang * 5.0 - uTime * 0.22 + 1.7) + 0.3 * (afxFbm(vec3(n.x * 1.6, n.y * 1.2, n.z * 1.6) + uTime * 0.04) - 0.5);
    float s = n.y * 3.1 + wav;
    float f = fract(s);
    float stripe = smoothstep(0.0, 0.07, f) * (1.0 - smoothstep(0.5, 0.57, f));
    float hue = afxNoise(vec3(n.x * 1.3 + 3.0, s * 0.9, n.z * 1.3));
    vec4 tex = texture2D(uMap, vec2(fract(ang / 6.28318 + uTime * 0.02), fract(s * 0.25)));
    hue = mix(hue, dot(tex.rgb, vec3(0.333)), uUseMap * 0.6);
    vec3 tint = mix(uA, uB, smoothstep(0.32, 0.68, hue));
    tint = mix(tint, uC, 0.25 * smoothstep(0.3, 0.5, f) * (1.0 - smoothstep(0.1, 0.3, f)));
    color = mix(uC, tint, stripe);
    color *= 0.92 + 0.1 * n.y;
    color = mix(color, uC, pow(1.0 - facing, 2.2) * 0.95);
  }
  gl_FragColor = vec4(color, 1.0);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
}
`;
var mo = `
uniform float uFxGain;
uniform vec3 uColor;
uniform float uF0;
uniform float uStrength;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorld;
${lo}
void main() {
  vec3 n = normalize(vLocal);
  vec3 view = normalize(cameraPosition - vWorld);
  float facing = max(dot(n, view), 0.0);
  float halo = smoothstep(0.0, uF0, facing) * (1.0 - 0.92 * smoothstep(uF0, uF0 + 0.2, facing));
  float puff = 0.8 + 0.2 * afxNoise(n * 3.0 + uTime * 0.15);
  gl_FragColor = vec4(uColor, halo * puff * uStrength);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
}
`;
var ho = `
uniform float uFxGain;
uniform vec3 uColor;
uniform float uStrength;
uniform float uTime;
uniform vec3 uCenter;
uniform float uRadius;
varying vec3 vLocal;
varying vec3 vWorld;
${lo}
void main() {
  // Dumanin icindeki oyuncu sis etegini gormez (icerisi duz opak kalir).
  if (distance(cameraPosition, uCenter) < uRadius) discard;
  float rr = length(vLocal.xz);
  float a = atan(vLocal.z, vLocal.x) + rr * 1.6 - uTime * 0.22;
  float sw = afxFbm(vec3(cos(a) * 1.8, sin(a) * 1.8, rr * 2.6 + vLocal.y * 5.0));
  float fine = afxNoise(vec3(cos(a * 2.0) * 3.0, sin(a * 2.0) * 3.0, rr * 6.0));
  float wisps = smoothstep(0.34, 0.66, sw * 0.8 + fine * 0.2);
  float env = smoothstep(0.6, 0.96, rr) * (1.0 - smoothstep(1.08, 1.56, rr));
  gl_FragColor = vec4(uColor, env * (0.2 + 0.8 * wisps) * uStrength);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
}
`;
var go = `
uniform float uSize;
uniform float uRot;
varying vec2 vUv;
varying float vDepth;
void main() {
  vUv = position.xy * 2.0;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  float c = cos(uRot);
  float s = sin(uRot);
  mv.xy += vec2(position.x * c - position.y * s, position.x * s + position.y * c) * uSize;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;
var _o = `
uniform float uFxGain;
uniform vec3 uCore;
uniform vec3 uGlow;
uniform float uSeed;
uniform float uFade;
uniform float uReach;
uniform sampler2D uMap;
uniform float uUseMap;
varying vec2 vUv;
void main() {
  float r = length(vUv);
  float rays = 0.0;
  for (int i = 0; i < 14; i += 1) {
    float fi = float(i);
    float ai = fi * 2.39996 + uSeed + sin(fi * 12.9898 + uSeed) * 0.35;
    vec2 d = vec2(cos(ai), sin(ai));
    float along = dot(vUv, d);
    float perp = abs(vUv.x * d.y - vUv.y * d.x);
    float len = (0.4 + 0.6 * fract(sin(fi * 78.233 + uSeed) * 43758.5453)) * uReach;
    float w = 0.0025 + 0.014 * max(along, 0.0) * (0.35 + 0.65 * fract(sin(fi * 3.7 + uSeed) * 91.7));
    // Merkezde isinlar ust uste binmesin: her isin cekirdegin disinda baslar.
    float lobe = exp(-(perp * perp) / (w * w)) * smoothstep(0.0, 0.1, along) * (1.0 - smoothstep(len * 0.15, len, along));
    rays += lobe * (0.4 + 0.6 * fract(sin(fi * 5.3 + 1.0) * 17.0));
  }
  float core = exp(-r * r * 420.0) * 2.4 + exp(-r * 22.0) * 0.6;
  float haze = exp(-r * 6.5) * 0.12;
  vec3 color = uGlow * (rays * 0.95 + haze) + uCore * (core + rays * 0.5 * exp(-r * 2.5));
  vec4 tex = texture2D(uMap, clamp(vUv * 3.4 * 0.5 + 0.5, 0.0, 1.0));
  color += tex.rgb * tex.a * uUseMap * 0.6 * (1.0 - smoothstep(0.2, 0.3, r));
  color *= (1.0 - smoothstep(0.82, 1.0, r)) * uFade;
  gl_FragColor = vec4(color, 1.0);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
  ${uo}
}
`;
var vo = `
uniform float uFxGain;
uniform vec3 uCore;
uniform vec3 uFlame;
uniform float uTime;
uniform float uFlicker;
uniform float uGain;
varying vec2 vUv;
${lo}
void main() {
  float r = length(vUv);
  float a = atan(vUv.y, vUv.x);
  float n = afxFbm(vec3(cos(a) * 1.6, sin(a) * 1.6, r * 2.5 - uTime * 3.2));
  float lick = afxNoise(vec3(vUv * 4.5, uTime * 5.0));
  float body = 1.0 - smoothstep(0.02, 0.24 + 0.34 * uFlicker * n, r);
  float tongues = body * (0.6 + 0.4 * lick);
  float core = exp(-r * r * 55.0);
  float halo = exp(-r * 4.2) * 0.42;
  vec3 color = uFlame * (tongues * 1.15 + halo) + uCore * (core * 1.7 + tongues * 0.35);
  color *= (1.0 - smoothstep(0.84, 1.0, r)) * uGain;
  gl_FragColor = vec4(color, 1.0);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
  ${uo}
}
`;
var yo = `
uniform float uFxGain;
uniform vec3 uCore;
uniform vec3 uRing;
uniform vec3 uPupil;
uniform float uTime;
uniform float uOpen;
uniform float uGain;
varying vec2 vUv;
${lo}
void main() {
  float r = length(vUv);
  float a = atan(vUv.y, vUv.x);
  float R = 0.34;
  float ball = 1.0 - smoothstep(R - 0.025, R, r);
  float inner = 1.0 - smoothstep(0.0, R * 0.85, r);
  vec3 hot = mix(uCore, vec3(1.0), 0.8);
  vec3 ballColor = mix(uCore * 0.3, mix(uCore, hot, inner * inner), smoothstep(0.0, 0.75, inner));
  vec2 slitUv = vUv / vec2(0.022 + 0.04 * uOpen, 0.2);
  float slitR = length(slitUv);
  float slit = 1.0 - smoothstep(0.75, 1.0, slitR);
  float slitGlow = 1.0 - smoothstep(1.0, 2.3, slitR);
  ballColor = mix(ballColor, hot, slitGlow * 0.85);
  ballColor = mix(ballColor, uPupil, slit);
  float shell = (1.0 - smoothstep(R, R + 0.15, r)) * (1.0 - ball);
  float veinNoise = afxNoise(vec3(cos(a) * 9.0, sin(a) * 9.0, 3.0 + r * 2.5)) * 0.7 + afxNoise(vec3(cos(a) * 21.0, sin(a) * 21.0, r * 5.0)) * 0.3;
  float veins = smoothstep(0.6, 0.7, veinNoise) * smoothstep(R, R + 0.08, r) * (1.0 - smoothstep(0.5, 0.96, r));
  float ringA = exp(-pow((r - 0.6) / 0.022, 2.0)) * pow(0.5 + 0.5 * cos(a - uTime * 2.6), 3.0);
  float ringB = exp(-pow((r - 0.75) / 0.013, 2.0)) * pow(0.5 + 0.5 * cos(a + uTime * 1.8 + 2.0), 4.0);
  float ringSoft = exp(-pow((r - 0.6) / 0.07, 2.0)) * 0.18;
  float halo = exp(-r * 4.2) * 0.3 + exp(-r * r * 11.0) * 0.4;
  vec3 add = uRing * (ringA * 1.5 + ringB * 1.0 + ringSoft) + uCore * halo * (1.0 - ball * 0.6);
  float alpha = max(ball, max(shell * 0.78, veins * 0.55));
  vec3 over = mix(uPupil, ballColor, ball);
  float edge = 1.0 - smoothstep(0.85, 1.0, r);
  gl_FragColor = vec4((over * alpha + add) * edge * uGain, alpha * edge * uGain);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
}
`;
var bo = `
uniform float uFxGain;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uGlint;
uniform float uTime;
uniform float uFade;
uniform sampler2D uMap;
uniform float uUseMap;
varying vec2 vUv;
varying float vDepth;
${lo}
void main() {
  float r = length(vUv);
  float a = atan(vUv.y, vUv.x);
  float n = afxFbm(vec3(cos(a) * 2.0, sin(a) * 2.0, r * 3.0 - uTime * 0.8));
  float spiral = a * 3.0 - log(r + 0.05) * 5.0 - uTime * 5.0;
  float arms = 0.5 + 0.5 * sin(spiral + n * 3.0);
  vec4 tex = texture2D(uMap, clamp(vUv * 0.5 + 0.5, 0.0, 1.0));
  arms = mix(arms, dot(tex.rgb, vec3(0.333)), uUseMap * 0.5);
  float env = smoothstep(0.14, 0.4, r) * (1.0 - smoothstep(0.66, 0.98, r + 0.16 * (n - 0.5)));
  vec3 color = mix(uB, uA, arms * 0.8 + 0.08);
  float alpha = env * (0.74 + 0.24 * arms);
  float glint = exp(-pow((r - 0.3 - 0.05 * sin(a * 2.0 + uTime * 3.0)) / 0.035, 2.0)) * pow(0.5 + 0.5 * cos(a * 2.0 - uTime * 4.0), 6.0);
  float spark = exp(-pow((r - 0.56) / 0.02, 2.0)) * pow(0.5 + 0.5 * cos(a * 3.0 + uTime * 2.5 + 1.0), 10.0) * 0.6;
  float center = exp(-r * r * 220.0) * 0.9;
  vec3 add = uGlint * (glint * 1.5 + spark + center);
  // Kameranin icinden gecerken ekrani doldurmasin: yaklastikca soner.
  gl_FragColor = vec4(color * alpha + add, alpha) * uFade * smoothstep(0.8, 4.5, vDepth);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
}
`;
var xo = `
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * vec3(normal.x, 0.0, normal.z));
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;
var So = `
uniform float uFxGain;
uniform vec3 uA;
uniform vec3 uB;
uniform float uTime;
uniform float uLen;
uniform float uFade;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormal;
${lo}
void main() {
  float a = vUv.x * 6.28318;
  float d = vUv.y * uLen;
  float n = afxFbm(vec3(cos(a + d * 0.28) * 1.6, sin(a + d * 0.28) * 1.6, d * 0.4 - uTime * 2.4));
  float streak = smoothstep(0.3, 0.72, n);
  float tail = smoothstep(0.0, 0.6, vUv.y);
  float head = 1.0 - smoothstep(0.94, 1.0, vUv.y);
  vec3 view = normalize(cameraPosition - vWorld);
  float facing = abs(dot(normalize(vNormal), view));
  float edge = 0.4 + 0.6 * (1.0 - facing);
  float alpha = tail * head * edge * (0.22 + 0.62 * streak) * uFade;
  gl_FragColor = vec4(mix(uB, uA, streak), alpha);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
}
`;
var Co = `
attribute vec3 aTangent;
attribute float aSide;
attribute float aT;
uniform float uWidth;
varying float vT;
varying float vSide;
void main() {
  vec3 view = cameraPosition - position;
  vec3 side = cross(aTangent, view);
  float l = length(side);
  side = l > 0.0001 ? side / l : vec3(0.0);
  // Basta sivri baslar (etkinin arkasinda keskin kenar olmasin), kuyruga dogru daralir.
  vec3 p = position + side * aSide * uWidth * (0.2 + 0.8 * smoothstep(0.0, 0.18, aT)) * (1.0 - 0.7 * aT);
  vT = aT;
  vSide = aSide;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;
var wo = `
uniform float uFxGain;
uniform vec3 uCore;
uniform vec3 uGlow;
uniform float uGain;
varying float vT;
varying float vSide;
void main() {
  // Ortada dar sicak serit, cevresinde genis renkli hale; ikisi de kuyruga dogru soner (hale once).
  float side = abs(vSide);
  float hot = 1.0 - smoothstep(0.1, 0.34, side);
  float glow = exp(-side * side * 4.5) * (1.0 - smoothstep(0.75, 1.0, side));
  float life = pow(1.0 - clamp(vT, 0.0, 1.0), 1.15) * smoothstep(0.0, 0.06, vT);
  float heat = hot * (1.0 - smoothstep(0.25, 0.95, vT));
  float amount = clamp((glow * 0.75 + hot * 0.5) * life * uGain, 0.0, 1.0);
  gl_FragColor = vec4(mix(uGlow, uCore, heat) * uFxGain, 1.0);
  #include <colorspace_fragment>
  // Gorunen renkte on carpimli ortme: beyaz duvarda da serit rengini korur.
  gl_FragColor = vec4(gl_FragColor.rgb * amount, amount * 0.94);
}
`;
var To = `
attribute float aWing;
uniform float uFlap;
varying vec3 vView;
varying float vWing;
void main() {
  vec3 p = position;
  p.y += aWing * (0.55 + 0.45 * aWing) * uFlap * 0.22;
  p.x *= 1.0 - 0.12 * aWing * abs(uFlap);
  vWing = aWing;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;
var Eo = `
uniform float uFxGain;
uniform vec3 uCore;
uniform vec3 uGlow;
varying vec3 vView;
varying float vWing;
void main() {
  vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
  float light = 0.45 + 0.4 * abs(n.z);
  vec3 color = uGlow * light + uCore * 0.22 * vWing * vWing;
  gl_FragColor = vec4(color, 1.0);
  gl_FragColor.rgb *= uFxGain;
  #include <colorspace_fragment>
}
`;
var Do = {
  surface: 1,
  glow: 1
};
var Oo = {
  haven: {
    surface: 0.85,
    glow: 1
  }
};
var ko = {
  surface: 0.85,
  glow: 1
};
function Ao(e, t) {
  if (t) {
    return Oo[e] ?? ko;
  } else {
    return Do;
  }
}
var jo = 0.12;
function Mo(e, t = {
  value: 1
}) {
  let n = new Float32Array(66);
  let r = new Float64Array(22);
  let i = 0;
  let a = new q(new Float32Array(132), 3);
  let o = new q(new Float32Array(132), 3);
  let s = new q(new Float32Array(44).fill(1), 1);
  let c = new Float32Array(44);
  let l = [];
  for (let e = 0; e < 22; e += 1) {
    c[e * 2] = -1;
    c[e * 2 + 1] = 1;
    if (e < 21) {
      l.push(e * 2, e * 2 + 1, e * 2 + 2, e * 2 + 2, e * 2 + 1, e * 2 + 3);
    }
  }
  a.setUsage(F);
  o.setUsage(F);
  s.setUsage(F);
  let u = new fe();
  u.setAttribute(`position`, a);
  u.setAttribute(`aTangent`, o);
  u.setAttribute(`aT`, s);
  u.setAttribute(`aSide`, new q(c, 1));
  u.setIndex(l);
  let d = new W({
    vertexShader: Co,
    fragmentShader: wo,
    uniforms: {
      uCore: {
        value: new Q()
      },
      uGlow: {
        value: new Q()
      },
      uWidth: {
        value: 0.2
      },
      uGain: {
        value: 1
      },
      uFxGain: t
    },
    transparent: true,
    depthWrite: false,
    blending: 5,
    blendSrc: 201,
    blendDst: 205,
    blendEquation: 100,
    side: 2,
    toneMapped: false,
    fog: false
  });
  let f = new k(u, d);
  f.name = e;
  f.visible = false;
  f.frustumCulled = false;
  f.renderOrder = 3;
  return {
    mesh: f,
    material: d,
    push(e, t, a, o) {
      if (i > 0) {
        let s = e - n[3];
        let c = t - n[4];
        let l = a - n[5];
        if (i === 1 || s * s + c * c + l * l >= jo * jo) {
          n.copyWithin(3, 0, 63);
          r.copyWithin(1, 0, 21);
          i = Math.min(22, i + 1);
          r[1] = o;
        }
      } else {
        i = 1;
      }
      n[0] = e;
      n[1] = t;
      n[2] = a;
      r[0] = o;
    },
    update(e, t) {
      let c = a.array;
      let l = o.array;
      let u = s.array;
      let d = false;
      let p = Math.max(0, i - 1);
      for (let a = 0; a < 22; a += 1) {
        let o = Math.min(a, p);
        let s = Math.max(0, o - 1);
        let f = Math.min(p, o + 1);
        let m = n[s * 3] - n[f * 3];
        let h = n[s * 3 + 1] - n[f * 3 + 1];
        let g = n[s * 3 + 2] - n[f * 3 + 2];
        let _ = Math.hypot(m, h, g);
        if (_ > 0.000001) {
          m /= _;
          h /= _;
          g /= _;
        }
        let v = a < i - 1 ? Math.min(1, Math.max(a / (i - 1), (e - r[o]) / t)) : 1;
        if (v < 1) {
          d = true;
        }
        for (let e = 0; e < 2; e += 1) {
          let t = (a * 2 + e) * 3;
          c[t] = n[o * 3];
          c[t + 1] = n[o * 3 + 1];
          c[t + 2] = n[o * 3 + 2];
          l[t] = m;
          l[t + 1] = h;
          l[t + 2] = g;
          u[a * 2 + e] = v;
        }
      }
      a.needsUpdate = true;
      o.needsUpdate = true;
      s.needsUpdate = true;
      f.visible = d;
      return d;
    },
    clear() {
      i = 0;
      f.visible = false;
    },
    count: () => i,
    dispose() {
      u.dispose();
      d.dispose();
    }
  };
}
var No = {
  capacity: 28,
  minTan: 0.016,
  floorPullM: 0.25,
  clipFadeM: 0.2
};
var Po = `
attribute vec4 iPos;
attribute vec4 iHalo;
attribute vec4 iCore;
attribute vec4 iRing;
attribute vec4 iShape;
attribute vec4 iSize;
attribute vec4 iMisc;
attribute vec4 iClip;
uniform float uMinTan;
varying vec2 vUv;
varying vec3 vHalo;
varying vec3 vCore;
varying vec3 vRing;
varying vec4 vShape;
varying vec4 vSize;
varying vec2 vMisc;
varying vec4 vRingFlare;
varying float vClipM;
void main() {
  vec4 mv = viewMatrix * vec4(iPos.xyz, 1.0);
  float dist = max(length(mv.xyz), 1e-3);
  // Uzakta hale en az bu acisal boyda kalir; olculer birlikte buyur.
  float grow = iHalo.a > 0.45 ? max(1.0, dist * uMinTan / max(iSize.x * iPos.w, 1e-3)) : 1.0;
  float k = 1.0 - min(iMisc.x, dist * 0.45) / dist;
  mv.xyz *= k;
  vec2 off = position.xy * 2.0 * iPos.w * grow;
  // Duvar yuzune uzaklik (m; cekilmemis duzlemde): eksi = yuzun gerisi.
  vClipM = dot(iClip.xyz, iClip.xyz) > 0.5 ? dot(iClip.xyz, iPos.xyz) + iClip.w + dot((mat3(viewMatrix) * iClip.xyz).xy, off) : 1.0;
  mv.xy += off * k;
  vUv = position.xy * 2.0;
  vHalo = iHalo.rgb;
  vCore = iCore.rgb;
  vRing = iRing.rgb;
  vShape = vec4(iHalo.a, iCore.a, iShape.x, iShape.y);
  vSize = iSize;
  vMisc = vec2(iMisc.y, iMisc.z * smoothstep(0.25, 1.1, dist));
  vRingFlare = vec4(iRing.a, iShape.z, iShape.w, iMisc.w);
  gl_Position = projectionMatrix * mv;
  // Alt kenar: ayni ekran noktasi, biraz daha yakin derinlik.
  if (position.y < -0.1 && iSize.w > 0.0) {
    vec4 near = projectionMatrix * vec4(mv.xyz * (1.0 - min(iSize.w, dist * 0.3) / dist), 1.0);
    gl_Position.z = near.z / near.w * gl_Position.w;
  }
}
`;
var Fo = `
uniform float uFxGain;
uniform float uHot;
uniform float uClipFade;
varying vec2 vUv;
varying vec3 vHalo;
varying vec3 vCore;
varying vec3 vRing;
varying vec4 vShape;
varying vec4 vSize;
varying vec2 vMisc;
varying vec4 vRingFlare;
varying float vClipM;
vec3 shown(vec3 c) { return linearToOutputTexel(vec4(c, 1.0)).rgb; }
void main() {
  float r = length(vUv);
  if (r >= 1.0 || vClipM <= 0.0) discard;
  float px = fwidth(r);
  float edge = 1.0 - smoothstep(0.8, 1.0, r);
  // Hale: dar parlak govde + genis yumusak etek (bloom'un iki olcegi).
  float hr = r / max(vSize.x, 1e-3);
  float cold = 1.0 - uHot;
  float halo = (0.78 * exp(-hr * hr * 7.0) + 0.42 * exp(-hr * 2.9)) * (1.0 - smoothstep(0.7, 1.15, hr)) * vShape.x;
  // Isinlar: ucu incelen dokuz lob, boylari tohumdan.
  float rays = 0.0;
  if (uHot > 0.5 && vShape.w > 0.01) {
    for (int i = 0; i < 9; i += 1) {
      float fi = float(i);
      float h = fract(sin(fi * 78.233 + 4.1) * 43758.5453);
      float a = fi * 0.698 + h * 0.5 + vMisc.x;
      vec2 d = vec2(cos(a), sin(a));
      float along = dot(vUv, d);
      float perp = abs(vUv.x * d.y - vUv.y * d.x);
      float len = vSize.z * (0.45 + 0.55 * fract(h * 7.31));
      float k = clamp(along / max(len, 1e-3), 0.0, 1.0);
      float w = max(vSize.z * (0.018 + 0.085 * k), px * 0.8);
      rays += exp(-(perp * perp) / (w * w)) * smoothstep(0.0, 0.04, along) * (1.0 - k) * (1.0 - 0.35 * k);
    }
    rays = min(1.0, rays) * vShape.w;
  }
  vec3 haloC = shown(vHalo);
  vec3 coreC = shown(vCore);
  float glow = clamp(halo * cold + rays, 0.0, 1.0);
  // Halenin ortasi ve isinlarin dibi sicak renge doner (koyu duvarda parlaklik, beyaz duvarda ton buradan okunur).
  vec3 color = mix(haloC, coreC, clamp(rays * exp(-hr * 3.2) * 0.8 + 0.62 * exp(-hr * hr * 26.0), 0.0, 1.0)) * glow;
  float alpha = glow * 0.94;
  if (uHot > 0.5 && vRingFlare.z > 0.01) {
    float t = max(0.012 * vRingFlare.w, px * 1.2);
    float flare = exp(-(vUv.y * vUv.y) / (t * t)) * exp(-abs(vUv.x) * 2.6 / max(vRingFlare.w, 1e-3)) * vRingFlare.z;
    color = mix(color, mix(haloC, coreC, 0.75), clamp(flare, 0.0, 1.0));
    alpha = mix(alpha, 1.0, clamp(flare, 0.0, 1.0));
  }
  if (uHot < 0.5 && vRingFlare.y > 0.01) {
    float w = max(0.028 * vRingFlare.x, px * 1.1);
    float d = (r - vRingFlare.x) / w;
    float ring = clamp(exp(-d * d) + 0.22 * exp(-abs(d) * 0.42), 0.0, 1.0) * vRingFlare.y;
    color = mix(color, shown(vRing), ring);
    alpha = mix(alpha, 1.0, ring);
  }
  float cr = r / max(vSize.y, px * 1.5);
  if (uHot > 0.5 && vShape.z > 0.01) {
    float dark = (1.0 - smoothstep(0.72, 1.05, cr)) * vShape.z;
    float rim = exp(-pow((cr - 1.12) / 0.34, 2.0)) * 0.85 * vShape.x;
    color = mix(color, mix(haloC, coreC, 0.45), clamp(rim, 0.0, 1.0));
    alpha = mix(alpha, 1.0, clamp(rim, 0.0, 1.0));
    color = mix(color, haloC * 0.12, dark);
    alpha = mix(alpha, 1.0, dark);
  }
  // Ortasi beyaza doymus, kenari yumusak: duz bir disk degil isik.
  float core = clamp((1.0 - smoothstep(0.15, 0.95, cr)) + 0.6 * exp(-cr * cr * 0.85), 0.0, 1.0) * vShape.y * uHot;
  color = mix(color, mix(coreC, vec3(1.0), 0.85 * (1.0 - smoothstep(0.1, 0.8, cr))), core);
  alpha = mix(alpha, 1.0, core);
  if (alpha <= 0.002) discard;
  float k = edge * vMisc.y * smoothstep(0.0, uClipFade, vClipM);
  gl_FragColor = vec4(color * k * uFxGain, alpha * k);
}
`;
var Io = [`iPos`, `iHalo`, `iCore`, `iRing`, `iShape`, `iSize`, `iMisc`, `iClip`];
function Lo(e, t = {
  value: 1
}) {
  let n = No.capacity;
  let r = new P(1, 1, 1, 2);
  let i = new X();
  i.setAttribute(`position`, r.getAttribute(`position`));
  i.setIndex(r.getIndex());
  let a = Io.map(e => {
    let t = new de(new Float32Array(n * 4), 4);
    t.setUsage(F);
    i.setAttribute(e, t);
    return t;
  });
  let [o, s, c, l, u, d, f, p] = a.map(e => e.array);
  let m = {
    start: 0,
    count: 0
  };
  for (let e of a) {
    ht(e, m);
  }
  i.instanceCount = 0;
  let h = new K();
  h.name = e;
  h.visible = false;
  let g = [0, 1].map(n => {
    let r = new W({
      name: e,
      vertexShader: Po,
      fragmentShader: Fo,
      uniforms: {
        uFxGain: t,
        uMinTan: {
          value: No.minTan
        },
        uClipFade: {
          value: No.clipFadeM
        },
        uHot: {
          value: n
        }
      },
      transparent: true,
      depthWrite: false,
      blending: 5,
      blendSrc: 201,
      blendDst: 205,
      blendEquation: 100,
      toneMapped: false,
      fog: false
    });
    let a = new k(i, r);
    a.name = `${e}-${n ? `hot` : `halo`}`;
    a.frustumCulled = false;
    a.renderOrder = n ? 17 : 9;
    h.add(a);
    return r;
  });
  let _ = new Q(1, 1, 1);
  let v = {
    x: 0,
    y: 0,
    z: 0,
    halo: _,
    core: _,
    ring: _,
    haloM: 0,
    haloGain: 0,
    coreM: 0,
    coreGain: 0,
    dark: 0,
    rayM: 0,
    rayGain: 0,
    ringM: 0,
    ringGain: 0,
    flareM: 0,
    flareGain: 0,
    pullM: 0,
    floorM: 0,
    clipX: 0,
    clipY: 0,
    clipZ: 0,
    clipD: 0,
    angle: 0,
    fade: 1
  };
  let y = 0;
  let b = (e, t, n, r, i, a) => {
    e[t] = n;
    e[t + 1] = r;
    e[t + 2] = i;
    e[t + 3] = a;
  };
  return {
    group: h,
    spec: v,
    begin() {
      y = 0;
    },
    reset(e, t, n) {
      v.x = e;
      v.y = t;
      v.z = n;
      v.haloM = v.haloGain = v.coreM = v.coreGain = v.dark = v.rayM = v.rayGain = 0;
      v.ringM = v.ringGain = v.flareM = v.flareGain = v.pullM = v.floorM = v.angle = 0;
      v.clipX = v.clipY = v.clipZ = v.clipD = 0;
      v.fade = 1;
      return v;
    },
    push() {
      if (y >= n || !(v.fade > 0.003)) {
        return -1;
      }
      let e = Math.max(0.05, v.haloM * 1.15, v.coreM * 1.6, v.rayGain > 0 ? v.rayM : 0, v.ringGain > 0 ? v.ringM * 1.14 : 0, v.flareGain > 0 ? v.flareM : 0);
      let t = y * 4;
      b(o, t, v.x, v.y, v.z, e);
      b(s, t, v.halo.r, v.halo.g, v.halo.b, v.haloGain);
      b(c, t, v.core.r, v.core.g, v.core.b, v.coreGain);
      b(l, t, v.ring.r, v.ring.g, v.ring.b, v.ringM / e);
      b(u, t, v.dark, v.rayGain, v.ringGain, v.flareGain);
      b(d, t, v.haloM / e, v.coreM / e, v.rayM / e, v.floorM);
      b(f, t, v.pullM, v.angle, v.fade, v.flareM / e);
      b(p, t, v.clipX, v.clipY, v.clipZ, v.clipD);
      y += 1;
      return y - 1;
    },
    move(e, t, n, r, i) {
      if (e < 0 || e >= y) {
        return;
      }
      let a = e * 4;
      b(o, a, t, n, r, o[a + 3] * i);
      f[a] *= i;
      d[a + 3] *= i;
    },
    end() {
      i.instanceCount = y;
      h.visible = y > 0;
      if (y !== 0) {
        m.count = y * 4;
        for (let e = 0; e < a.length; e += 1) {
          a[e].needsUpdate = true;
        }
      }
    },
    count: () => y,
    dispose() {
      i.dispose();
      r.dispose();
      for (let e of g) {
        e.dispose();
      }
    }
  };
}
var Ro = {
  fadeFrom: 0.66,
  shells: 16,
  openMs: 100,
  closeMs: 750,
  leerCloseMs: 300,
  farM: 32,
  renderOrder: -50
};
var zo = e => {
  let t = Math.min(1, Math.max(0, e));
  return t * t * (3 - t * 2);
};
var Bo = zo;
function Vo(e = Ro.shells) {
  return Array.from({
    length: e
  }, (t, n) => 1 - (1 - Bo((n + 1) / e)) / (1 - Bo(n / e)));
}
var Ho = `
attribute vec2 aShell;
varying vec3 vView;
flat varying vec2 vShell;
flat varying vec2 vDepth;
void main() {
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  vView = view.xyz;
  vShell = aShell;
  vDepth = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);
  gl_Position = projectionMatrix * view;
}`;
var Uo = `
uniform vec3 uColor;
uniform float uRadius;
varying vec3 vView;
flat varying vec2 vShell;
flat varying vec2 vDepth;
void main() {
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float share = (vShell.x + noise) / float(SHELLS);
  float z = normalize(vView).z * uRadius * mix(float(FADE_FROM), 1.0, share);
  gl_FragDepth = 0.5 * (vDepth.x * z + vDepth.y) / -z + 0.5;
  gl_FragColor = vec4(uColor, vShell.y);
  #include <colorspace_fragment>
}`;
function Wo() {
  let e = Ro;
  let t = new K();
  t.name = `nearsight-veil`;
  t.visible = false;
  t.frustumCulled = false;
  let n = new ce(1, 48, 24);
  let r = new X();
  r.setAttribute(`position`, n.getAttribute(`position`));
  r.setIndex(n.getIndex());
  r.setAttribute(`aShell`, new de(new Float32Array(Vo().flatMap((e, t) => [t, e])), 2));
  r.instanceCount = e.shells;
  let i = {
    uColor: {
      value: new Q()
    },
    uRadius: {
      value: e.farM
    }
  };
  let a = new W({
    name: `nearsight-shells`,
    uniforms: i,
    vertexShader: Ho,
    fragmentShader: Uo,
    defines: {
      SHELLS: e.shells,
      FADE_FROM: e.fadeFrom
    },
    side: 1,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    fog: false,
    toneMapped: false
  });
  let o = new k(r, a);
  o.name = `nearsight-shells`;
  o.frustumCulled = false;
  o.renderOrder = e.renderOrder;
  t.add(o);
  let s = new ee({
    side: 1,
    transparent: false,
    depthWrite: true,
    depthTest: true,
    fog: false,
    toneMapped: false
  });
  let c = new k(n, s);
  c.frustumCulled = false;
  t.add(c);
  let l = 0;
  let u = () => l <= $.leer.nearsightRadiusM ? e.leerCloseMs : e.closeMs;
  let d = -1;
  let f = -1;
  let p = null;
  let m = e.farM;
  return {
    group: t,
    sync(n, r, a, h, g, _, v) {
      if (n !== null) {
        if (d < 0 || f >= 0) {
          m = p ?? e.farM;
          d = _;
          f = -1;
        }
        l = n;
        let t = v ? 1 : zo((_ - d) / e.openMs);
        p = m + (l - m) * t;
      } else if (d >= 0) {
        if (f < 0) {
          f = _;
          m = p ?? l;
        }
        let t = v ? 1 : zo((_ - f) / u());
        p = m + (e.farM - m) * t;
        if (t >= 1 || _ < f) {
          d = -1;
          f = -1;
          p = null;
        }
      } else {
        p = null;
      }
      if (p === null) {
        t.visible = false;
        return;
      }
      t.visible = true;
      t.position.set(a, h, g);
      s.color.copy(r);
      i.uColor.value.copy(r);
      i.uRadius.value = p;
      o.scale.setScalar(p);
      c.scale.setScalar(p);
    },
    shownRadius: () => p,
    dispose() {
      n.dispose();
      r.dispose();
      a.dispose();
      s.dispose();
    }
  };
}
var Go = 0.9;
var Ko = {
  smokes: 4,
  projectiles: 4,
  eyes: 2,
  paranoia: 2,
  bursts: 4,
  shellScaleOmen: 1.035,
  shellScaleClove: 1.09,
  burstMs: 380,
  burstSizeM: 11,
  eyeBurstSizeM: 4,
  destroyedBurstSizeM: 2.4,
  flareSizeM: 1.5,
  smokeOrbSizeM: 1,
  hawkSizeM: 1.4,
  eyeSizeM: 2.4,
  trailMs: 400,
  vortexSizeM: 5.2,
  tubeRadiusM: 1.5,
  tubeMaxM: 18,
  waveFadeMs: 320
};
var qo = {
  curveball: {
    core: `phoenixCore`,
    flame: `phoenixFlame`,
    sizeM: Ko.flareSizeM,
    flicker: 1,
    gain: 1.15,
    trailWidthM: 0.2,
    trailGain: 1.25
  },
  guidingLight: {
    core: `skyeCore`,
    flame: `skyeGlow`,
    sizeM: 1.7,
    flicker: 0.2,
    gain: 0.5,
    trailWidthM: 0.17,
    trailGain: 0.8
  },
  darkCover: {
    core: `paranoia`,
    flame: `omenSwirl`,
    sizeM: Ko.smokeOrbSizeM,
    flicker: 0.6,
    gain: 1,
    trailWidthM: 0.12,
    trailGain: 0.8
  },
  ruse: {
    core: `cloveWhite`,
    flame: `clovePink`,
    sizeM: Ko.smokeOrbSizeM,
    flicker: 0.5,
    gain: 1,
    trailWidthM: 0.12,
    trailGain: 0.8
  },
  flashDrive: {
    core: `kayoCore`,
    flame: `kayoGlow`,
    sizeM: 0.52,
    flicker: 0.35,
    gain: 1,
    trailWidthM: 0.13,
    trailGain: 0.9
  },
  blindside: {
    core: `yoruCore`,
    flame: `yoruGlow`,
    sizeM: 0.58,
    flicker: 0.45,
    gain: 1.1,
    trailWidthM: 0.16,
    trailGain: 1
  },
  flashpoint: {
    core: `breachCore`,
    flame: `breachGlow`,
    sizeM: 0.68,
    flicker: 0.6,
    gain: 1.15,
    trailWidthM: 0.17,
    trailGain: 1
  },
  arcRose: {
    core: `vyseCore`,
    flame: `vyseGlow`,
    sizeM: 0.54,
    flicker: 0.25,
    gain: 1.05,
    trailWidthM: 0.12,
    trailGain: 0.9
  }
};
var Jo = 0.4;
var Yo = $.flashpoint.exitOffsetM;
var Xo = (e, t, n, r, i = 0, a = 0, o = 0, s = 0, c = 0) => ({
  haloM: e,
  gain: t,
  coreM: n,
  core: r,
  dark: c,
  rayM: i,
  ray: a,
  flareM: o,
  flare: s
});
var Zo = {
  curveball: {
    halo: `foe`,
    hot: `foeHot`,
    flight: Xo(0.9, 1, 0.085, 0, 0.75, 0.75, 0, 0, 1),
    warn0: Xo(1.05, 1, 0.095, 0, 0.9, 0.85, 0, 0, 1),
    warn1: Xo(2.1, 1.25, 0.14, 0, 1.9, 1, 0, 0, 1),
    pullM: 0.35
  },
  guidingLight: {
    halo: `foe`,
    hot: `foeFireHot`,
    flight: Xo(0.95, 0.78, 0.06, 0.6),
    warn0: Xo(2, 0.7, 0.36, 1, 1.5, 0.45, 1.6, 0.6),
    warn1: Xo(4.6, 0.75, 0.74, 1, 2.8, 0.6, 4.4, 1),
    pullM: 0.5
  },
  flashDrive: {
    halo: `foe`,
    hot: `foeHot`,
    flight: Xo(0.62, 0.8, 0.06, 0.9),
    warn0: Xo(1.1, 0.9, 0.1, 0.9, 0.9, 0.5),
    warn1: Xo(2.7, 1, 0.34, 1, 2.1, 0.85),
    pullM: 0.4
  },
  blindside: {
    halo: `foe`,
    hot: `foeViolet`,
    flight: Xo(0.34, 0.4, 0.03, 0.4),
    warn0: Xo(1.5, 0.95, 0.11, 1, 1.4, 0.8),
    warn1: Xo(2.7, 1, 0.21, 1, 2.6, 1),
    pullM: 0.4
  },
  flashpoint: {
    halo: `foeFire`,
    hot: `foeFireHot`,
    flight: Xo(0.8, 0.8, 0.12, 1, 0.8, 0.5),
    warn0: Xo(1.5, 0.95, 0.19, 1, 2.1, 0.9),
    warn1: Xo(2.7, 1, 0.36, 1, 3.3, 1),
    pullM: 0.8
  },
  arcRose: {
    halo: `foeFire`,
    hot: `foeFireHot`,
    flight: Xo(0.62, 0.95, 0.07, 0.9, 0.5, 0.5),
    warn0: Xo(1, 0.95, 0.12, 1, 1, 0.8),
    warn1: Xo(2.3, 1, 0.3, 1, 2.2, 1),
    pullM: 0.8
  }
};
var Qo = {
  ms: 340,
  haloM: 5.2,
  coreM: 0.95,
  rayM: 5.5
};
var $o = {
  flight: Xo(1, 0.95, 0.17, 0, 0, 0, 0, 0, 0.9),
  openMs: 240,
  open: Xo(3, 1, 0.42, 1, 2.4, 1),
  ready: Xo(2.3, 1, 0.2, 0, 0, 0, 0, 0, 0.9),
  live: Xo(1.35, 0.62, 0.2, 0)
};
var es = {
  openAtS: 0.66,
  leadS: 0.3
};
var ts = {
  fromM: 0.3,
  toM: 1.12
};
var ns = {
  fromM: 0.7,
  toM: 3
};
var rs = $.arcRose.armedDelayMs;
var is = {
  slots: 12,
  faceM: 0.55,
  behindM: 0.62,
  faceOffsetM: 0.16,
  behindOffsetM: 0.2
};
var as = new Set([`Phoenix_E_TelegraphicRiing`, `m_sphereTemp_Inst`]);
var os = {
  kayoCore: `#D6FFF9`,
  kayoGlow: `#22E5F5`,
  yoruCore: `#DBE8FF`,
  yoruGlow: `#2B7BFF`,
  breachCore: `#FFEBCC`,
  breachGlow: `#FF8800`,
  vyseCore: `#FDE2FF`,
  vyseGlow: `#E84DFF`
};
var ss = [`phoenix`, `skye`, `reyna`, `kayo`, `yoru`, `breach`, `vyse`];
var cs = 64;
var ls = {
  curveball: `phoenix`,
  guidingLight: `skye`,
  flashDrive: `kayo`,
  blindside: `yoru`,
  flashpoint: `breach`,
  arcRose: `vyse`
};
function us(e, t) {
  let n = $;
  if (e.ability === `curveball`) {
    return Math.min(1, Math.max(0, (t - e.castMs - n.curveball.popWindupMs + n.curveball.warnMs) / n.curveball.warnMs));
  }
  if (e.phase !== `armed`) {
    return 0;
  }
  let r = e.ability === `flashDrive` ? n.flashDrive.telegraphMs : e.ability === `guidingLight` || e.ability === `blindside` || e.ability === `flashpoint` || e.ability === `arcRose` ? n[e.ability].popWindupMs : 0;
  if (r > 0) {
    return Math.min(1, Math.max(0, (t - e.phaseMs) / r));
  } else {
    return 0;
  }
}
function ds(e, t) {
  let n = $.leer;
  let r = Math.hypot(e.target.x - e.pos.x, e.target.y - e.pos.y, e.target.z - e.pos.z);
  let i = n.speedMps * Math.max(n.slowToScale, 1 - (1 - n.slowToScale) * (t - e.castMs) / n.slowMs);
  return Math.max(r / i, (n.activateMs - (t - e.castMs)) / 1000, 0);
}
var fs = new O(0, 1, 0);
var ps = [`omenSmoke`, `cloveSmoke`, `flashCorePhoenix`, `flashCoreSkye`, `flashCoreKayo`, `flashCoreYoru`, `flashCoreBreach`, `flashCoreVyse`, `paranoia`, `hawk`];
function ms(e, t = {}) {
  let n = Ko;
  let r = t.cascadeEnabled ?? true;
  let i = new K();
  i.name = `agent-abilities`;
  e.add(i);
  let a = {};
  for (let e of We) {
    a[e] = new Q(Ge[e]);
  }
  for (let [e, t] of Object.entries(os)) {
    a[e] = new Q(t);
  }
  let o = new T(new Uint8Array([255, 255, 255, 255]), 1, 1);
  o.name = `agent-ability-blank`;
  o.needsUpdate = true;
  let s = null;
  let c = [];
  let l = new B(1, 4);
  let u = new P(1, 1);
  u.deleteAttribute(`normal`);
  let d = oo();
  let f = so();
  let p = co();
  let m = false;
  let h = 0;
  let g = -Infinity;
  let _ = false;
  let v = new O();
  let y = {
    value: 1
  };
  let b = {
    value: 1
  };
  let x = new Set([Eo, vo, yo, _o]);
  let S = (e, t, n, r = {}) => new W({
    vertexShader: e,
    fragmentShader: t,
    uniforms: {
      ...n,
      uFxGain: x.has(t) ? b : y
    },
    toneMapped: false,
    fog: false,
    ...r
  });
  let C = {
    transparent: true,
    depthWrite: false
  };
  let w = {
    ...C,
    blending: 5,
    blendSrc: 201,
    blendDst: 205,
    blendEquation: 100
  };
  let E = (e, t, n = 3) => {
    let r = new k(u, t);
    r.name = e;
    r.visible = false;
    r.frustumCulled = false;
    r.renderOrder = n;
    i.add(r);
    return r;
  };
  let D = [];
  for (let e = 0; e < n.smokes; e += 1) {
    let t = S(fo, po, {
      uKind: {
        value: 0
      },
      uTime: {
        value: 0
      },
      uA: {
        value: a.omenDeep
      },
      uB: {
        value: a.omenSwirl
      },
      uC: {
        value: a.omenRim
      },
      uMap: {
        value: o
      },
      uUseMap: {
        value: 0
      }
    }, {
      side: 2
    });
    let n = S(fo, mo, {
      uColor: {
        value: a.omenRim
      },
      uF0: {
        value: 0.26
      },
      uStrength: {
        value: 0.5
      },
      uTime: {
        value: 0
      }
    }, C);
    let r = S(fo, ho, {
      uColor: {
        value: a.omenFog
      },
      uStrength: {
        value: 0.85
      },
      uTime: {
        value: 0
      },
      uCenter: {
        value: new O()
      },
      uRadius: {
        value: 1
      }
    }, {
      ...C,
      side: 2
    });
    let s = new k(l, t);
    let c = new k(l, n);
    let u = new k(f, r);
    s.name = `ability-smoke-${e}`;
    c.name = `ability-smoke-shell-${e}`;
    u.name = `ability-smoke-fog-${e}`;
    s.visible = false;
    c.visible = false;
    u.visible = false;
    c.renderOrder = 2;
    u.renderOrder = 2;
    i.add(s, c, u);
    D.push({
      inner: s,
      shell: c,
      fog: u,
      innerMat: t,
      shellMat: n,
      fogMat: r
    });
  }
  let A = S(To, Eo, {
    uCore: {
      value: a.skyeCore
    },
    uGlow: {
      value: a.skyeGlow
    },
    uFlap: {
      value: 0
    }
  }, {
    side: 2
  });
  let j = [];
  for (let e = 0; e < n.projectiles; e += 1) {
    let t = S(go, vo, {
      uSize: {
        value: 1
      },
      uRot: {
        value: 0
      },
      uCore: {
        value: a.phoenixCore
      },
      uFlame: {
        value: a.phoenixFlame
      },
      uTime: {
        value: 0
      },
      uFlicker: {
        value: 1
      },
      uGain: {
        value: 1
      }
    }, w);
    let r = E(`ability-projectile-${e}`, t);
    let o = new K();
    o.name = `ability-hawk-${e}`;
    o.visible = false;
    let s = new k(d, A);
    s.name = `ability-hawk-bird-${e}`;
    s.scale.setScalar(n.hawkSizeM);
    s.frustumCulled = false;
    o.add(s);
    let c = Mo(`ability-trail-${e}`, b);
    i.add(o, c.mesh);
    let l = {
      key: -1,
      seen: false,
      foe: true,
      armedAtMs: -1,
      chargedAtMs: -1,
      orb: r,
      orbMat: t,
      hawk: o,
      bird: s,
      model: null,
      mixer: null,
      trail: c,
      lastX: 0,
      lastY: 0,
      lastZ: 0,
      hasLast: false,
      headX: 0,
      headY: 0,
      headZ: 1,
      mounted: false,
      mountX: 0,
      mountY: 0,
      mountZ: 0,
      birthMs: 0,
      histHead: 0,
      histCount: 0,
      histT: new Float64Array(cs),
      histX: new Float32Array(cs),
      histY: new Float32Array(cs),
      histZ: new Float32Array(cs),
      trailSample: [0, 0, 0],
      sampleTrail: e => he(l, e)
    };
    j.push(l);
  }
  let M = [];
  for (let e = 0; e < n.eyes; e += 1) {
    let t = S(go, yo, {
      uSize: {
        value: n.eyeSizeM
      },
      uRot: {
        value: 0
      },
      uCore: {
        value: a.leerCore
      },
      uRing: {
        value: a.leerRing
      },
      uPupil: {
        value: a.leerPupil
      },
      uTime: {
        value: 0
      },
      uOpen: {
        value: 1
      },
      uGain: {
        value: 1
      }
    }, w);
    M.push({
      mesh: E(`ability-leer-eye-${e}`, t),
      mat: t,
      key: -1,
      sizeM: 0,
      active: false,
      x: 0,
      y: 0,
      z: 0,
      dirX: 0,
      dirY: 0,
      dirZ: -1,
      cascadeReqIndex: -1,
      glowIndex: -1
    });
  }
  let N = [];
  for (let e = 0; e < n.paranoia; e += 1) {
    let t = S(go, bo, {
      uSize: {
        value: n.vortexSizeM
      },
      uRot: {
        value: 0
      },
      uA: {
        value: a.paranoia
      },
      uB: {
        value: a.omenDeep
      },
      uGlint: {
        value: a.paranoiaGlow
      },
      uTime: {
        value: 0
      },
      uFade: {
        value: 1
      },
      uMap: {
        value: o
      },
      uUseMap: {
        value: 0
      }
    }, w);
    let r = S(xo, So, {
      uA: {
        value: a.paranoia
      },
      uB: {
        value: a.omenDeep
      },
      uTime: {
        value: 0
      },
      uLen: {
        value: 1
      },
      uFade: {
        value: 1
      }
    }, {
      ...C,
      side: 2
    });
    let s = E(`ability-paranoia-${e}`, t);
    let c = new k(p, r);
    c.name = `ability-paranoia-tube-${e}`;
    c.visible = false;
    c.frustumCulled = false;
    c.renderOrder = 2;
    i.add(c);
    N.push({
      key: -1,
      seen: false,
      head: s,
      headMat: t,
      tube: c,
      tubeMat: r,
      endMs: -1
    });
  }
  let F = [];
  for (let e = 0; e < n.bursts; e += 1) {
    let t = S(go, _o, {
      uSize: {
        value: n.burstSizeM
      },
      uRot: {
        value: 0
      },
      uCore: {
        value: a.skyeCore
      },
      uGlow: {
        value: a.skyeGlow
      },
      uSeed: {
        value: 0
      },
      uFade: {
        value: 0
      },
      uReach: {
        value: 1
      },
      uMap: {
        value: o
      },
      uUseMap: {
        value: 0
      }
    }, w);
    F.push({
      mesh: E(`ability-burst-${e}`, t, 4),
      mat: t,
      atMs: -1,
      sizeM: n.burstSizeM,
      seed: 0,
      mounted: false,
      mountX: 0,
      mountY: 0,
      mountZ: 0
    });
  }
  let I = 0;
  let L = Lo(`ability-flash-glow`, b);
  i.add(L.group);
  let R = Array.from({
    length: 6
  }, () => ({
    atMs: -1,
    halo: a.foe,
    hot: a.foeHot,
    x: 0,
    y: 0,
    z: 0,
    seed: 0,
    pullM: 0,
    mounted: false,
    mountX: 0,
    mountY: 0,
    mountZ: 0
  }));
  let z = 0;
  let V = Array.from({
    length: is.slots
  }, () => ({
    viewerId: -1,
    startMs: -1,
    endMs: -1
  }));
  let te = {
    x: 0,
    y: 0,
    z: 0,
    dirX: 0,
    dirZ: -1
  };
  let H = 0;
  let ne = Array.from({
    length: 16
  }, () => ({
    active: false,
    sys: ``,
    atMs: -1,
    durMs: 0,
    pos: [0, 0, 0],
    dir: [0, 0, -1],
    seed: 0,
    depthTest: true,
    mounted: false,
    mountX: 0,
    mountY: 0,
    mountZ: 0
  }));
  let re = 0;
  let U = Array.from({
    length: 32
  }, () => ({
    clip: undefined,
    clipPlane: [0, 0, 0, 0],
    sys: ``,
    t: 0,
    pos: [0, 0, 0],
    dir: [0, 0, -1],
    trail: undefined,
    seed: 0,
    scale: 1,
    order: 10,
    depthTest: true
  }));
  let G = 0;
  let ie = () => {
    for (let e = 0; e < U.length; e += 1) {
      U[e].sys = ``;
    }
    G = 0;
  };
  let ae = (e, t, n, r, i, a, o, s, c, l, u = 1, d, f = true, p) => {
    if (G >= U.length) {
      return;
    }
    let m = U[G];
    G += 1;
    m.sys = e;
    m.t = t;
    m.pos[0] = n;
    m.pos[1] = r;
    m.pos[2] = i;
    m.dir[0] = a;
    m.dir[1] = o;
    m.dir[2] = s;
    m.trail = d;
    m.seed = c;
    m.order = l;
    m.scale = u;
    m.depthTest = f;
    m.clip = undefined;
    if (p) {
      for (let e = 0; e < 4; e += 1) {
        m.clipPlane[e] = p[e];
      }
      m.clip = m.clipPlane;
    }
  };
  let oe = [0, 0, 0, 0];
  let ce = (e, n, r, i) => {
    let a = t.camera;
    if (!e.mounted || !a) {
      return null;
    }
    let o = a.matrixWorld.elements;
    let s = Yo - (n * e.mountX + r * e.mountY + i * e.mountZ);
    if (o[12] * e.mountX + o[13] * e.mountY + o[14] * e.mountZ + s >= 0) {
      return null;
    } else {
      oe[0] = e.mountX;
      oe[1] = e.mountY;
      oe[2] = e.mountZ;
      oe[3] = s;
      return oe;
    }
  };
  let le = (e, t) => {
    e.mounted = t?.mounted === true;
    if (t) {
      e.mountX = t.mountX;
      e.mountY = t.mountY;
      e.mountZ = t.mountZ;
    }
  };
  let ue = (e, t) => {
    e.floorM = t.mounted ? 0 : No.floorPullM;
    let n = ce(t, e.x, e.y, e.z);
    if (n) {
      e.pullM = 0;
      e.clipX = n[0];
      e.clipY = n[1];
      e.clipZ = n[2];
      e.clipD = n[3];
    }
  };
  let q = (e, t, n, r) => {
    e.haloM = t.haloM + (n.haloM - t.haloM) * r;
    e.haloGain = t.gain + (n.gain - t.gain) * r;
    e.coreM = t.coreM + (n.coreM - t.coreM) * r;
    e.coreGain = t.core + (n.core - t.core) * r;
    e.dark = t.dark + (n.dark - t.dark) * r;
    e.rayM = t.rayM + (n.rayM - t.rayM) * r;
    e.rayGain = t.ray + (n.ray - t.ray) * r;
    e.flareM = t.flareM + (n.flareM - t.flareM) * r;
    e.flareGain = t.flare + (n.flare - t.flare) * r;
  };
  let de = e => {
    for (let t of j) {
      if (t.key === e) {
        return t;
      }
    }
    return null;
  };
  let fe = (e, t, n, r, i, o) => {
    let s = R[z];
    z = (z + 1) % R.length;
    let c = qo[e];
    s.atMs = r;
    s.halo = t ? a[Zo[e].halo] : a[c.flame];
    s.hot = t ? a[Zo[e].hot] : a[c.core];
    s.x = n.x;
    s.y = n.y;
    s.z = n.z;
    s.seed = i;
    s.pullM = Zo[e].pullM;
    le(s, o);
  };
  let pe = (e, t, n) => {
    let r = null;
    for (let i of V) {
      if (i.viewerId === e && i.endMs > t) {
        if (n <= i.endMs) {
          return;
        }
        r = i;
        break;
      }
      if (i.endMs <= t) {
        r ??= i;
      }
    }
    if (r) {
      r.viewerId = e;
      r.startMs = t;
      r.endMs = n;
    }
  };
  let me = (e, t, n, r, i) => {
    let a = Math.max(0, (t - e.birthMs) / 1000);
    if (e.histCount > 0) {
      let t = (e.histHead + e.histCount - 1) % cs;
      if (a - e.histT[t] <= 0.004) {
        return;
      }
    }
    if (e.histCount < cs) {
      let t = (e.histHead + e.histCount) % cs;
      e.histT[t] = a;
      e.histX[t] = n;
      e.histY[t] = r;
      e.histZ[t] = i;
      e.histCount += 1;
    } else {
      let t = e.histHead;
      e.histT[t] = a;
      e.histX[t] = n;
      e.histY[t] = r;
      e.histZ[t] = i;
      e.histHead = (e.histHead + 1) % cs;
    }
  };
  let he = (e, t) => {
    let n = e.histCount;
    if (n <= 0) {
      e.trailSample[0] = e.lastX;
      e.trailSample[1] = e.lastY;
      e.trailSample[2] = e.lastZ;
      return e.trailSample;
    }
    let r = e.histHead;
    if (t <= e.histT[r] || n === 1) {
      e.trailSample[0] = e.histX[r];
      e.trailSample[1] = e.histY[r];
      e.trailSample[2] = e.histZ[r];
      return e.trailSample;
    }
    let i = (e.histHead + n - 1) % cs;
    if (t >= e.histT[i]) {
      e.trailSample[0] = e.histX[i];
      e.trailSample[1] = e.histY[i];
      e.trailSample[2] = e.histZ[i];
      return e.trailSample;
    }
    for (let r = 1; r < n; r += 1) {
      let n = (e.histHead + r) % cs;
      if (e.histT[n] >= t) {
        let i = (e.histHead + r - 1) % cs;
        let a = e.histT[i];
        let o = e.histT[n] - a;
        let s = o > 0.000001 ? (t - a) / o : 0;
        e.trailSample[0] = e.histX[i] + (e.histX[n] - e.histX[i]) * s;
        e.trailSample[1] = e.histY[i] + (e.histY[n] - e.histY[i]) * s;
        e.trailSample[2] = e.histZ[i] + (e.histZ[n] - e.histZ[i]) * s;
        return e.trailSample;
      }
    }
    e.trailSample[0] = e.histX[i];
    e.trailSample[1] = e.histY[i];
    e.trailSample[2] = e.histZ[i];
    return e.trailSample;
  };
  let J = (e, t, n, r, i, a, o, s, c, l = null) => {
    let u = ne[re];
    re = (re + 1) % ne.length;
    u.active = true;
    u.sys = e;
    u.atMs = t;
    u.durMs = n;
    u.pos[0] = r.x;
    u.pos[1] = r.y;
    u.pos[2] = r.z;
    u.dir[0] = i;
    u.dir[1] = a;
    u.dir[2] = o;
    u.seed = s;
    u.depthTest = c;
    le(u, l);
  };
  let ge = e => {
    e.key = -1;
    e.orb.visible = false;
    e.hawk.visible = false;
  };
  let _e = () => {
    for (let e of j) {
      ge(e);
      e.hasLast = false;
      e.histCount = 0;
      e.histHead = 0;
      e.trail.clear();
    }
    for (let e of N) {
      e.key = -1;
      e.endMs = -1;
      e.head.visible = false;
      e.tube.visible = false;
    }
    for (let e of F) {
      e.atMs = -1;
      e.mesh.visible = false;
    }
    for (let e of ne) {
      e.active = false;
      e.atMs = -1;
    }
    for (let e of R) {
      e.atMs = -1;
    }
    for (let e of V) {
      e.endMs = -1;
    }
    ie();
    L.begin();
    L.end();
  };
  let ve = (e, t) => {
    let n = null;
    for (let t of j) {
      if (t.key === e) {
        return t;
      }
      if (t.key === -1 && (n === null || !t.trail.mesh.visible && n.trail.mesh.visible)) {
        n = t;
      }
    }
    if (n === null) {
      return null;
    } else {
      n.key = e;
      n.hasLast = false;
      n.histCount = 0;
      n.histHead = 0;
      n.birthMs = t;
      n.armedAtMs = -1;
      n.chargedAtMs = -1;
      n.mounted = false;
      n.trail.clear();
      return n;
    }
  };
  let ye = e => {
    let t = null;
    for (let n of N) {
      if (n.key === e) {
        return n;
      }
      if (n.key === -1 && (t === null || n.endMs < 0 && t.endMs >= 0)) {
        t = n;
      }
    }
    if (t === null) {
      return null;
    } else {
      t.key = e;
      t.endMs = -1;
      return t;
    }
  };
  let Y = new ee({
    color: a.skyeCore.clone(),
    side: 2,
    toneMapped: false,
    fog: false
  });
  let xe = () => {
    Y.color.copy(s?.textures.hawk ? a.skyeCore : a.skyeGlow).multiplyScalar(b.value);
  };
  let Ce = e => {
    e.model &&= (e.mixer?.stopAllAction(), e.mixer = null, e.model.traverse(e => {
      if (e instanceof Se) {
        e.skeleton.dispose();
      }
    }), e.hawk.remove(e.model), null);
  };
  let we = () => {
    let e = s?.models.hawk ?? null;
    Y.map = s?.textures.hawk ?? null;
    xe();
    Y.needsUpdate = true;
    for (let t of j) {
      Ce(t);
      t.bird.visible = e === null;
      if (e === null) {
        continue;
      }
      let r = new K();
      let i = Be(e);
      i.traverse(e => {
        if (e instanceof k) {
          e.material = Y;
          e.frustumCulled = false;
        }
      });
      i.updateMatrixWorld(true);
      let a = new be().setFromObject(i);
      let o = a.getSize(new O());
      let s = a.getCenter(new O());
      let c = Math.max(o.x, o.y, o.z, 0.001);
      i.position.sub(s);
      r.add(i);
      r.scale.setScalar(n.hawkSizeM / c);
      let l = e.animations.find(e => e.name === `flap`) ?? null;
      if (l) {
        t.mixer = new se(i);
        t.mixer.clipAction(l).play();
      }
      t.model = r;
      t.hawk.add(r);
    }
  };
  let Te = Wo();
  let Ee = 0;
  let De = new Q();
  let Oe = new Q();
  e.add(Te.group);
  let ke = mt(e, {
    fxGlow: b.value,
    fxSurface: y.value,
    hdr: true,
    skipRibbons: true,
    prewarm: true,
    skipMaterials: as
  });
  let X = e => r && !!s?.packs[e];
  let Z = (e, t) => t && !m && X(e);
  return {
    setColors(e) {
      let t = e.fx ?? Ge;
      for (let e of We) {
        a[e].set(t[e] ?? Ge[e]);
      }
      xe();
    },
    setExposure(e) {
      y.value = e.surface;
      b.value = e.glow;
      xe();
      ke.setExposure(e.glow, e.surface);
    },
    setReducedMotion(e) {
      m = e;
    },
    setAssets(e) {
      s = e;
      c.length = 0;
      for (let t of ps) {
        if (e.textures[t]) {
          c.push(`texture:${t}`);
        }
      }
      if (e.models.hawk) {
        c.push(`model:hawk`);
      }
      if (r) {
        for (let t of ss) {
          if (e.packs[t]) {
            c.push(`cascade:${t}`);
          }
        }
        ke.setPacks(e.packs, e.packTextures);
      } else {
        ke.setPacks({}, {});
      }
      let t = e.textures.paranoia ?? null;
      for (let e of N) {
        e.headMat.uniforms.uMap.value = t ?? o;
        e.headMat.uniforms.uUseMap.value = +!!t;
      }
      we();
    },
    setNearsight(e, n, r, i, o, s, c) {
      if (n === `paranoia`) {
        De.copy(a.paranoiaNear);
      } else if (n === `leer`) {
        De.copy(a.leerNear);
      }
      Oe.copy(De).multiplyScalar(y.value);
      Te.sync(e, Oe, r, i, o, s, m);
      Ee = 0;
      let l = Te.shownRadius();
      if (l === null || !c || c.length === 0) {
        return;
      }
      let u = l * Go;
      let d = false;
      for (let e of M) {
        if (!e.active || !c.includes(e.key)) {
          continue;
        }
        let t = e.x - r;
        let n = e.y - i;
        let a = e.z - o;
        let s = Math.hypot(t, n, a);
        if (!(s > u)) {
          continue;
        }
        let l = u / s;
        let f = r + t * l;
        let p = i + n * l;
        let m = o + a * l;
        if (e.mesh.visible) {
          e.mesh.position.set(f, p, m);
          e.mat.uniforms.uSize.value = e.sizeM * l;
        }
        if (e.cascadeReqIndex >= 0 && e.cascadeReqIndex < G) {
          let t = U[e.cascadeReqIndex];
          t.pos[0] = f;
          t.pos[1] = p;
          t.pos[2] = m;
          t.scale *= l;
          d = true;
        }
        if (e.glowIndex >= 0) {
          L.move(e.glowIndex, f, p, m, l);
          L.end();
        }
        Ee += 1;
      }
      if (d) {
        ke.render(U, t.camera ?? null, m);
      }
    },
    onEvents(e, t) {
      for (let r of e) {
        if (r.type === `flashed`) {
          pe(r.viewerId, t, t + r.fullMs);
          continue;
        }
        if (r.type === `arm` || r.type === `charged`) {
          let e = de(r.key);
          if (e) {
            if (r.type === `charged`) {
              e.chargedAtMs = t;
            } else {
              e.armedAtMs = t;
            }
          }
          let n = e?.foe ?? true;
          if (r.type === `charged`) {
            if (Z(`skye`, n)) {
              J(`skye.charged`, t, 400, r.pos, 0, 0, -1, r.key, true);
            }
          } else if (r.ability === `guidingLight`) {
            if (Z(`skye`, n)) {
              J(`skye.flash`, t, 1000, r.pos, e?.headX ?? 0, e?.headY ?? 0, e?.headZ ?? -1, r.key, true);
            }
          } else if (r.ability === `flashpoint` && Z(`breach`, n)) {
            J(`breach.telegraph`, t, 1200, r.pos, r.normal.x, r.normal.y, r.normal.z, r.key, true, {
              mounted: true,
              mountX: r.normal.x,
              mountY: r.normal.y,
              mountZ: r.normal.z
            });
          }
          continue;
        }
        let e = r.type === `eyeDestroyed` || r.type === `hawkDestroyed` || r.type === `roseDestroyed`;
        let i = e || r.type === `bounce` || r.type === `fizzle`;
        if (r.type !== `pop` && !i) {
          continue;
        }
        let c = r.type === `pop` || r.type === `bounce` || r.type === `fizzle` ? r.ability : r.type === `hawkDestroyed` ? `guidingLight` : r.type === `roseDestroyed` ? `arcRose` : `leer`;
        let l = de(r.key);
        let u = l?.foe ?? true;
        let d = r.type === `bounce`;
        let f = d ? r.normal.x : l ? l.headX : 0;
        let p = d ? r.normal.y : l ? l.headY : 0;
        let m = d ? r.normal.z : l ? l.headZ : -1;
        let h = r.type === `pop`;
        if (h && (c === `curveball` || c === `guidingLight` || c === `flashDrive` || c === `blindside` || c === `flashpoint` || c === `arcRose`)) {
          fe(c, u, r.pos, t, r.key, l);
        }
        if (h && c === `curveball` && Z(`phoenix`, u)) {
          J(`phoenix.boom`, t, 900, r.pos, f, p, m, r.key, true);
          continue;
        }
        if (h && c === `guidingLight` && Z(`skye`, u)) {
          continue;
        }
        if (r.type === `hawkDestroyed` && Z(`skye`, u)) {
          J(`skye.gone`, t, 1000, r.pos, f, p, m, r.key, false);
          continue;
        }
        if (r.type === `eyeDestroyed` && X(`reyna`)) {
          let e = null;
          for (let t of M) {
            if (t.key === r.key) {
              e = t;
            }
          }
          J(`reyna.death`, t, 1300, r.pos, e?.dirX ?? 0, e?.dirY ?? 0, e?.dirZ ?? -1, r.key, false);
          continue;
        }
        if (c === `flashDrive` && Z(`kayo`, u)) {
          if (d) {
            J(`kayo.bounce`, t, 900, r.pos, f, p, m, r.key, true);
          } else if (h) {
            J(`kayo.boom`, t, 600, r.pos, f, p, m, r.key, true);
          }
          continue;
        }
        if (c === `blindside` && Z(`yoru`, u)) {
          if (d) {
            J(`yoru.bounce`, t, 1000, r.pos, f, p, m, r.key, true);
          } else if (h) {
            J(`yoru.boom`, t, 700, r.pos, f, p, m, r.key, true);
          } else if (r.type === `fizzle`) {
            J(`yoru.fizzle`, t, 700, r.pos, f, p, m, r.key, true);
          }
          continue;
        }
        if (c === `flashpoint` && Z(`breach`, u)) {
          if (h) {
            J(`breach.boom`, t, 2000, r.pos, f, p, m, r.key, true, l);
          }
          continue;
        }
        if (c === `arcRose` && Z(`vyse`, u)) {
          if (r.type === `roseDestroyed`) {
            J(`vyse.destroy`, t, 750, r.pos, f, p, m, r.key, false);
          } else if (h) {
            J(`vyse.boom`, t, 500, r.pos, f, p, m, r.key, true, l);
          }
          continue;
        }
        if (!Le(c) && c !== `leer`) {
          continue;
        }
        let g = F[I];
        I = (I + 1) % F.length;
        g.atMs = t;
        g.sizeM = i ? n.destroyedBurstSizeM : n.burstSizeM;
        g.mat.depthTest = !e;
        le(g, e ? null : l);
        g.seed = r.key * 1.618 % 6.283;
        g.mesh.position.set(r.pos.x, r.pos.y, r.pos.z);
        let _ = g.mat.uniforms;
        let v = c === `leer` ? null : qo[c];
        let y = c !== `leer` && u ? Zo[c] : null;
        _.uCore.value = y ? a[y.hot] : v ? a[v.core] : a.leerCore;
        _.uGlow.value = y ? a[y.halo] : v ? a[v.flame] : a.leerRing;
        _.uSeed.value = g.seed;
        let b = i ? undefined : c === `curveball` ? s?.textures.flashCorePhoenix : c === `guidingLight` ? s?.textures.flashCoreSkye : c === `flashDrive` ? s?.textures.flashCoreKayo : c === `blindside` ? s?.textures.flashCoreYoru : c === `flashpoint` ? s?.textures.flashCoreBreach : c === `arcRose` ? s?.textures.flashCoreVyse : undefined;
        _.uMap.value = b ?? o;
        _.uUseMap.value = +!!b;
      }
    },
    sync(e, r) {
      if (r < g - 1 || !e) {
        _e();
      }
      g = r;
      if (e && !_) {
        _ = true;
        t.requestAssets?.();
      }
      h = m ? 0 : r / 1000;
      let i = 0;
      let c = 0;
      ie();
      L.begin();
      H = 0;
      for (let e of j) {
        e.seen = false;
      }
      for (let e of N) {
        e.seen = false;
      }
      for (let e of M) {
        e.active = false;
        e.cascadeReqIndex = -1;
        e.glowIndex = -1;
      }
      A.uniforms.uFlap.value = m ? 0.25 : Math.sin(h * Math.PI * 2 * 3.1);
      if (e) {
        for (let t of e) {
          if (t.phase !== `equip` && t.phase !== `done`) {
            if ((t.ability === `darkCover` || t.ability === `ruse`) && t.smoke) {
              if (i >= D.length) {
                continue;
              }
              let e = D[i++];
              let r = t.ability === `darkCover`;
              let c = t.smoke.radiusM * t.smoke.scale;
              let l = c > 0.01;
              let u = r ? n.shellScaleOmen : n.shellScaleClove;
              e.inner.visible = l;
              e.shell.visible = l;
              e.fog.visible = l;
              e.inner.position.set(t.smoke.x, t.smoke.y, t.smoke.z);
              e.shell.position.copy(e.inner.position);
              e.fog.position.set(t.smoke.x, t.smoke.y - $[t.ability].centerLiftM, t.smoke.z);
              e.inner.scale.setScalar(Math.max(0.001, c));
              e.shell.scale.setScalar(Math.max(0.001, c * u));
              e.fog.scale.setScalar(Math.max(0.001, c));
              let d = e.innerMat.uniforms;
              d.uKind.value = +!r;
              d.uTime.value = h;
              d.uA.value = r ? a.omenDeep : a.cloveLilac;
              d.uB.value = r ? a.omenSwirl : a.clovePink;
              d.uC.value = r ? a.omenRim : a.cloveWhite;
              let f = (r ? s?.textures.omenSmoke : s?.textures.cloveSmoke) ?? null;
              d.uMap.value = f ?? o;
              d.uUseMap.value = +!!f;
              let p = e.shellMat.uniforms;
              p.uColor.value = r ? a.omenRim : a.cloveWhite;
              p.uF0.value = Math.sqrt(1 - 1 / (u * u));
              p.uStrength.value = r ? 0.55 : 0.95;
              p.uTime.value = h;
              let m = e.fogMat.uniforms;
              m.uColor.value = r ? a.omenFog : a.cloveWhite;
              m.uStrength.value = (r ? 0.9 : 0.3) * t.smoke.scale;
              m.uTime.value = h;
              m.uCenter.value.set(t.smoke.x, t.smoke.y, t.smoke.z);
              m.uRadius.value = c;
            } else if (t.ability === `curveball` || t.ability === `guidingLight` || t.ability === `flashDrive` || t.ability === `blindside` || t.ability === `flashpoint` || t.ability === `arcRose` || t.ability === `darkCover` || t.ability === `ruse`) {
              let e = t.ability === `arcRose` && t.phase === `live`;
              if (t.phase !== `flight` && t.phase !== `armed` && !e || e && r - t.phaseMs > rs) {
                continue;
              }
              let n = ve(t.key, t.phaseMs);
              if (n === null) {
                continue;
              }
              n.seen = true;
              n.foe = t.team !== `player`;
              let i = qo[t.ability];
              let o = t.ability === `guidingLight`;
              let s = t.ability === `curveball`;
              let c = t.ability === `darkCover` || t.ability === `ruse`;
              let l = t.ability === `flashpoint` || t.ability === `arcRose`;
              n.mounted = l && (t.phase === `armed` || e);
              n.mountX = t.surfaceNormal.x;
              n.mountY = t.surfaceNormal.y;
              n.mountZ = t.surfaceNormal.z;
              let u = ce(n, t.pos.x, t.pos.y, t.pos.z);
              if (n.hasLast) {
                let e = t.pos.x - n.lastX;
                let r = t.pos.y - n.lastY;
                let i = t.pos.z - n.lastZ;
                let a = Math.hypot(e, r, i);
                if (a > 0.0001) {
                  n.headX = e / a;
                  n.headY = r / a;
                  n.headZ = i / a;
                }
              } else {
                let e = t.target.x - t.pos.x;
                let r = t.target.z - t.pos.z;
                let i = Math.hypot(e, r);
                n.headX = i > 0.0001 ? e / i : t.dir.x;
                n.headY = 0;
                n.headZ = i > 0.0001 ? r / i : t.dir.z;
              }
              n.lastX = t.pos.x;
              n.lastY = t.pos.y;
              n.lastZ = t.pos.z;
              n.hasLast = true;
              me(n, r, t.pos.x, t.pos.y, t.pos.z);
              let d = us(t, r);
              let f = t.phase === `armed` && !c ? d : 0;
              let p = s && r - t.castMs < $.curveball.hiddenMs;
              n.hawk.visible = o;
              if (o) {
                n.hawk.position.set(t.pos.x, t.pos.y, t.pos.z);
                n.hawk.lookAt(t.pos.x + n.headX, t.pos.y + n.headY, t.pos.z + n.headZ);
                n.mixer?.setTime(m ? 0 : r / 1000 % 600);
              }
              let g = t.phase === `armed`;
              let _ = c ? null : ls[t.ability];
              let v = _ !== null && Z(_, n.foe);
              let y = !c && n.foe ? Zo[t.ability] : null;
              let b = y ? a[y.hot] : a[i.core];
              let x = y ? a[y.halo] : a[i.flame];
              if (v && !p) {
                let i = Math.max(0, (r - t.castMs) / 1000);
                let a = Math.max(0, (r - t.phaseMs) / 1000);
                let {
                  x: o,
                  y: s,
                  z: c
                } = t.pos;
                let l = n.headX;
                let f = n.headY;
                let p = n.headZ;
                let m = t.surfaceNormal;
                if (_ === `phoenix`) {
                  ae(`phoenix.proj`, i, o, s, c, l, f, p, t.key, 12, 1, n.sampleTrail);
                } else if (_ === `skye`) {
                  if (!g) {
                    ae(`skye.aura`, i, o, s, c, l, f, p, t.key, 12, 1, n.sampleTrail);
                  }
                  if (r - n.birthMs < 1100) {
                    ae(`skye.summon`, i, o, s, c, l, f, p, t.key, 11);
                  }
                } else if (_ === `kayo`) {
                  if (g) {
                    ae(t.throwStyle === `overhand` ? `kayo.armedOver` : `kayo.armed`, a, o, s, c, l, f, p, t.key, 13, (t.throwStyle === `overhand` ? 2 : 1.5) * (0.45 + d * 0.55));
                  } else {
                    ae(`kayo.proj`, i, o, s, c, l, f, p, t.key, 12, 0.5, n.sampleTrail);
                  }
                } else if (_ === `yoru`) {
                  if (g) {
                    ae(`yoru.windup`, a, o, s, c, l, f, p, t.key, 13, 1, n.sampleTrail);
                  } else {
                    ae(`yoru.proj`, i, o, s, c, l, f, p, t.key, 12, 2, n.sampleTrail);
                  }
                } else if (_ === `breach`) {
                  if (!g) {
                    ae(`breach.proj`, i, o, s, c, l, f, p, t.key, 12, 0.6, n.sampleTrail);
                  }
                } else if (_ === `vyse`) {
                  if (g) {
                    ae(`vyse.placed`, a, o, s, c, m.x, m.y, m.z, t.key, 12, 1, undefined, true, u);
                    ae(`vyse.warning`, a, o, s, c, m.x, m.y, m.z, t.key, 13, 0.5, undefined, true, u);
                  } else if (!e) {
                    ae(`vyse.proj`, i, o, s, c, l, f, p, t.key, 12, 1, n.sampleTrail);
                  }
                }
              }
              n.orb.visible = !v && !p && u === null;
              if (n.orb.visible) {
                let e = n.orbMat.uniforms;
                n.orb.position.set(t.pos.x, t.pos.y, t.pos.z);
                e.uCore.value = b;
                e.uFlame.value = x;
                e.uTime.value = h + t.key * 1.7;
                e.uFlicker.value = i.flicker;
                e.uSize.value = i.sizeM * (1 + (o || l ? 1.2 : 0.6) * f);
                e.uGain.value = i.gain * (1 + (o ? 2.2 : 0.5) * f);
              }
              let S = n.trail.material.uniforms;
              S.uCore.value = b;
              S.uGlow.value = x;
              S.uWidth.value = i.trailWidthM;
              S.uGain.value = i.trailGain * (t.ability === `blindside` && !g ? 0.3 : 1);
              if (!p && (!g && !e || !l)) {
                n.trail.push(t.pos.x, t.pos.y, t.pos.z, r);
              }
              if (!c && !p) {
                let i = Zo[t.ability];
                let c = L.reset(t.pos.x, t.pos.y, t.pos.z);
                c.halo = x;
                c.core = b;
                c.ring = n.foe ? a.foeRing : b;
                if (g || s && d > 0) {
                  q(c, i.warn0, i.warn1, d * (0.55 + d * 0.45));
                } else {
                  q(c, i.flight, i.flight, 0);
                }
                c.pullM = l && !n.mounted ? Math.min(i.pullM, Jo) : i.pullM;
                ue(c, n);
                c.angle = t.key * 1.618 + (m ? 0 : h * 0.55);
                if (s) {
                  let e = Math.min(1, Math.max(0, (r - t.castMs - $.curveball.hiddenMs) / ($.curveball.popWindupMs - $.curveball.hiddenMs)));
                  c.ringM = ts.fromM + (ts.toM - ts.fromM) * Math.sqrt(e);
                  c.ringGain = 0.95;
                } else if (o) {
                  if (g && !v) {
                    c.ring = n.foe ? a.foeLeaf : a.skyeGlow;
                    c.ringM = ns.fromM + (ns.toM - ns.fromM) * d;
                    c.ringGain = 0.9;
                  } else if (!g && n.chargedAtMs >= 0 && r - n.chargedAtMs < 260) {
                    let e = 1 - (r - n.chargedAtMs) / 260;
                    c.haloM *= 1 + e * 0.9;
                    c.coreM += e * 0.12;
                    c.coreGain = Math.min(1, c.coreGain + e);
                    c.haloGain = Math.min(1, c.haloGain + e * 0.4);
                  }
                }
                if (e) {
                  c.fade = Math.min(1, (rs - (r - t.phaseMs)) / 250);
                }
                L.push();
              }
            } else if (t.ability === `leer` && (t.phase === `flight` || t.phase === `live`)) {
              if (c >= M.length) {
                continue;
              }
              let e = M[c++];
              let i = t.phase === `live`;
              let o = Math.max(0, r - t.phaseMs);
              e.active = true;
              e.key = t.key;
              e.x = t.pos.x;
              e.y = t.pos.y;
              e.z = t.pos.z;
              e.dirX = t.dir.x;
              e.dirY = t.dir.y;
              e.dirZ = t.dir.z;
              let s = i ? 0 : ds(t, r);
              let l = i ? es.openAtS + o / 1000 : es.openAtS - s;
              let u = i || s < es.leadS;
              if (X(`reyna`)) {
                e.mesh.visible = false;
                e.sizeM = n.eyeSizeM * (i ? 1 : 0.72);
                ae(u ? `reyna.birth` : `reyna.proj`, u ? l : o / 1000, t.pos.x, t.pos.y, t.pos.z, t.dir.x, t.dir.y, t.dir.z, t.key, 14);
                e.cascadeReqIndex = G - 1;
              } else {
                let r = i ? Math.min(1, o / 160) : 0.1;
                let a = i && !m ? 1 + Math.exp(-o / 110) * 0.28 : 1;
                let s = m || !i ? 1 : 1 + Math.sin(h * 8) * 0.05;
                let c = e.mat.uniforms;
                e.mesh.visible = true;
                e.mesh.position.set(t.pos.x, t.pos.y, t.pos.z);
                e.sizeM = n.eyeSizeM * (i ? 1 : 0.72) * a * s;
                c.uSize.value = e.sizeM;
                c.uOpen.value = r;
                c.uTime.value = h;
                c.uGain.value = 1;
              }
              let d = L.reset(t.pos.x, t.pos.y, t.pos.z);
              d.halo = a.leerCore;
              d.core = a.foeHot;
              d.ring = a.leerRing;
              if (i && o < $o.openMs) {
                let e = o / $o.openMs;
                q(d, $o.open, $o.live, e * e * (3 - e * 2));
              } else if (i) {
                q(d, $o.live, $o.live, 0);
              } else {
                q(d, $o.flight, $o.ready, u ? 1 - s / es.leadS : 0);
              }
              if (i) {
                d.dark = 0;
              }
              d.pullM = 0.35;
              d.floorM = No.floorPullM;
              d.angle = t.key * 1.618;
              e.glowIndex = L.push();
            } else if (t.ability === `paranoia` && t.phase === `live`) {
              let e = ye(t.key);
              if (e === null) {
                continue;
              }
              e.seen = true;
              let r = Math.min(n.tubeMaxM, t.traveledM);
              let i = Math.min(1, t.traveledM / 2.5);
              e.head.visible = true;
              e.head.position.set(t.pos.x, t.pos.y, t.pos.z);
              e.headMat.uniforms.uTime.value = h;
              e.headMat.uniforms.uFade.value = i;
              e.headMat.uniforms.uSize.value = n.vortexSizeM * (0.55 + i * 0.45);
              e.headMat.uniforms.uRot.value = 0;
              e.tube.visible = r > 0.05;
              e.tube.position.set(t.pos.x - t.dir.x * r, t.pos.y, t.pos.z - t.dir.z * r);
              e.tube.quaternion.setFromUnitVectors(fs, v.set(t.dir.x, 0, t.dir.z).normalize());
              e.tube.scale.set(n.tubeRadiusM, Math.max(0.001, r), n.tubeRadiusM);
              e.tubeMat.uniforms.uTime.value = h;
              e.tubeMat.uniforms.uLen.value = r;
              e.tubeMat.uniforms.uFade.value = i;
            }
          }
        }
      }
      for (let e = i; e < D.length; e += 1) {
        D[e].inner.visible = false;
        D[e].shell.visible = false;
        D[e].fog.visible = false;
      }
      for (let e of j) {
        if (!e.seen && e.key !== -1) {
          ge(e);
        }
        e.trail.update(r, n.trailMs);
      }
      for (let e = c; e < M.length; e += 1) {
        M[e].mesh.visible = false;
      }
      for (let e of N) {
        if (e.seen) {
          continue;
        }
        if (e.key !== -1) {
          e.key = -1;
          e.endMs = r;
        }
        let t = e.endMs < 0 ? 1 : (r - e.endMs) / n.waveFadeMs;
        if (!(t < 1)) {
          e.endMs = -1;
          e.head.visible = false;
          e.tube.visible = false;
          continue;
        }
        e.headMat.uniforms.uFade.value = 1 - t;
        e.headMat.uniforms.uSize.value = n.vortexSizeM * (m ? 1 : 1 + t * 0.35);
        e.headMat.uniforms.uTime.value = h;
        e.tubeMat.uniforms.uFade.value = 1 - t;
        e.tubeMat.uniforms.uTime.value = h;
      }
      for (let t of F) {
        let i = t.atMs < 0 ? Infinity : r - t.atMs;
        let a = t.mesh.position;
        if (!(i >= 0) || !(i < n.burstMs) || !e || ce(t, a.x, a.y, a.z) !== null) {
          t.mesh.visible = false;
          continue;
        }
        let o = i / n.burstMs;
        let s = 1 - (1 - o) * (1 - o) * (1 - o);
        let c = t.mat.uniforms;
        t.mesh.visible = true;
        c.uSize.value = t.sizeM * (m ? 1 : 0.5 + s * 0.5);
        c.uReach.value = m ? 1 : 0.55 + s * 0.45;
        c.uRot.value = m ? 0 : o * 0.22;
        c.uFade.value = (1 - o) ** 1.4 * 1.5;
      }
      for (let t of R) {
        let n = t.atMs < 0 ? Infinity : r - t.atMs;
        if (!(n >= 0) || !(n < Qo.ms) || !e) {
          continue;
        }
        let i = n / Qo.ms;
        let a = m ? 1 : 0.6 + (1 - (1 - i) * (1 - i)) * 0.4;
        let o = L.reset(t.x, t.y, t.z);
        o.halo = t.halo;
        o.core = t.hot;
        o.ring = t.hot;
        o.haloM = Qo.haloM * a;
        o.haloGain = 1;
        o.coreM = Qo.coreM * (1 - i * 0.6);
        o.coreGain = 1;
        o.rayM = Qo.rayM * a;
        o.rayGain = 1;
        o.pullM = t.pullM;
        ue(o, t);
        o.angle = t.seed * 1.618;
        o.fade = (1 - i) * (1 - i * 0.35);
        L.push();
      }
      for (let t of ne) {
        if (!t.active) {
          continue;
        }
        let n = t.atMs < 0 ? Infinity : r - t.atMs;
        if (!(n >= 0) || !(n < t.durMs) || !e) {
          t.active = false;
          continue;
        }
        ae(t.sys, n / 1000, t.pos[0], t.pos[1], t.pos[2], t.dir[0], t.dir[1], t.dir[2], t.seed, 16, 1, undefined, t.depthTest, ce(t, t.pos[0], t.pos[1], t.pos[2]));
      }
      L.end();
      ke.render(U, t.camera ?? null, m);
    },
    setBlindedHeads(e, t) {
      H = 0;
      if (e) {
        for (let n of V) {
          if (!(n.endMs > t) || !(t >= n.startMs) || (te.dirX = 0, te.dirZ = 0, !e(n.viewerId, te))) {
            continue;
          }
          let r = (t - n.startMs) / Math.max(1, n.endMs - n.startMs);
          let i = Math.max(0, 1 - r / 0.075);
          let o = r < 0.1 ? r / 0.1 * 0.9 : (1 - r) * 0.9 / 0.9;
          let {
            x: s,
            y: c,
            z: l,
            dirX: u,
            dirZ: d
          } = te;
          if (i > 0) {
            let e = L.reset(s + u * is.faceOffsetM, c, l + d * is.faceOffsetM);
            e.halo = e.core = e.ring = a.blindHead;
            e.haloM = is.faceM;
            e.haloGain = 1;
            e.coreM = 0.13;
            e.coreGain = 1;
            e.rayM = is.faceM * 1.4;
            e.rayGain = 0.9;
            e.pullM = 0.1;
            e.fade = i;
            L.push();
          }
          let f = L.reset(s - u * is.behindOffsetM, c, l - d * is.behindOffsetM);
          f.halo = f.core = f.ring = a.blindHead;
          f.haloM = is.behindM;
          f.haloGain = 1;
          f.rayM = is.behindM * 1.2;
          f.rayGain = 0.6;
          f.angle = n.viewerId;
          f.fade = o;
          L.push();
          H += 1;
        }
        if (H > 0) {
          L.end();
        }
      }
    },
    debug() {
      let e = ke.debug();
      return {
        smokes: D.filter(e => e.inner.visible).map(e => ({
          x: e.inner.position.x,
          y: e.inner.position.y,
          z: e.inner.position.z,
          r: e.inner.scale.x
        })),
        projectiles: j.filter(e => e.orb.visible).length,
        eyes: M.filter(e => e.mesh.visible).length,
        paranoia: N.filter(e => e.head.visible && e.key !== -1).length,
        bursts: F.filter(e => e.mesh.visible).length,
        hawks: j.filter(e => e.hawk.visible).length,
        trails: j.filter(e => e.trail.mesh.visible).length,
        fogs: D.filter(e => e.fog.visible).length,
        assets: [...c],
        nearsightM: Te.shownRadius(),
        eyesThroughVeil: Ee,
        exposure: {
          surface: y.value,
          glow: b.value
        },
        cascadePacks: e.cascadePacks,
        cascadeParticles: e.cascadeParticles,
        glows: L.count(),
        blindedHeads: H
      };
    },
    textures: () => {
      let e = [o];
      if (s) {
        for (let t of ps) {
          let n = s.textures[t];
          if (n) {
            e.push(n);
          }
        }
      }
      for (let t of ke.textures()) {
        e.push(t);
      }
      return e;
    },
    dispose() {
      e.remove(i);
      e.remove(Te.group);
      Te.dispose();
      ke.dispose();
      L.dispose();
      l.dispose();
      u.dispose();
      d.dispose();
      f.dispose();
      p.dispose();
      o.dispose();
      A.dispose();
      Y.dispose();
      for (let e of j) {
        Ce(e);
      }
      for (let e of D) {
        e.innerMat.dispose();
        e.shellMat.dispose();
        e.fogMat.dispose();
      }
      for (let e of j) {
        e.orbMat.dispose();
        e.trail.dispose();
      }
      for (let e of M) {
        e.mat.dispose();
      }
      for (let e of N) {
        e.headMat.dispose();
        e.tubeMat.dispose();
      }
      for (let e of F) {
        e.mat.dispose();
      }
      s = null;
    }
  };
}
function hs(e, t = kt, n = `/`) {
  if (t.dir) {
    return `${n.endsWith(`/`) ? n : `${n}/`}valorant-blood-fx/${t.dir}/${e}`;
  } else {
    return null;
  }
}
async function gs(e, t) {
  let n = await createImageBitmap(new Blob([e], {
    type: `image/png`
  }), {
    imageOrientation: `flipY`,
    premultiplyAlpha: `none`,
    colorSpaceConversion: `none`
  });
  if (n.width !== t.width || n.height !== t.height) {
    n.close();
    throw Error(`blood_fx_size`);
  }
  let r = new Ae(n);
  r.flipY = false;
  r.colorSpace = t.srgb ? we : ``;
  r.wrapS = je;
  r.wrapT = je;
  r.generateMipmaps = true;
  r.minFilter = he;
  r.name = `blood-fx-${t.file}`;
  r.needsUpdate = true;
  return r;
}
async function _s(e) {
  let t = e.pack;
  let n = t ? hs(t.file, e) : null;
  if (!t || !n || typeof createImageBitmap != `function`) {
    return null;
  }
  let r = new AbortController().signal;
  let i = await b(n, t, r, {
    label: `blood_fx`,
    maxBytes: t.bytes
  });
  let a = pt(JSON.parse(new TextDecoder().decode(i)));
  if (!a) {
    return null;
  }
  let o = {};
  await Promise.all(Object.entries(e.textures).map(async ([t, n]) => {
    let i = hs(n.file, e);
    if (i) {
      try {
        o[t] = await gs(await b(i, n, r, {
          label: `blood_fx`,
          maxBytes: n.bytes
        }), n);
      } catch {}
    }
  }));
  return {
    pack: a,
    textures: o
  };
}
var vs = new Map();
function ys(e = kt) {
  let t = e.dir ?? ``;
  if (!t) {
    return Promise.resolve(null);
  }
  let n = vs.get(t);
  if (!n) {
    n = _s(e).catch(() => null).then(e => {
      if (!e) {
        vs.delete(t);
      }
      return e;
    });
    vs.set(t, n);
  }
  return n;
}
var bs = `bloodLite`;
function xs(e, t, n) {
  return {
    index: e,
    name: t,
    mat: bs,
    material: bs,
    delay: 0,
    duration: 1,
    loops: 1,
    local: true,
    align: `PSA_Square`,
    spawnRate: 0,
    bursts: [[1, 0]],
    ...n
  };
}
var Ss = e => xs(e, `LiteMist`, {
  life: {
    c: [0.35]
  },
  size: {
    r: [[18, 18, 1], [26, 26, 1]]
  },
  sizeLife: {
    k: [[1, 1, 1], [3.2, 3.2, 1]],
    x: [0, 1]
  },
  alphaOver: {
    k: [[0.85], [0]],
    x: [0, 1]
  },
  rot: {
    r: [[0], [1]]
  }
});
var Cs = e => xs(e, `LiteDroplets`, {
  bursts: [[10, 0]],
  life: {
    r: [[0.3], [0.5]]
  },
  size: {
    r: [[1.5, 1.5, 1], [3, 3, 1]]
  },
  vel: {
    r: [[40, -110, -50], [240, 110, 150]]
  },
  accelC: [0, 0, -980],
  alphaOver: {
    k: [[1], [1], [0]],
    x: [0, 1]
  }
});
function ws(e) {
  return {
    schema: 1,
    key: `bloodLite`,
    systems: {
      hit: {
        rate: 1,
        emitters: [Ss(0), Cs(1)]
      },
      calm: {
        rate: 1,
        emitters: [Ss(0)]
      }
    },
    materials: {
      [bs]: {
        fs: `tinted`,
        tex: [null],
        k: [e.tint[0], e.tint[1], e.tint[2], 1],
        twoSided: true
      }
    },
    meshes: {}
  };
}
var Ts = 12;
function Es(e, t) {
  if (!e) {
    return t;
  }
  let n = -Infinity;
  let r = e => {
    for (let t of e ?? []) {
      for (let e of t) {
        if (e > n) {
          n = e;
        }
      }
    }
  };
  if (e.c) {
    for (let t of e.c) {
      if (t > n) {
        n = t;
      }
    }
  }
  if (e.r) {
    r(e.r);
  }
  r(e.k);
  r(e.kHi);
  if (Number.isFinite(n)) {
    return n;
  } else {
    return t;
  }
}
function Ds(e, t) {
  let n = e.systems[t];
  if (!n) {
    return 0;
  }
  let r = 0;
  for (let e of n.emitters) {
    let t = e.loops > 0 ? e.loops : 1;
    let n = 0;
    if (e.spawnRate > 0) {
      n = e.duration * t;
    } else {
      for (let t of e.bursts) {
        n = Math.max(n, (t[1] ?? 0) * e.duration);
      }
    }
    r = Math.max(r, e.delay + n + Es(e.life, 1));
  }
  return r;
}
function Os(e, t) {
  let n = t.params ?? kt;
  let r = mt(e);
  let i = ws(n);
  let a = null;
  let o = {};
  let s = t.enabled ?? true;
  let c = false;
  let l = 0;
  let u = null;
  let d = 0;
  let f = 0;
  let p = t.reducedMotion === true;
  let m = {};
  let h = (e, t) => {
    for (let r of Object.keys(t.systems)) {
      m[`${e}.${r}`] = Math.min(n.maxLifeS * 1.5, Ds(t, r)) * 1000;
    }
  };
  h(`bloodLite`, i);
  let g = [];
  for (let e = 0; e < 24; e += 1) {
    g.push({
      live: false,
      bornMs: 0,
      lifeMs: 0,
      request: {
        sys: ``,
        t: 0,
        pos: [0, 0, 0],
        dir: [0, 0, -1],
        seed: 0,
        scale: 1,
        order: Ts,
        alpha: 1
      }
    });
  }
  let _ = g.map(e => e.request);
  let v = 0;
  let y = () => a !== null && t.cascade && !p;
  let b = () => s ? y() ? `pack` : `lite` : `off`;
  let x = Object.fromEntries(xt.map(e => [e, `blood.${e}`]));
  let S = () => r.setPacks(a ? {
    blood: a,
    bloodLite: i
  } : {
    bloodLite: i
  }, o);
  S();
  let C = e => {
    if (t.compile) {
      r.render(e.map((e, t) => ({
        sys: e,
        t: 0.05,
        pos: [0, -10000, 0],
        dir: [0, 0, -1],
        seed: t,
        alpha: 1,
        order: Ts
      })), null);
      t.compile();
      r.render([], null);
    }
  };
  C([`bloodLite.hit`]);
  let w = () => {
    for (let e of g) {
      e.live = false;
      e.request.sys = ``;
    }
    v = 0;
  };
  if (t.cascade && n.pack) {
    (t.load ?? ys)(n).then(e => {
      if (!c && !!e) {
        a = e.pack;
        o = e.textures;
        h(`blood`, a);
        S();
        if (t.initTexture) {
          for (let e of Object.values(o)) {
            t.initTexture(e);
          }
        }
        C(Object.keys(a.systems).map(e => `blood.${e}`));
      }
    }, () => undefined);
  }
  return {
    setEnabled(e) {
      if (s !== e) {
        s = e;
        if (!e) {
          w();
        }
      }
    },
    setReducedMotion(e) {
      p = e;
    },
    spawn(e, t, n, r, i, o, d, h, _, v) {
      if (!s || c) {
        return;
      }
      let b = Math.hypot(i, o, d);
      if (!(b > 0.000001) || !Number.isFinite(t + n + r)) {
        return;
      }
      let S = g[f];
      f = (f + 1) % 24;
      let C = S.request;
      C.sys = y() && a?.systems[e] ? x[e] : p ? `bloodLite.calm` : `bloodLite.hit`;
      C.pos[0] = t;
      C.pos[1] = n;
      C.pos[2] = r;
      C.dir[0] = i / b;
      C.dir[1] = o / b;
      C.dir[2] = d / b;
      C.seed = v;
      C.scale = h > 0 && Number.isFinite(h) ? h : 1;
      C.t = 0;
      S.bornMs = _;
      S.lifeMs = m[C.sys] ?? 1000;
      S.live = true;
      l += 1;
      u = e;
    },
    sync(e) {
      if (!c) {
        v = 0;
        for (let t of g) {
          if (!t.live) {
            continue;
          }
          let n = e - t.bornMs;
          if (!s || n > t.lifeMs || n < -1000) {
            t.live = false;
            t.request.sys = ``;
            continue;
          }
          t.request.t = Math.max(0, n) / 1000;
          v += 1;
        }
        d = r.render(_, typeof t.camera == `function` ? t.camera() : t.camera);
      }
    },
    clear: w,
    debug() {
      return {
        mode: b(),
        enabled: s,
        packLoaded: a !== null,
        live: v,
        particles: d,
        spawned: l,
        lastSlot: u
      };
    },
    textures() {
      return [...new Set([...r.textures(), ...Object.values(o)])];
    },
    dispose() {
      c = true;
      w();
      r.dispose();
    }
  };
}
var ks = `#FF6A2A`;
var As = Object.freeze({
  capacity: 10,
  speedMps: 110,
  maxFlightMs: 450,
  stuckMs: 1400,
  fadeMs: 250,
  coolMs: 400,
  trailM: 2.6,
  trailWidthM: 0.055,
  flightGlowScale: 1.6,
  cooledGlowScale: 0.25
});
function js() {
  let e = new fe();
  let t = new Float32Array([0, 0, -0.23, 0.04, 0, -0.05, 0, 0.008, -0.05, -0.04, 0, -0.05, 0, -0.008, -0.05, 0, 0, 0.15]);
  e.setAttribute(`position`, new q(t, 3));
  e.setIndex([0, 2, 1, 0, 3, 2, 0, 1, 4, 0, 4, 3, 5, 1, 2, 5, 2, 3, 5, 4, 1, 5, 3, 4]);
  e.computeVertexNormals();
  return e;
}
function Ms(e, t = ks) {
  let n = As;
  let r = new K();
  r.name = `jett-blade-storm`;
  e.add(r);
  let i = js();
  let a = new ee({
    color: t,
    fog: false
  });
  let o = new fe();
  let s = n.trailWidthM / 2;
  o.setAttribute(`position`, new q(new Float32Array([-s, 0, 0, s, 0, 0, s, 0, 1, -s, 0, 1, 0, -s, 0, 0, s, 0, 0, s, 1, 0, -s, 1]), 3));
  o.setAttribute(`uv`, new q(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1]), 2));
  o.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  let c = new W({
    uniforms: {
      uColor: {
        value: new Q(t)
      },
      uHotColor: {
        value: new Q(`#FFB861`)
      },
      uOpacity: {
        value: 1
      }
    },
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: [`uniform vec3 uColor; uniform vec3 uHotColor; uniform float uOpacity; varying vec2 vUv;`, `void main() {`, `  float edge = 1.0 - abs(vUv.x - 0.5) * 2.0;`, `  float along = 1.0 - vUv.y;`, `  float a = along * edge;`, `  float heat = clamp(along * along * edge, 0.0, 1.0);`, `  vec3 tail = uColor * mix(0.45, 1.0, along);`, `  vec3 col = mix(tail, uHotColor, heat * 0.72);`, `  gl_FragColor = vec4(col * a * 1.45 * uOpacity, 1.0);`, `}`].join(`
`),
    transparent: true,
    depthWrite: false,
    blending: 2,
    side: 2,
    fog: false
  });
  let l = [];
  let u = null;
  let d = 0;
  let f = false;
  let p = e => {
    for (let t of e.ownedMaterials) {
      t.dispose();
    }
    e.ownedMaterials.length = 0;
    e.glowMaterials.length = 0;
  };
  let m = e => {
    p(e);
    e.holder.clear();
    if (u) {
      let t = u.clone(true);
      t.traverse(t => {
        let n = t;
        if (!n.isMesh) {
          return;
        }
        let r = (Array.isArray(n.material) ? n.material : [n.material]).map(t => {
          let n = t.clone();
          e.ownedMaterials.push(n);
          let r = n;
          if (r.emissive && r.emissiveIntensity > 0 && (r.emissiveMap || r.emissive.r + r.emissive.g + r.emissive.b > 0)) {
            e.glowMaterials.push({
              material: r,
              baseEmissive: r.emissiveIntensity
            });
          }
          return n;
        });
        n.material = Array.isArray(n.material) ? r : r[0];
      });
      e.holder.add(t);
    } else {
      e.holder.add(new k(i, a));
    }
  };
  let h = (e, t) => {
    for (let n of e.glowMaterials) {
      n.material.emissiveIntensity = n.baseEmissive * t;
    }
  };
  for (let e = 0; e < n.capacity; e += 1) {
    let e = new K();
    let t = new K();
    let n = new k(o, c.clone());
    n.frustumCulled = false;
    e.add(t, n);
    e.visible = false;
    r.add(e);
    let i = {
      group: e,
      holder: t,
      trail: n,
      glowMaterials: [],
      ownedMaterials: [],
      startMs: 0,
      flightMs: 0,
      sticks: false,
      live: false,
      from: new O(),
      to: new O()
    };
    m(i);
    l.push(i);
  }
  let g = new O();
  return {
    throwKnife(e, t, r, i) {
      if (f) {
        return;
      }
      let a = l[d];
      d = (d + 1) % l.length;
      a.from.set(e.x, e.y, e.z);
      a.to.set(t.x, t.y, t.z);
      let o = a.from.distanceTo(a.to);
      a.flightMs = Math.min(n.maxFlightMs, o / n.speedMps * 1000);
      a.startMs = i;
      a.sticks = r;
      a.live = true;
      a.group.position.copy(a.from);
      g.copy(a.to);
      a.group.lookAt(g);
      a.group.visible = true;
      h(a, n.flightGlowScale);
    },
    sync(e) {
      if (!f) {
        for (let t of l) {
          if (!t.live) {
            continue;
          }
          let r = e - t.startMs;
          if (r < 0) {
            t.live = false;
            t.group.visible = false;
            continue;
          }
          let i = t.trail.material;
          if (r < t.flightMs) {
            let e = t.flightMs > 0 ? r / t.flightMs : 1;
            t.group.position.lerpVectors(t.from, t.to, e);
            let a = t.from.distanceTo(t.group.position);
            t.trail.scale.z = Math.min(n.trailM, a);
            t.trail.visible = a > 0.05;
            i.uniforms.uOpacity.value = 1;
            h(t, n.flightGlowScale);
            continue;
          }
          let a = r - t.flightMs;
          t.group.position.copy(t.to);
          if (a >= (t.sticks ? n.stuckMs : n.fadeMs)) {
            t.live = false;
            t.group.visible = false;
            continue;
          }
          t.holder.visible = t.sticks;
          if (t.sticks) {
            let e = Math.min(1, a / n.coolMs);
            h(t, n.flightGlowScale + (n.cooledGlowScale - n.flightGlowScale) * e);
          }
          let o = Math.max(0, 1 - a / n.fadeMs);
          t.trail.visible = o > 0;
          i.uniforms.uOpacity.value = o;
        }
        for (let t of l) {
          if (t.live && e - t.startMs < t.flightMs) {
            t.holder.visible = true;
          }
        }
      }
    },
    setKnifeModel(e) {
      if (!f) {
        u = e;
        for (let e of l) {
          m(e);
        }
      }
    },
    setColor(e) {
      a.color.set(e);
      for (let t of l) {
        t.trail.material.uniforms.uColor.value.set(e);
      }
    },
    clear() {
      for (let e of l) {
        e.live = false;
        e.group.visible = false;
      }
    },
    debug() {
      let e = 0;
      let t = 0;
      for (let n of l) {
        if (n.live) {
          if (n.group.position.distanceToSquared(n.to) > 0.000001) {
            e += 1;
          } else {
            t += 1;
          }
        }
      }
      return {
        flying: e,
        stuck: t,
        model: u ? `game` : `procedural`
      };
    },
    dispose() {
      if (!f) {
        f = true;
        e.remove(r);
        for (let e of l) {
          p(e);
          e.trail.material.dispose();
        }
        i.dispose();
        a.dispose();
        o.dispose();
        c.dispose();
      }
    }
  };
}
var Ns = {
  lifeMs: 60,
  sizeM: 0.32,
  capacity: 6
};
var Ps = {
  radiusM: 0.17,
  heightM: 0.3,
  bandY: 0.22,
  bandHeightM: 0.05,
  idleGlow: 0.25
};
function Fs(e = Ns.capacity) {
  let t = [];
  for (let n = 0; n < e; n += 1) {
    t.push({
      x: 0,
      y: 0,
      z: 0,
      bornMs: -Infinity
    });
  }
  return {
    items: t,
    next: 0,
    count: 0
  };
}
function Is(e, t, n, r, i) {
  let a = e.items[e.next];
  a.x = t;
  a.y = n;
  a.z = r;
  a.bornMs = i;
  e.next = (e.next + 1) % e.items.length;
  e.count = Math.min(e.count + 1, e.items.length);
}
function Ls() {
  let e = document.createElement(`canvas`);
  e.width = 64;
  e.height = 64;
  let t = e.getContext(`2d`);
  if (t) {
    let e = t.createRadialGradient(32, 32, 0, 32, 32, 32);
    e.addColorStop(0, `rgba(255, 255, 255, 1)`);
    e.addColorStop(0.35, `rgba(255, 255, 255, 0.55)`);
    e.addColorStop(1, `rgba(255, 255, 255, 0)`);
    t.fillStyle = e;
    t.fillRect(0, 0, 64, 64);
  }
  let n = new J(e);
  n.colorSpace = we;
  n.name = `clutch-muzzle-glow`;
  return n;
}
function Rs(e, t, n = null, r = null, i = {}) {
  let a = ut(e);
  let o = n ? Wi(e, t, n) : null;
  let s = rt(e);
  let c = nt(1);
  let l = ba(e, undefined, {
    initTexture: r?.initTexture
  });
  let u = da(1);
  let d = new K();
  d.name = `clutch-spike`;
  d.visible = false;
  let f = Ps;
  let p = new D(f.radiusM * 0.85, f.radiusM, f.heightM, 10);
  p.translate(0, f.heightM / 2, 0);
  let m = new Y({
    color: 16777215
  });
  let h = new k(p, m);
  h.name = `clutch-spike-body`;
  let g = new D(f.radiusM * 0.9, f.radiusM * 0.92, f.bandHeightM, 10);
  g.translate(0, f.bandY, 0);
  let _ = new ee({
    color: 16777215
  });
  let v = new k(g, _);
  v.name = `clutch-spike-band`;
  d.add(h, v);
  e.add(d);
  let y = new Q();
  let b = new Q();
  let x = Zi(e, d, r);
  let S = null;
  let C = io(e, {
    software: i.software,
    initTexture: r?.initTexture
  });
  let w = dt(e, t);
  let T = new AbortController();
  let E = null;
  let A = e => {
    for (let t of Object.values(e.textures)) {
      t?.dispose();
    }
    for (let t of Object.values(e.packTextures)) {
      t.dispose();
    }
    for (let t of Object.values(e.models)) {
      t?.traverse(e => {
        if (e instanceof k) {
          e.geometry.dispose();
          for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
            t.dispose();
          }
        }
      });
    }
  };
  let M = !i.software && !i.lowGraphics;
  let N = ms(e, {
    camera: t,
    cascadeEnabled: M,
    requestAssets: () => {
      ft(`/`, T.signal, {
        skipCascade: !M
      }).then(e => {
        if (U) {
          A(e);
          return;
        }
        E = e;
        N.setAssets(e);
        if (r) {
          for (let e of N.textures()) {
            r.initTexture(e);
          }
          r.compile();
        }
      }, () => undefined);
    }
  });
  let I = Os(e, {
    camera: t,
    cascade: M,
    initTexture: r?.initTexture,
    compile: r ? () => r.compile() : undefined
  });
  let L = Ls();
  let R = new P(1, 1);
  R.deleteAttribute(`normal`);
  let z = new ee({
    map: L,
    color: 16777215,
    transparent: true,
    depthWrite: false,
    blending: 2,
    fog: false
  });
  let B = new Ce(R, z, Ns.capacity);
  B.name = `clutch-muzzle-flashes`;
  B.frustumCulled = false;
  B.instanceMatrix.setUsage(F);
  B.instanceColor = new de(new Float32Array(Ns.capacity * 3), 3);
  B.instanceColor.setUsage(F);
  B.count = 0;
  B.visible = false;
  e.add(B);
  let V = new Q(16777215);
  let te = new j();
  let H = new O();
  let ne = new O();
  let re = new Q();
  let U = false;
  let W = null;
  let G = null;
  return {
    agents: o,
    stars: w,
    abilities: N,
    blood: I,
    jett() {
      W ??= Ms(e, ks);
      return W;
    },
    kitScene() {
      if (G === null) {
        let n = new K();
        n.name = `agent-kit`;
        e.add(n);
        G = {
          group: n,
          camera: t,
          cascadeEnabled: M,
          initTexture: e => r?.initTexture(e),
          compile: () => r?.compile()
        };
      }
      return G;
    },
    setColors(e) {
      if (e.star) {
        w.setColor(e.star);
      }
      a.setColors(e.kinds, e.gun);
      m.color.set(e.spikeBody);
      y.set(e.spikeLight);
      b.copy(y).multiplyScalar(f.idleGlow);
      _.color.copy(b);
      V.set(e.muzzle);
    },
    syncBodies(e, t, n, r) {
      a.sync(e, t, n, r);
    },
    setSpike(e, t, n, r, i, a) {
      d.visible = e;
      let o = x.hasModel() && a !== undefined;
      h.visible = v.visible = !o;
      if (o) {
        S = a;
        d.position.set(t, n, r);
        let i = a.rotation;
        if (i) {
          d.quaternion.set(i[0], i[1], i[2], i[3]);
        } else {
          d.quaternion.identity();
        }
        x.sync(e, a);
        return;
      }
      if (!e) {
        return;
      }
      d.position.set(t, n, r);
      d.quaternion.identity();
      let s = i > 1 ? 1 : i < 0 ? 0 : i;
      _.color.copy(b).lerp(y, s);
    },
    setSpikeModel(e, t = null) {
      if (!U) {
        o?.setDefuser?.(t);
        x.setAsset(e);
        if (!x.hasModel() || !S) {
          h.visible = v.visible = true;
        }
      }
    },
    setSpikeExplosion(e, t, n, r) {
      if (!U) {
        x.syncExplosion(e, t, n, r);
      }
    },
    syncTracers(e, t) {
      C.sync(e, t);
    },
    setTracerAtlas(e) {
      return C.setAtlas(e);
    },
    tracerAtlas: () => C.atlasSource(),
    syncFlashes(e, n) {
      let r = 0;
      for (let i = 0; i < e.count; i += 1) {
        let a = e.items[i];
        let o = n - a.bornMs;
        if (o < 0 || o >= Ns.lifeMs) {
          continue;
        }
        let s = 1 - o / Ns.lifeMs;
        H.set(a.x, a.y, a.z);
        let c = Ns.sizeM * (0.6 + s * 0.4);
        ne.set(c, c, c);
        te.compose(H, t.quaternion, ne);
        B.setMatrixAt(r, te);
        re.copy(V).multiplyScalar(s);
        B.setColorAt(r, re);
        r += 1;
      }
      B.count = r;
      B.visible = r > 0;
      if (r > 0) {
        B.instanceMatrix.needsUpdate = true;
        if (B.instanceColor) {
          B.instanceColor.needsUpdate = true;
        }
      }
    },
    syncImpactMarks(e, t) {
      s.sync(U ? c : e, t);
    },
    syncWallbangHoles(e, t) {
      l.sync(U ? u : e, t);
    },
    setWallbangAtlas(e) {
      return l.setAtlas(e);
    },
    wallbangHoles: () => ({
      atlas: l.atlasSource(),
      live: l.counts().live
    }),
    textures: () => [s.texture, l.texture(), L, C.texture(), ...w.textures(), ...N.textures(), ...(o?.textures() ?? [])],
    dispose() {
      if (!U) {
        U = true;
        o?.dispose();
        x.dispose();
        a.dispose();
        s.dispose();
        l.dispose();
        e.remove(d, B);
        p.dispose();
        m.dispose();
        g.dispose();
        _.dispose();
        C.dispose();
        w.dispose();
        T.abort();
        N.dispose();
        I.dispose();
        W?.dispose();
        if (G !== null) {
          e.remove(G.group);
        }
        if (E) {
          A(E);
        }
        R.dispose();
        z.dispose();
        B.dispose();
        L.dispose();
      }
    }
  };
}
var zs = Math.PI / 180;
var Bs = {
  radius: 250,
  widthSegments: 48,
  heightSegments: 32,
  texture: {
    width: 1024,
    height: 512,
    lowEndWidth: 512,
    lowEndHeight: 256
  },
  hazeTopDeg: 55,
  groundFadeDeg: 8,
  glowPower: 6,
  glowGain: 0.32,
  clouds: {
    threshold: 0.5,
    softness: 0.22,
    opacity: 0.9,
    scale: 0.55,
    horizonFadeDeg: 7,
    seed: 23713
  },
  sunSizeDeg: 9,
  sunDistance: 240
};
function Vs(e, t = new O()) {
  let n = e.azimuthDeg * zs;
  let r = e.elevationDeg * zs;
  return t.set(Math.sin(n) * Math.cos(r), Math.sin(r), -Math.cos(n) * Math.cos(r));
}
var Hs = (e, t, n) => {
  let r = Math.max(0, Math.min(1, (n - e) / (t - e)));
  return r * r * (3 - r * 2);
};
function Us(e, t, n) {
  let r = Math.imul(e | 0, 668265261) ^ Math.imul(t | 0, 374761393) ^ Math.imul(n, 2654435761);
  r = Math.imul(r ^ r >>> 15, 2246822507);
  r = Math.imul(r ^ r >>> 13, 3266489909);
  r ^= r >>> 16;
  return (r >>> 0) / 4294967296;
}
function Ws(e, t, n) {
  let r = Math.floor(e);
  let i = Math.floor(t);
  let a = e - r;
  let o = t - i;
  let s = a * a * (3 - a * 2);
  let c = o * o * (3 - o * 2);
  let l = Us(r, i, n);
  let u = Us(r + 1, i, n);
  let d = Us(r, i + 1, n);
  let f = Us(r + 1, i + 1, n);
  return l + (u - l) * s + (d - l) * c + (l - u - d + f) * s * c;
}
function Gs(e, t, n) {
  let r = 0;
  let i = 0.5;
  let a = e;
  let o = t;
  for (let e = 0; e < 5; e += 1) {
    r += Ws(a, o, n + e * 31) * i;
    a = a * 2.03 + 17.1;
    o = o * 2.03 + 9.7;
    i *= 0.5;
  }
  return r / 0.96875;
}
function Ks(e, t, n, r) {
  let i = new Q(n.sky.zenith);
  let a = new Q(n.sky.horizon);
  let o = new Q(n.sky.ground);
  let s = new Q(n.sky.sun);
  let c = new Q(n.sky.sun).lerp(new Q(1, 1, 1), 0.55);
  let l = new Q(n.sky.horizon).lerp(i, 0.25);
  let u = new Q();
  let d = new Q();
  let f = new Q();
  let {
    threshold: p,
    softness: m,
    opacity: h,
    scale: g,
    horizonFadeDeg: _,
    seed: v
  } = Bs.clouds;
  let y = new Uint8ClampedArray(e * t * 4);
  for (let n = 0; n < t; n += 1) {
    let b = Math.PI * (n + 0.5) / t;
    let x = Math.cos(b);
    let S = Math.sin(b);
    let C = 90 - b / zs;
    for (let t = 0; t < e; t += 1) {
      let b = Math.PI * 2 * (t + 0.5) / e;
      let w = -Math.cos(b) * S;
      let T = Math.sin(b) * S;
      if (C >= 0) {
        let e = Hs(0, Bs.hazeTopDeg, C) ** 0.8;
        u.copy(a).lerp(i, e);
      } else {
        u.copy(a).lerp(o, Hs(0, Bs.groundFadeDeg, -C));
      }
      let E = Math.max(0, w * r.x + x * r.y + T * r.z);
      u.lerp(s, Math.min(1, Bs.glowGain * E ** Bs.glowPower));
      if (C > 0.5) {
        let e = w / x * g;
        let t = T / x * g * 2.2;
        let n = Gs(e, t, v);
        let r = Hs(p, p + m, n) * Hs(0.5, _, C);
        if (r > 0) {
          let n = Hs(p, p + m * 2.2, Gs(e + 0.35, t + 0.2, v));
          d.copy(l).lerp(c, 0.45 + n * 0.55);
          d.lerp(s, Math.min(0.5, E ** 4 * 0.6));
          u.lerp(d, r * h);
        }
      }
      let D = (n * e + t) * 4;
      f.copy(u).convertLinearToSRGB();
      y[D] = f.r * 255;
      y[D + 1] = f.g * 255;
      y[D + 2] = f.b * 255;
      y[D + 3] = 255;
    }
  }
  return y;
}
function qs() {
  let e = document.createElement(`canvas`);
  e.width = 128;
  e.height = 128;
  let t = e.getContext(`2d`);
  if (t) {
    let e = t.createRadialGradient(64, 64, 0, 64, 64, 64);
    e.addColorStop(0, `rgba(255, 255, 255, 1)`);
    e.addColorStop(0.12, `rgba(255, 255, 255, 1)`);
    e.addColorStop(0.2, `rgba(255, 255, 255, 0.55)`);
    e.addColorStop(0.45, `rgba(255, 255, 255, 0.12)`);
    e.addColorStop(1, `rgba(255, 255, 255, 0)`);
    t.fillStyle = e;
    t.fillRect(0, 0, 128, 128);
  }
  let n = new J(e);
  n.colorSpace = we;
  return n;
}
function Js(e, t, n) {
  let r = new K();
  r.name = `clutch-sky`;
  let i = n.lowEnd ? Bs.texture.lowEndWidth : Bs.texture.width;
  let a = n.lowEnd ? Bs.texture.lowEndHeight : Bs.texture.height;
  let o = document.createElement(`canvas`);
  o.width = i;
  o.height = a;
  let s = o.getContext(`2d`);
  let c = new J(o);
  c.name = `clutch-sky`;
  c.colorSpace = we;
  c.wrapS = E;
  let l = new ce(Bs.radius, Bs.widthSegments, Bs.heightSegments);
  let u = new ee({
    map: c,
    side: 1,
    depthWrite: false,
    fog: false,
    toneMapped: false
  });
  u.name = `clutch-sky`;
  let d = new k(l, u);
  d.name = `clutch-sky-dome`;
  d.renderOrder = -1;
  d.frustumCulled = false;
  r.add(d);
  let f = new Q(t.sky.sun);
  let p = new O(0, 1, 0);
  let m = () => {
    if (!s) {
      return;
    }
    let e = s.createImageData(i, a);
    e.data.set(Ks(i, a, t, p));
    s.putImageData(e, 0, 0);
    c.needsUpdate = true;
  };
  let h = null;
  let g = null;
  if (!n.lowEnd) {
    g = qs();
    let e = new ue({
      map: g,
      color: f,
      transparent: true,
      blending: 2,
      depthWrite: false,
      fog: false,
      toneMapped: false
    });
    e.name = `clutch-sun`;
    h = new Oe(e);
    h.name = `clutch-sun`;
    let t = Bs.sunDistance * 2 * Math.tan(Bs.sunSizeDeg / 2 * zs);
    h.scale.set(t, t, 1);
    h.frustumCulled = false;
    r.add(h);
  }
  let _ = null;
  let v = e => {
    Vs(e, p);
    h?.position.copy(p).multiplyScalar(Bs.sunDistance);
    let t = `${e.azimuthDeg}/${e.elevationDeg}`;
    if (t !== _) {
      _ = t;
      m();
    }
  };
  v(n.sun ?? {
    azimuthDeg: 180,
    elevationDeg: 50
  });
  e.add(r);
  return {
    root: r,
    dome: d,
    skyTexture: c,
    sun: h,
    sunTexture: g,
    setSun: v,
    dispose() {
      l.dispose();
      u.dispose();
      c.dispose();
      if (h) {
        h.material.dispose();
      }
      g?.dispose();
      r.removeFromParent();
    }
  };
}
var Ys = Math.PI / 180;
var Xs = 0.5;
var Zs = {
  nearM: 0.05,
  farM: 300
};
var Qs = {
  hemisphere: 1.55,
  sun: 3.3,
  exposure: 1.05,
  skyMix: 0.2
};
var $s = {
  mapSize: 2048,
  radius: 3,
  bias: -0.0004,
  normalBias: 0.03,
  marginM: 2
};
var ec = 0.0055;
function tc(e, t) {
  let n = Math.max(0.1, t);
  return Math.atan(Math.tan(e / 2 * Ys) / n) * 2 / Ys;
}
function nc(e, t, n) {
  let r = new O((t.minX + t.maxX) / 2, (t.minY + t.maxY) / 2, (t.minZ + t.maxZ) / 2);
  let i = Math.hypot(t.maxX - t.minX, t.maxY - t.minY, t.maxZ - t.minZ);
  e.position.copy(n).multiplyScalar(i).add(r);
  e.target.position.copy(r);
  e.updateMatrixWorld();
  e.target.updateMatrixWorld();
  let a = e.shadow.camera;
  a.position.copy(e.position);
  a.lookAt(r);
  a.updateMatrixWorld();
  let o = a.matrixWorldInverse;
  let s = new O();
  let c = Infinity;
  let l = -Infinity;
  let u = Infinity;
  let d = -Infinity;
  let f = Infinity;
  let p = -Infinity;
  for (let e of [t.minX, t.maxX]) {
    for (let n of [t.minY, t.maxY]) {
      for (let r of [t.minZ, t.maxZ]) {
        s.set(e, n, r).applyMatrix4(o);
        c = Math.min(c, s.x);
        l = Math.max(l, s.x);
        u = Math.min(u, s.y);
        d = Math.max(d, s.y);
        f = Math.min(f, s.z);
        p = Math.max(p, s.z);
      }
    }
  }
  let m = $s.marginM;
  a.left = c - m;
  a.right = l + m;
  a.bottom = u - m;
  a.top = d + m;
  a.near = Math.max(0.1, -p - m);
  a.far = -f + m;
  a.updateProjectionMatrix();
}
function rc(e) {
  try {
    let t = e.getContext?.();
    if (t) {
      return h(m(t)) === `software`;
    } else {
      return false;
    }
  } catch {
    return false;
  }
}
function ic(e, t, n) {
  let r = new Pe({
    antialias: !n.lowEnd,
    powerPreference: `high-performance`,
    ...gt(!n.lowEnd)
  });
  o(r);
  let i = rc(r);
  let a = n.lowEnd || i;
  let s = n.arenaTheme === `skirmish` ? n.workshopColors ?? Ue(``) : null;
  r.outputColorSpace = we;
  if (s) {
    r.toneMapping = 0;
    r.setClearColor(s.backdrop);
  } else {
    r.toneMapping = 4;
    r.toneMappingExposure = Qs.exposure;
    r.setClearColor(t.sky.horizon);
  }
  let c = !a && !s;
  r.shadowMap.enabled = c;
  r.shadowMap.type = 1;
  r.shadowMap.autoUpdate = false;
  r.shadowMap.needsUpdate = false;
  let l = r.domElement;
  l.dataset.layer = `scene`;
  l.setAttribute(`aria-label`, `Valofy Rush map`);
  l.style.display = `block`;
  l.style.width = `100%`;
  l.style.height = `100%`;
  e.appendChild(l);
  let u = new ie();
  if (!s) {
    u.fog = new N(new Q(t.fog), ec);
  }
  let d = 16 / 9;
  let f = 103;
  let p = new ne(tc(f, d), d, Zs.nearM, Zs.farM);
  p.rotation.order = `YXZ`;
  u.add(p);
  let m = null;
  let h = null;
  let _ = null;
  let v = null;
  if (s) {
    v = Mr(u, s, {
      lowEnd: a
    });
  } else {
    let e = new Q(t.sky.horizon).lerp(new Q(t.sky.zenith), Qs.skyMix);
    let n = new ae(e, new Q(t.sky.ground), Qs.hemisphere);
    n.name = `clutch-hemisphere`;
    m = new M(new Q(t.sky.sun), Qs.sun);
    m.name = `clutch-sun-light`;
    m.castShadow = c;
    m.shadow.mapSize.set($s.mapSize, $s.mapSize);
    m.shadow.radius = $s.radius;
    m.shadow.bias = $s.bias;
    m.shadow.normalBias = $s.normalBias;
    m.shadow.autoUpdate = false;
    u.add(n, m, m.target);
    h = Js(u, t, {
      lowEnd: a
    });
    _ = Hn(t, {
      lowEnd: a,
      maxAnisotropy: r.capabilities?.getMaxAnisotropy?.() ?? 1
    });
  }
  let y = v ? v.sky.root : h.root;
  let b = new O();
  let x = n.round ? Rs(u, p, n.agents ? {
    software: i,
    lowEnd: a,
    initTexture: e => r.initTexture(e)
  } : null, {
    compile: () => r.compile(u, p),
    initTexture: e => r.initTexture(e)
  }, {
    software: i,
    lowGraphics: a
  }) : null;
  let S = null;
  let C = null;
  let w = null;
  let T = false;
  let E = 0;
  let D = () => {
    if (!!c && !!m) {
      m.shadow.needsUpdate = true;
      r.shadowMap.needsUpdate = true;
    }
  };
  let k = () => {
    D();
  };
  l.addEventListener(`webglcontextrestored`, k);
  let A = n.round || n.viewmodel ? nu(r, {
    environment: !i,
    ...(v ? {
      tone: {
        toneMapping: 4,
        exposure: Qs.exposure
      }
    } : {})
  }) : null;
  return {
    viewmodel: A,
    canvas: l,
    round: x,
    loadMap(e) {
      if (T || e === w || e.kind !== `clutch`) {
        return;
      }
      let t = e;
      if (v && s) {
        C?.dispose();
        C = jr(u, s, t.renderParts, {
          lowEnd: a,
          materials: v.materials
        });
        w = t;
        return;
      }
      S?.dispose();
      S = xr(u, t, _.materials, {
        shadows: c,
        lowEnd: a,
        flat: i,
        aoBounds: t.def.bounds
      });
      w = t;
      Vs(t.def.sun, b);
      h?.setSun(t.def.sun);
      if (m) {
        nc(m, t.def.bounds, b);
      }
      D();
    },
    setSkirmishLook(e) {
      if (!T && !!v) {
        v.setTheme({
          from: e.theme,
          to: e.theme,
          mix: 1
        });
        v.setIntensity(e.intensity);
      }
    },
    setCamera(e, t, n, r, i, a) {
      p.position.set(e, t, n);
      p.rotation.set(i * Ys, -r * Ys, 0);
      y.position.set(e, t, n);
      let o = a !== undefined && Number.isFinite(a) && a > 1 && a < 179 ? a : 103;
      if (o !== f) {
        f = o;
        p.fov = tc(f, d);
        p.updateProjectionMatrix();
      }
    },
    resize(e, t, n, o) {
      if (T) {
        return;
      }
      let s = g(i ? Xs : Math.min(a ? 1 : 2, Math.max(1, n || 1)), t, o);
      r.setPixelRatio(s);
      r.setSize(e, t, false);
      l.style.width = `${e}px`;
      l.style.height = `${t}px`;
      d = e / Math.max(1, t);
      p.aspect = d;
      p.fov = tc(f, d);
      p.updateProjectionMatrix();
      A?.resize(e, t);
    },
    warmup() {
      if (!T && (r.compile(u, p), _?.forEachTexture(e => r.initTexture(e)), h && (r.initTexture(h.skyTexture), h.sunTexture && r.initTexture(h.sunTexture)), x)) {
        for (let e of x.textures()) {
          r.initTexture(e);
        }
      }
    },
    render() {
      if (T) {
        return;
      }
      if (A?.active()) {
        r.info.autoReset = false;
        r.info.reset();
      }
      r.render(u, p);
      let e = r.info.render.calls;
      A?.render();
      E = r.info.render.calls - e;
      r.info.autoReset = true;
    },
    debugStats() {
      let {
        calls: e,
        triangles: t
      } = r.info.render;
      let n = r.info.programs ?? [];
      let i = -1;
      for (let e of n) {
        i = Math.max(i, e.id);
      }
      return {
        drawCalls: e,
        weaponDrawCalls: E,
        triangles: t,
        programs: n.length,
        lastProgramId: i,
        textures: r.info.memory.textures,
        fovHDeg: f
      };
    },
    dispose() {
      if (!T) {
        T = true;
        A?.dispose();
        l.removeEventListener(`webglcontextrestored`, k);
        S?.dispose();
        S = null;
        C?.dispose();
        C = null;
        w = null;
        x?.dispose();
        _?.dispose();
        h?.dispose();
        v?.dispose();
        m?.shadow.dispose();
        r.dispose();
        l.remove();
      }
    }
  };
}
var ac = {
  reload: {
    blendIn: 0.05,
    blendOut: 0.1
  },
  equip: {
    blendIn: 0,
    blendOut: 0.1
  },
  fire: {
    blendIn: 0,
    blendOut: 0.25
  }
};
var oc = () => ({
  slots: [],
  idleWeight: 1,
  lastElapsedS: -1,
  lastShotAgeS: -1
});
function sc(e) {
  e.slots.length = 0;
  e.idleWeight = 1;
  e.lastElapsedS = -1;
  e.lastShotAgeS = -1;
}
var cc = 0.02;
function lc(e, t) {
  for (let n of e.slots) {
    if (n.name === t) {
      return n;
    }
  }
}
function uc(e, t, n) {
  let r = lc(e, t);
  if (r) {
    e.slots.splice(e.slots.indexOf(r), 1);
  }
  let i = {
    name: t,
    time: n,
    age: n,
    fadeAge: -1,
    driven: true,
    remaining: Infinity,
    weight: 0
  };
  e.slots.push(i);
  return i;
}
var dc = e => {
  if (e.fadeAge < 0) {
    e.fadeAge = 0;
  }
};
function fc(e, t, n, r, i, a) {
  let o = lc(e, t);
  if (n >= 0) {
    if (!o || o.fadeAge >= 0 || !o.driven) {
      o = uc(e, t, n);
    }
    o.time = Math.min(a, n);
    o.age = n;
    o.remaining = r;
    return;
  }
  if (!!o && !(o.fadeAge >= 0)) {
    if (o.driven && (o.driven = false, o.remaining > i + cc)) {
      dc(o);
      return;
    }
    o.time = Math.min(a, o.time + i);
    if (o.time >= a) {
      dc(o);
    }
  }
}
function pc(e, t, n, r) {
  if (e.lastElapsedS >= 0 && t.elapsedS < e.lastElapsedS) {
    sc(e);
  }
  let i = e.lastElapsedS < 0 ? 0 : Math.min(0.25, t.elapsedS - e.lastElapsedS);
  e.lastElapsedS = t.elapsedS;
  for (let t of e.slots) {
    t.age += i;
    if (t.fadeAge >= 0) {
      t.fadeAge += i;
    }
  }
  let a = t.shotAgeS >= 0 && (e.lastShotAgeS < 0 || t.shotAgeS < e.lastShotAgeS);
  e.lastShotAgeS = t.shotAgeS;
  if (a) {
    for (let t of e.slots) {
      if (t.name !== `fire` && !t.driven) {
        dc(t);
      }
    }
  }
  fc(e, `equip`, t.equipElapsedS, t.equipRemainingS, i, n.equip);
  fc(e, `reload`, t.reloadElapsedS, t.reloadRemainingS, i, n.reload);
  if (a && t.fireEnabled) {
    let n = uc(e, `fire`, t.shotAgeS);
    n.driven = false;
  }
  let o = lc(e, `fire`);
  if (o) {
    if (!t.fireEnabled || t.shotAgeS < 0) {
      dc(o);
    } else {
      o.time = Math.min(n.fire, t.shotAgeS);
      o.age = t.shotAgeS;
      if (t.shotAgeS >= n.fire) {
        dc(o);
      }
    }
  }
  for (let t = e.slots.length - 1; t >= 0; t--) {
    let n = e.slots[t];
    let i = r[n.name].blendOut;
    if (n.fadeAge >= 0 && n.fadeAge >= i) {
      e.slots.splice(t, 1);
    }
  }
  let s = 1;
  for (let t = e.slots.length - 1; t >= 0; t--) {
    let n = e.slots[t];
    let {
      blendIn: i,
      blendOut: a
    } = r[n.name];
    let o = i > 0 ? Math.min(1, n.age / i) : 1;
    let c = n.fadeAge < 0 ? 1 : a > 0 ? Math.max(0, 1 - n.fadeAge / a) : 0;
    n.weight = s * o * c;
    s -= n.weight;
  }
  e.idleWeight = s;
}
function mc(e) {
  let t = e?.montages;
  let n = e => {
    let n = t?.[e];
    if (Array.isArray(n) && n.length === 2 && n.every(e => typeof e == `number` && Number.isFinite(e) && e >= 0 && e <= 2)) {
      return {
        blendIn: n[0],
        blendOut: n[1]
      };
    } else {
      return ac[e];
    }
  };
  return {
    reload: n(`reload`),
    equip: n(`equip`),
    fire: n(`fire`)
  };
}
var hc = Object.freeze({
  "kuronami-no-yaiba": {
    blades: [{
      bone: `Knife_Chain_jnt_1`,
      toward: `Knife_Chain_jnt_2`
    }, {
      bone: `KnifeOffhand_Chain_jnt_1`,
      toward: `KnifeOffhand_Chain_jnt_2`
    }],
    bladeFraction: 0.35,
    glowBoost: 2.2,
    pulse: {
      periodMs: 1560,
      fadeInMs: 320,
      low: 0.7,
      high: 2.3,
      reducedLift: 0.35
    },
    trail: {
      lifeMs: 110,
      minStepMs: 4,
      samples: 32,
      speedMin: 2,
      speedFull: 7,
      maxJumpM: 0.45,
      maxLengthM: 0.32,
      nearFadeM: [0.24, 0.45],
      peak: 0.9,
      windows: {
        attack1: [100, 640],
        attack2: [100, 700],
        attack3: [100, 380],
        heavy: [100, 350]
      }
    },
    sparks: {
      count: 80,
      startMs: 60,
      windowMs: 360,
      lifeMs: [320, 750],
      speed: [0.45, 1.5],
      gravity: 2.6,
      drag: 3,
      sizeM: 0.026,
      peak: 1.9
    }
  }
});
function gc(e) {
  if (e && Object.prototype.hasOwnProperty.call(hc, e)) {
    return hc[e];
  } else {
    return null;
  }
}
function _c(e, t, n, r) {
  if (!(e >= 0) || !(t > 0)) {
    return 1;
  }
  let i = Math.min(1, e / Math.max(1, r.fadeInMs)) * Math.min(1, t);
  if (n) {
    return 1 + r.reducedLift * i;
  }
  let a = 0.5 - Math.cos(Math.PI * 2 * e / r.periodMs) * 0.5;
  return 1 + i * ((r.high - 1) * a + (r.low - 1) * (1 - a));
}
function vc(e, t, n) {
  if (!(e > t)) {
    return 0;
  }
  let r = Math.min(1, (e - t) / Math.max(0.000001, n - t));
  return r * r * (3 - r * 2);
}
var yc = class {
  capacity;
  times;
  tip;
  inner;
  speed;
  head = -1;
  count = 0;
  constructor(e) {
    this.capacity = Math.max(2, e | 0);
    this.times = new Float64Array(this.capacity);
    this.tip = new Float32Array(this.capacity * 3);
    this.inner = new Float32Array(this.capacity * 3);
    this.speed = new Float32Array(this.capacity);
  }
  reset() {
    this.head = -1;
    this.count = 0;
  }
  lastTime() {
    if (this.count > 0) {
      return this.times[this.head];
    } else {
      return -Infinity;
    }
  }
  push(e, t, n, r) {
    this.head = (this.head + 1) % this.capacity;
    if (this.count < this.capacity) {
      this.count++;
    }
    let i = this.head;
    let a = i * 3;
    this.times[i] = e;
    this.tip[a] = t.x;
    this.tip[a + 1] = t.y;
    this.tip[a + 2] = t.z;
    this.inner[a] = n.x;
    this.inner[a + 1] = n.y;
    this.inner[a + 2] = n.z;
    this.speed[i] = r;
  }
  slot(e) {
    return (this.head - e + this.capacity * 2) % this.capacity;
  }
};
function bc(e, t, n, r, i, a, o, s, c) {
  let l = r * (a > 0 ? (1 - Math.exp(-a * i)) / a : i);
  c.set(e[t] + s * n[t] * l, e[t + 1] + n[t + 1] * l - o * 0.5 * i * i, e[t + 2] + n[t + 2] * l);
  return c;
}
function xc(e) {
  let t = Math.imul(e ^ -1640531527, 2246822507);
  t ^= t >>> 13;
  t = Math.imul(t, 3266489909);
  t ^= t >>> 16;
  return (t >>> 0) / 4294967296;
}
function Sc(e, t) {
  let n = e.getObjectByName(t);
  if (n) {
    return n;
  }
  let r = null;
  e.traverse(e => {
    if (!r && e.name.endsWith(t) && e.name !== t) {
      r = e;
    }
  });
  return r;
}
function Cc(e, t, n) {
  let r = Sc(e, t.bone);
  if (!r) {
    return null;
  }
  let i = null;
  e.traverse(a => {
    if (i || !a.isSkinnedMesh) {
      return;
    }
    let o = a;
    let s = o.skeleton?.bones ?? [];
    let c = s.indexOf(r);
    if (c < 0) {
      return;
    }
    let l = o.geometry.getAttribute(`position`);
    let u = o.geometry.getAttribute(`skinIndex`);
    let d = o.geometry.getAttribute(`skinWeight`);
    if (!l || !u || !d) {
      return;
    }
    let f = new j().multiplyMatrices(o.skeleton.boneInverses[c], o.bindMatrix);
    let p = Sc(e, t.toward);
    let m = p ? s.indexOf(p) : -1;
    let h = new O();
    if (m >= 0) {
      h.setFromMatrixPosition(new j().copy(o.skeleton.boneInverses[m]).invert()).applyMatrix4(o.skeleton.boneInverses[c]);
    }
    let g = [];
    let _ = new O();
    for (let e = 0; e < l.count; e++) {
      let t = 0;
      for (let n = 0; n < u.itemSize; n++) {
        if (u.getComponent(e, n) === c) {
          t += d.getComponent(e, n);
        }
      }
      if (!(t < 0.5)) {
        _.fromBufferAttribute(l, e).applyMatrix4(f);
        g.push(_.x, _.y, _.z);
      }
    }
    if (g.length < 9) {
      return;
    }
    let v = new O();
    let y = new O();
    let b = new O();
    let x = -1;
    for (let e = 0; e < g.length; e += 3) {
      let t = b.set(g[e], g[e + 1], g[e + 2]).distanceToSquared(h);
      if (t > x) {
        x = t;
        v.copy(b);
      }
    }
    x = -1;
    for (let e = 0; e < g.length; e += 3) {
      let t = b.set(g[e], g[e + 1], g[e + 2]).distanceToSquared(v);
      if (t > x) {
        x = t;
        y.copy(b);
      }
    }
    if (!(x < 0.000001)) {
      i = {
        bone: r,
        tipLocal: v,
        innerLocal: new O().lerpVectors(v, y, n)
      };
    }
  });
  return i;
}
function wc(e) {
  let t = [];
  e.traverse(e => {
    let n = e;
    if (!!n.isMesh && n.name !== `Arms_Mesh` && !n.name.startsWith(`Arms`)) {
      for (let e of Array.isArray(n.material) ? n.material : [n.material]) {
        let n = e;
        if (!!n && !!n.emissive && !t.includes(n)) {
          if (n.emissiveIntensity > 0 && (n.emissiveMap || n.emissive.r + n.emissive.g + n.emissive.b > 0)) {
            t.push(n);
          }
        }
      }
    }
  });
  return t;
}
function Tc(e, t, n) {
  let r = [];
  for (let n of t.blades) {
    let i = Cc(e, n, t.bladeFraction);
    if (i) {
      r.push(i);
    }
  }
  let i = wc(e);
  let a = i.map(e => {
    let t = e.userData;
    if (t.valofyRestEmissive === undefined) {
      t.valofyRestEmissive = e.emissiveIntensity;
    }
    return t.valofyRestEmissive;
  });
  let o = t.glowBoost ?? 1;
  let s = a.map(e => e * o);
  if (r.length === 0 && i.length === 0) {
    return null;
  }
  for (let e = 0; e < i.length; e++) {
    i[e].emissiveIntensity = s[e];
  }
  let c = new K();
  c.name = `melee-knife-fx`;
  c.visible = false;
  let l = new Q(ks);
  let u = l.r;
  let d = l.g;
  let f = l.b;
  let p = t.trail;
  let m = p.samples + 1;
  let h = r.length * m * 2;
  let g = new Float32Array(Math.max(1, h) * 3);
  let _ = new Float32Array(Math.max(1, h) * 3);
  let v = [];
  for (let e = 0; e < r.length; e++) {
    let t = e * m * 2;
    for (let e = 0; e < m - 1; e++) {
      let n = t + e * 2;
      v.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
  }
  let y = new fe();
  let b = new q(g, 3).setUsage(F);
  let x = new q(_, 3).setUsage(F);
  y.setAttribute(`position`, b);
  y.setAttribute(`color`, x);
  y.setIndex(v);
  let S = new ee({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: 2,
    side: 2,
    toneMapped: false
  });
  let C = new k(y, S);
  C.name = `melee-knife-fx-trail`;
  C.frustumCulled = false;
  C.visible = false;
  C.renderOrder = 10;
  let w = r.map(() => new yc(p.samples));
  let T = t.sparks;
  let E = r.length > 0 ? T.count : 0;
  let D = new Float32Array(E);
  let A = new Float32Array(E);
  let M = new Float32Array(E);
  let N = new Float32Array(E);
  let P = new Uint8Array(E);
  let L = new Float32Array(E * 3);
  let R = new Float32Array(E * 3);
  let z = new Uint8Array(E);
  for (let e = 0; e < E; e++) {
    D[e] = T.startMs + T.windowMs * xc(e * 7 + 1);
    A[e] = T.lifeMs[0] + (T.lifeMs[1] - T.lifeMs[0]) * xc(e * 7 + 2);
    M[e] = T.speed[0] + (T.speed[1] - T.speed[0]) * xc(e * 7 + 3);
    N[e] = 0.08 + xc(e * 7 + 4) * 0.85;
    P[e] = e % r.length;
    let t = (xc(e * 7 + 5) - 0.35) * Math.PI * 1.1;
    let n = 0.35 + xc(e * 7 + 6) * 0.65;
    let i = Math.sqrt(Math.max(0, 1 - n * n));
    L[e * 3] = Math.cos(t) * i;
    L[e * 3 + 1] = n;
    L[e * 3 + 2] = Math.sin(t) * i * 0.6 + 0.2;
    let a = Math.hypot(L[e * 3], L[e * 3 + 1], L[e * 3 + 2]) || 1;
    L[e * 3] /= a;
    L[e * 3 + 1] /= a;
    L[e * 3 + 2] /= a;
  }
  let B = new Float32Array(Math.max(1, E) * 3);
  let V = new Float32Array(Math.max(1, E) * 3);
  let te = new fe();
  let H = new q(B, 3).setUsage(F);
  let ne = new q(V, 3).setUsage(F);
  te.setAttribute(`position`, H);
  te.setAttribute(`color`, ne);
  let re = new I({
    size: T.sizeM,
    sizeAttenuation: true,
    map: n,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: 2,
    toneMapped: false
  });
  let U = new Te(te, re);
  U.name = `melee-knife-fx-sparks`;
  U.frustumCulled = false;
  U.visible = false;
  U.renderOrder = 11;
  if (r.length > 0) {
    c.add(C, U);
  }
  let W = 0;
  let G = -2;
  let ie = -1;
  let ae = null;
  let oe = -1;
  let se = 1;
  let ce = 0;
  let le = 0;
  let ue = new O();
  let de = new O();
  let pe = new O();
  let me = new j();
  let he = r.map(() => new O());
  let J = r.map(() => new O());
  let ge = -1;
  let _e = () => {
    if (ge !== W) {
      ge = W;
      for (let e = 0; e < r.length; e++) {
        let t = r[e];
        t.bone.updateWorldMatrix(true, false);
        he[e].copy(t.tipLocal).applyMatrix4(t.bone.matrixWorld);
        J[e].copy(t.innerLocal).applyMatrix4(t.bone.matrixWorld);
      }
      if (c.parent && c.parent.parent) {
        c.parent.updateWorldMatrix(true, false);
        me.copy(c.parent.matrixWorld).invert();
        for (let e = 0; e < r.length; e++) {
          he[e].applyMatrix4(me);
          J[e].applyMatrix4(me);
        }
      }
    }
  };
  let ve = e => {
    if (e !== se) {
      se = e;
      for (let t = 0; t < i.length; t++) {
        i[t].emissiveIntensity = s[t] * e;
      }
    }
  };
  let ye = () => {
    for (let e of w) {
      e.reset();
    }
    C.visible = false;
    ce = 0;
  };
  let Y = (e, t) => {
    let n = e.attack;
    let i = e.attackElapsedMs;
    let a = n ? p.windows[n] : undefined;
    if (e.reducedMotion || !n || !a || i < 0) {
      ye();
      ae = n;
      oe = i;
      return;
    }
    if (!t || n !== ae || i < oe) {
      for (let e of w) {
        e.reset();
      }
    }
    ae = n;
    oe = i;
    if (i > a[1] + p.lifeMs) {
      ye();
      return;
    }
    _e();
    let o = i >= a[0] && i <= a[1];
    let s = 0;
    for (let e = 0; e < r.length; e++) {
      let t = w[e];
      ue.copy(he[e]);
      de.copy(J[e]);
      if (o && i - t.lastTime() >= p.minStepMs) {
        let e = 0;
        if (t.count > 0) {
          let n = t.head * 3;
          let r = (i - t.times[t.head]) / 1000;
          let a = Math.hypot(ue.x - t.tip[n], ue.y - t.tip[n + 1], ue.z - t.tip[n + 2]);
          if (a > p.maxJumpM) {
            t.reset();
          } else if (r > 0) {
            e = a / r;
          }
        }
        t.push(i, ue, de, e);
      }
      let n = e * m * 2;
      let r = -1;
      let a = 0;
      for (let e = 0; e < m; e++) {
        let c;
        let l;
        let m;
        let h;
        let v;
        let y;
        let b = 0;
        let x = 0;
        if (e === 0) {
          c = ue.x;
          l = ue.y;
          m = ue.z;
          h = de.x;
          v = de.y;
          y = de.z;
          b = t.count > 0 && o ? vc(t.speed[t.head], p.speedMin, p.speedFull) : 0;
        } else if (e - 1 < t.count && (x = i - t.times[t.slot(e - 1)]) < p.lifeMs) {
          let n = t.slot(e - 1);
          let r = n * 3;
          c = t.tip[r];
          l = t.tip[r + 1];
          m = t.tip[r + 2];
          h = t.inner[r];
          v = t.inner[r + 1];
          y = t.inner[r + 2];
          let i = 1 - x / p.lifeMs;
          b = vc(t.speed[n], p.speedMin, p.speedFull) * i * i;
        } else {
          let e = r >= 0 ? r : n;
          c = g[e * 3];
          l = g[e * 3 + 1];
          m = g[e * 3 + 2];
          h = g[e * 3 + 3];
          v = g[e * 3 + 4];
          y = g[e * 3 + 5];
          b = -1;
        }
        if (e > 0 && r >= 0) {
          a += Math.hypot(c - g[r * 3], l - g[r * 3 + 1], m - g[r * 3 + 2]);
        }
        if (b > 0) {
          b *= vc(Math.hypot(c, l, m), p.nearFadeM[0], p.nearFadeM[1]);
          let e = 1 - a / p.maxLengthM;
          b *= e > 0 ? e : 0;
        }
        let S = n + e * 2;
        g[S * 3] = c;
        g[S * 3 + 1] = l;
        g[S * 3 + 2] = m;
        g[S * 3 + 3] = h;
        g[S * 3 + 4] = v;
        g[S * 3 + 5] = y;
        if (b < 0) {
          _.fill(0, S * 3, S * 3 + 6);
          continue;
        }
        r = S;
        if (e > 0 && b > 0.002) {
          s++;
        }
        let C = b * p.peak;
        let w = Math.min(1, C) * 0.22;
        _[S * 3] = C * (u + (1 - u) * w);
        _[S * 3 + 1] = C * (d * (0.55 + b * 0.45) + (1 - d) * w);
        _[S * 3 + 2] = C * (f * (0.5 + b * 0.5) + (1 - f) * w * 0.5);
        let T = 0.12;
        _[S * 3 + 3] = _[S * 3] * T;
        _[S * 3 + 4] = _[S * 3 + 1] * T;
        _[S * 3 + 5] = _[S * 3 + 2] * T;
      }
    }
    ce = s;
    C.visible = s > 0;
    if (C.visible) {
      b.needsUpdate = true;
      x.needsUpdate = true;
    }
  };
  let be = () => {
    z.fill(0);
    U.visible = false;
    le = 0;
  };
  let xe = (e, t) => {
    let n = e.equipElapsedMs;
    if (E === 0 || e.reducedMotion || n < 0) {
      be();
      ie = n;
      return;
    }
    if (!t || ie < 0 || n < ie) {
      z.fill(0);
    }
    ie = n;
    if (n > T.startMs + T.windowMs + T.lifeMs[1]) {
      U.visible = false;
      le = 0;
      return;
    }
    let r = 0;
    for (let t = 0; t < E; t++) {
      let i = n - D[t];
      let a = t * 3;
      if (i < 0 || z[t] === 2) {
        V[a] = V[a + 1] = V[a + 2] = 0;
        continue;
      }
      if (z[t] === 0) {
        if (i >= A[t]) {
          z[t] = 2;
          V[a] = V[a + 1] = V[a + 2] = 0;
          continue;
        }
        _e();
        let e = P[t];
        pe.lerpVectors(he[e], J[e], N[t]);
        R[a] = pe.x;
        R[a + 1] = pe.y;
        R[a + 2] = pe.z;
        z[t] = 1;
      }
      if (i >= A[t]) {
        z[t] = 2;
        V[a] = V[a + 1] = V[a + 2] = 0;
        continue;
      }
      bc(R, a, L, M[t], i / 1000, T.drag, T.gravity, e.side, pe);
      B[a] = pe.x;
      B[a + 1] = pe.y;
      B[a + 2] = pe.z;
      let o = 1 - i / A[t];
      let s = T.peak * o * Math.sqrt(o);
      let c = o * 0.35 * o;
      V[a] = s * (u + (1 - u) * c);
      V[a + 1] = s * (d * (0.4 + o * 0.6) + (1 - d) * c);
      V[a + 2] = s * (f * (0.3 + o * 0.7) + (1 - f) * c * 0.4);
      r++;
    }
    le = r;
    U.visible = r > 0;
    if (r > 0) {
      H.needsUpdate = true;
      ne.needsUpdate = true;
    }
  };
  return {
    object: c,
    begin() {
      W++;
      c.visible = false;
    },
    update(e) {
      let n = G === W - 1;
      G = W;
      c.visible = true;
      ve(i.length > 0 ? _c(e.inspectMs, e.inspectWeight, e.reducedMotion, t.pulse) : 1);
      if (r.length !== 0) {
        Y(e, n);
        xe(e, n);
      }
    },
    showForCompile() {
      c.visible = true;
      C.visible = r.length > 0;
      U.visible = r.length > 0;
    },
    endCompile() {
      c.visible = false;
      C.visible = false;
      U.visible = false;
    },
    state: () => ({
      pulse: se,
      trailSegments: C.visible && c.visible ? ce : 0,
      sparksAlive: U.visible && c.visible ? le : 0,
      blades: r.length,
      glowMaterials: i.length
    }),
    dispose() {
      ve(1);
      for (let e = 0; e < i.length; e++) {
        i[e].emissiveIntensity = a[e];
      }
      c.removeFromParent();
      y.dispose();
      S.dispose();
      te.dispose();
      re.dispose();
    }
  };
}
var Ec = `valofy-monarch-rainbow`;
var Dc = [`#FF4E5C`, `#FF8A2E`, `#FFC44A`, `#7EDC78`, `#1FC9A6`, `#22B4F0`, `#3F6BFF`, `#8A4DFF`, `#F05CC8`];
var Oc = 7000;
var kc = 2.6;
var Ac = 256;
var jc = ({
  r: e,
  g: t,
  b: n
}) => {
  let r = Math.cbrt(e * 0.4122214708 + t * 0.5363325363 + n * 0.0514459929);
  let i = Math.cbrt(e * 0.2119034982 + t * 0.6806995451 + n * 0.1073969566);
  let a = Math.cbrt(e * 0.0883024619 + t * 0.2817188376 + n * 0.6299787005);
  return [r * 0.2104542553 + i * 0.793617785 - a * 0.0040720468, r * 1.9779984951 - i * 2.428592205 + a * 0.4505937099, r * 0.0259040371 + i * 0.7827717662 - a * 0.808675766];
};
var Mc = (e, t, n) => {
  let r = (e + t * 0.3963377774 + n * 0.2158037573) ** 3;
  let i = (e - t * 0.1055613458 - n * 0.0638541728) ** 3;
  let a = (e - t * 0.0894841775 - n * 1.291485548) ** 3;
  return [r * 4.0767416621 - i * 3.3077115913 + a * 0.2309699292, r * -1.2684380046 + i * 2.6097574011 - a * 0.3413193965, r * -0.0041960863 - i * 0.7034186147 + a * 1.707614701].map(e => Math.min(1, Math.max(0, e)));
};
function Nc(e) {
  let t = Dc.length;
  let n = (e - Math.floor(e)) * t;
  let r = Math.floor(n) % t;
  let i = n - Math.floor(n);
  let a = i * i * (3 - i * 2);
  let o = jc(new Q(Dc[r]));
  let s = jc(new Q(Dc[(r + 1) % t]));
  return Mc(o[0] + (s[0] - o[0]) * a, o[1] + (s[1] - o[1]) * a, o[2] + (s[2] - o[2]) * a);
}
var Pc = (e, t) => {
  if (t || !Number.isFinite(e)) {
    return 0;
  }
  let n = e % Oc / Oc;
  if (n < 0) {
    return n + 1;
  } else {
    return n;
  }
};
function Fc() {
  let e = new Uint16Array(Ac * 4);
  for (let t = 0; t < Ac; t++) {
    let [n, r, i] = Nc(t / Ac);
    e.set([ye.toHalfFloat(n), ye.toHalfFloat(r), ye.toHalfFloat(i), ye.toHalfFloat(1)], t * 4);
  }
  let t = new T(e, Ac, 1, De, U);
  t.wrapS = E;
  t.minFilter = t.magFilter = _e;
  t.needsUpdate = true;
  return t;
}
function Ic(e, t) {
  Object.assign(e.uniforms, t);
  e.vertexShader = e.vertexShader.replace(`#include <common>`, `#include <common>
varying vec2 vRainbow;`).replace(`#include <begin_vertex>`, `#include <begin_vertex>
vRainbow = position.yz;`);
  e.fragmentShader = e.fragmentShader.replace(`#include <common>`, `#include <common>
varying vec2 vRainbow;
uniform sampler2D uRainbow;
uniform float uRainbowPhase;`).replace(`#include <map_fragment>`, `#include <map_fragment>
{
  float hi = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), lo = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
  float paint = smoothstep(0.34, 0.80, (hi - lo) / max(hi, 1e-4));
  float turn = 6.2831853 * uRainbowPhase;
  float u = vRainbow.x * ${kc.toFixed(2)} + vRainbow.y * 2.0 - uRainbowPhase
    + 0.034 * sin(vRainbow.x * 47.0 + vRainbow.y * 95.0 + turn) + 0.020 * sin(vRainbow.x * 88.0 - vRainbow.y * 140.0 - turn * 2.0);
  diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(uRainbow, vec2(u, 0.5)).rgb * min(1.0, hi / 0.86), paint);
}`);
}
function Lc(e) {
  let t = new Set();
  e.traverse(e => {
    let n = e;
    if (!!n.isMesh && n.name !== `Arms_Mesh` && !n.name.startsWith(`Arms`)) {
      for (let e of Array.isArray(n.material) ? n.material : [n.material]) {
        let n = e;
        if (n?.name === `Knife_Monarch` && n.map) {
          t.add(n);
        }
      }
    }
  });
  if (!t.size) {
    return null;
  }
  let n = Fc();
  let r = {
    uRainbow: {
      value: n
    },
    uRainbowPhase: {
      value: 0
    }
  };
  let i = [...t].map(e => {
    let {
      onBeforeCompile: t,
      customProgramCacheKey: n
    } = e;
    e.onBeforeCompile = e => Ic(e, r);
    e.customProgramCacheKey = () => Ec;
    e.needsUpdate = true;
    return () => {
      e.onBeforeCompile = t;
      e.customProgramCacheKey = n;
      e.needsUpdate = true;
    };
  });
  let a = new K();
  a.name = `MonarchRainbowFx`;
  return {
    object: a,
    begin() {},
    update(e) {
      r.uRainbowPhase.value = Pc(e.timeMs ?? 0, e.reducedMotion);
    },
    showForCompile() {},
    endCompile() {},
    state: () => ({
      pulse: 1,
      trailSegments: 0,
      sparksAlive: 0,
      blades: 0,
      glowMaterials: 0
    }),
    dispose() {
      for (let e of i) {
        e();
      }
      n.dispose();
      a.removeFromParent();
    }
  };
}
var Rc = [0, 0, 0];
var zc = Object.freeze({
  shade: {
    ramp: [[0, [0.85, 0.92, 1]], [1, [0.85, 0.92, 1]]],
    glow: 4,
    contrast: 2.6,
    emitPow: 1,
    soft: 0,
    rate: 0.6,
    pan: [-0.06, 0.15],
    flowStrength: 0.35,
    tile: 1.4,
    pulse: {
      hz: [0.35, 0],
      amount: 0.25
    },
    rim: 1.2,
    rimColor: [0.55, 0.62, 0.72],
    crystalTint: [0.08, 0.09, 0.11],
    crystalRoughness: 0.12,
    bodyTint: [1, 1, 1],
    bodyRoughness: null,
    crack: [0.85, 0.92, 1],
    crackBase: 1.2,
    crackSwing: 0,
    crackHz: 0.35,
    edge: [0.85, 0.92, 1],
    trailHead: [0.9, 0.95, 1],
    trailTail: [0.25, 0.3, 0.38],
    aura: `wisps`,
    auraColor: [0.55, 0.62, 0.72],
    auraHot: [0.9, 0.95, 1]
  },
  ember: {
    ramp: [[0, Rc], [0.28, [0.35, 0.01, 0]], [0.55, [1, 0.18, 0.01]], [0.8, [1, 0.55, 0.08]], [1, [1, 0.95, 0.75]]],
    glow: 7,
    contrast: 1,
    emitPow: 1.5,
    soft: 0.15,
    rate: 1.3,
    pan: [-0.15, 0.45],
    flowStrength: 0.5,
    tile: 1.6,
    pulse: {
      hz: [1.43, 0.59],
      amount: 0.12
    },
    rim: 1.5,
    rimColor: [1, 0.3, 0.04],
    crystalTint: [0.06, 0.03, 0.02],
    crystalRoughness: 0.15,
    bodyTint: [1, 1, 1],
    bodyRoughness: null,
    crack: [1, 0.28, 0.03],
    crackBase: 1.4,
    crackSwing: 1.2,
    crackHz: 0.48,
    edge: [1, 0.38, 0.05],
    trailHead: [1, 0.7, 0.25],
    trailTail: [0.6, 0.03, 0],
    aura: `flames`,
    auraColor: [1, 0.3, 0.02],
    auraHot: [1, 0.9, 0.55]
  },
  tide: {
    ramp: [[0, [0, 0, 0.01]], [0.28, [0, 0.06, 0.22]], [0.55, [0, 0.42, 0.75]], [0.8, [0.15, 0.85, 1]], [1, [0.85, 1, 1]]],
    glow: 5,
    contrast: 1,
    emitPow: 1.5,
    soft: 0.15,
    rate: 0.45,
    pan: [-0.12, -0.05],
    flowStrength: 0.5,
    tile: 1.6,
    pulse: {
      hz: [0.25, 0.11],
      amount: 0.12
    },
    rim: 1.5,
    rimColor: [0.1, 0.7, 1],
    crystalTint: [0.01, 0.04, 0.08],
    crystalRoughness: 0.05,
    bodyTint: [1, 1, 1],
    bodyRoughness: null,
    crack: [0.1, 0.65, 1],
    crackBase: 0.8,
    crackSwing: 0.6,
    crackHz: 0.2,
    edge: [0.2, 0.8, 1],
    trailHead: [0.6, 0.95, 1],
    trailTail: [0, 0.2, 0.6],
    aura: `drips`,
    auraColor: [0.2, 0.75, 1],
    auraHot: [0.6, 0.95, 1]
  },
  terra: {
    ramp: [[0, Rc], [0.3, [0, 0.07, 0.02]], [0.55, [0.04, 0.45, 0.15]], [0.8, [0.45, 0.95, 0.45]], [1, [0.95, 1, 0.75]]],
    glow: 4,
    contrast: 1,
    emitPow: 1.5,
    soft: 0.15,
    rate: 0.2,
    pan: [-0.12, -0.05],
    flowStrength: 0.5,
    tile: 1.6,
    pulse: {
      hz: [0.14, 0.11],
      amount: 0.12
    },
    rim: 1.2,
    rimColor: [0.25, 0.9, 0.4],
    crystalTint: [0.03, 0.05, 0.03],
    crystalRoughness: 0.25,
    bodyTint: [0.55, 0.42, 0.32],
    bodyRoughness: 0.75,
    crack: [1, 0.62, 0.18],
    crackBase: 0.6,
    crackSwing: 0.8,
    crackHz: 0.2,
    edge: [1, 0.62, 0.18],
    trailHead: [1, 0.8, 0.4],
    trailTail: [0.1, 0.4, 0.15],
    aura: `rocks`,
    auraColor: [0.25, 0.9, 0.4],
    auraHot: [0.55, 0.42, 0.32]
  },
  gale: {
    ramp: [[0, Rc], [0.3, [0.04, 0.06, 0.09]], [0.55, [0.4, 0.55, 0.7]], [0.8, [0.8, 0.92, 1]], [1, [1, 1, 1]]],
    glow: 3.5,
    contrast: 1,
    emitPow: 1.5,
    soft: 0.15,
    rate: 1.1,
    pan: [-0.35, 0],
    flowStrength: 0.5,
    tile: 1.6,
    pulse: {
      hz: [0.25, 0.11],
      amount: 0.12
    },
    rim: 1.5,
    rimColor: [0.75, 0.88, 1],
    crystalTint: [0.12, 0.14, 0.17],
    crystalRoughness: 0.12,
    bodyTint: [1, 1, 1],
    bodyRoughness: null,
    crack: [0.75, 0.88, 1],
    crackBase: 0.8,
    crackSwing: 0.6,
    crackHz: 0.2,
    edge: [0.85, 0.95, 1],
    trailHead: [1, 1, 1],
    trailTail: [0.4, 0.55, 0.7],
    aura: `rings`,
    auraColor: [0.85, 0.95, 1],
    auraHot: [1, 1, 1]
  }
});
var Bc = {
  revealMs: [167, 708],
  auraMs: [458, 1167]
};
var Vc = {
  radius: 0.72,
  edge: 0.05
};
var Hc = {
  wave: [[0, 0.3], [333, 0.3], [1250, 1.15]],
  surge: [[0, 0], [333, 0], [917, 0.45], [1667, 1], [2333, 1], [3000, 0]]
};
var Uc = e => 1 - (1 - e) * (1 - e);
var Wc = e => e < 0 ? 0 : e > 1 ? 1 : e;
function Gc(e, t) {
  return Uc(Wc((e - t[0]) / Math.max(1, t[1] - t[0])));
}
function Kc(e, t) {
  if (t.length === 0) {
    return 0;
  }
  if (e <= t[0][0]) {
    return t[0][1];
  }
  for (let n = 1; n < t.length; n++) {
    let [r, i] = t[n];
    if (e <= r) {
      let [a, o] = t[n - 1];
      let s = Wc((e - a) / Math.max(1, r - a));
      return o + (i - o) * s * s * (3 - s * 2);
    }
  }
  return t[t.length - 1][1];
}
function qc(e, t) {
  let n = e.equipElapsedMs;
  t.reveal = n >= 0 && !e.reducedMotion ? Gc(n, Bc.revealMs) : 1;
  t.aura = n >= 0 && !e.reducedMotion ? Gc(n, Bc.auraMs) : 1;
  let r = e.inspectMs >= 0 && e.inspectWeight > 0 && !e.reducedMotion;
  t.wave = r ? Kc(e.inspectMs, Hc.wave) : -1;
  t.surge = r ? Kc(e.inspectMs, Hc.surge) * Math.min(1, e.inspectWeight) : 0;
  return t;
}
function Jc(e) {
  let t = Math.imul(e ^ -1640531527, 2246822507);
  t ^= t >>> 13;
  t = Math.imul(t, 3266489909);
  t ^= t >>> 16;
  return (t >>> 0) / 4294967296;
}
function Yc(e, t) {
  let n = Wc((e - (t + 0.152)) / 0.082);
  return n * n * (3 - n * 2);
}
var Xc = 640;
function Zc(e) {
  let t = null;
  let n = null;
  e.traverse(e => {
    let r = e;
    if (!r.isSkinnedMesh) {
      return;
    }
    let i = (Array.isArray(r.material) ? r.material[0] : r.material)?.name ?? ``;
    if (/Haunted_Crystal/.test(i)) {
      n = r;
    } else if (/Haunted/.test(i)) {
      t = r;
    }
  });
  if (!t || !n) {
    return null;
  }
  let r = t;
  let i = n;
  let a = r.skeleton?.bones ?? [];
  let o = a.findIndex(e => e.name === `Knife_Root` || e.name.endsWith(`Knife_Root`));
  if (o < 0) {
    return null;
  }
  let s = a[o];
  let c = new j().multiplyMatrices(r.skeleton.boneInverses[o], r.bindMatrix);
  let l = [r, i].map(e => {
    let t = e.geometry.getAttribute(`position`);
    let n = new Float32Array(t.count * 3);
    let r = new O();
    for (let e = 0; e < t.count; e++) {
      r.fromBufferAttribute(t, e).applyMatrix4(c);
      n[e * 3] = r.x;
      n[e * 3 + 1] = r.y;
      n[e * 3 + 2] = r.z;
    }
    return n;
  });
  let u = 0;
  for (let e of l) {
    for (let t = 0; t < e.length; t += 3) {
      u = Math.max(u, Math.hypot(e[t], e[t + 1], e[t + 2]));
    }
  }
  if (!(u > 0)) {
    return null;
  }
  let d = new O();
  for (let e of l) {
    for (let t = 0; t < e.length; t += 3) {
      let n = Math.hypot(e[t], e[t + 1], e[t + 2]);
      if (n > u * 0.67) {
        d.x += e[t] / n;
        d.y += e[t + 1] / n;
        d.z += e[t + 2] / n;
      }
    }
  }
  if (d.lengthSq() < 1e-9) {
    return null;
  }
  d.normalize();
  let f = Infinity;
  let p = -Infinity;
  for (let e of l) {
    for (let t = 0; t < e.length; t += 3) {
      let n = e[t] * d.x + e[t + 1] * d.y + e[t + 2] * d.z;
      f = Math.min(f, n);
      p = Math.max(p, n);
    }
  }
  let m = Math.max(0.000001, p - f);
  let h = -f / m;
  let g = (e, t, n) => (e * d.x + t * d.y + n * d.z - f) / m;
  [r, i].forEach((e, t) => {
    if (e.geometry.getAttribute(`reaperT`)) {
      return;
    }
    let n = l[t];
    let r = new Float32Array(n.length / 3);
    for (let e = 0; e < r.length; e++) {
      r[e] = g(n[e * 3], n[e * 3 + 1], n[e * 3 + 2]);
    }
    e.geometry.setAttribute(`reaperT`, new q(r, 1));
  });
  let _ = new O();
  let v = new O();
  let y = new O();
  let b = -Infinity;
  for (let e of l) {
    for (let t = 0; t < e.length; t += 3) {
      let n = g(e[t], e[t + 1], e[t + 2]);
      if (n > b) {
        b = n;
        _.set(e[t], e[t + 1], e[t + 2]);
      }
    }
  }
  b = -1;
  let x = l[1];
  for (let e = 0; e < x.length; e += 3) {
    if (g(x[e], x[e + 1], x[e + 2]) <= 0.6) {
      continue;
    }
    let t = y.set(x[e], x[e + 1], x[e + 2]).distanceToSquared(_);
    if (t > b) {
      b = t;
      v.copy(y);
    }
  }
  let S = b > 0 ? v.clone().lerp(_, 0.2) : _.clone().multiplyScalar(0.8);
  let C = [];
  let w = [];
  let T = 0;
  let E = new O();
  let D = new O();
  let k = new O();
  let A = new O();
  [r, i].forEach((e, t) => {
    let n = l[t];
    let r = e.geometry.getIndex();
    let i = r ? r.count : n.length / 3;
    for (let e = 0; e + 2 < i; e += 3) {
      let i = r ? r.getX(e) : e;
      let a = r ? r.getX(e + 1) : e + 1;
      let o = r ? r.getX(e + 2) : e + 2;
      E.fromArray(n, i * 3);
      D.fromArray(n, a * 3);
      k.fromArray(n, o * 3);
      if (Yc((g(E.x, E.y, E.z) + g(D.x, D.y, D.z) + g(k.x, k.y, k.z)) / 3, h) < 0.5) {
        continue;
      }
      let s = A.subVectors(D, E).cross(k.clone().sub(E)).length() * 0.5;
      if (s > 0) {
        C.push(t, i, a, o);
        T += s;
        w.push(T);
      }
    }
  });
  let M = new Float32Array(Xc * 3);
  let N = new Float32Array(Xc * 3);
  let P = new Float32Array(Xc);
  if (w.length > 0) {
    for (let e = 0; e < Xc; e++) {
      let t = Jc(e * 5 + 11) * T;
      let n = 0;
      let r = w.length - 1;
      while (n < r) {
        let e = n + r >> 1;
        if (w[e] < t) {
          n = e + 1;
        } else {
          r = e;
        }
      }
      let i = l[C[n * 4]];
      E.fromArray(i, C[n * 4 + 1] * 3);
      D.fromArray(i, C[n * 4 + 2] * 3);
      k.fromArray(i, C[n * 4 + 3] * 3);
      let a = Jc(e * 5 + 12);
      let o = Jc(e * 5 + 13);
      if (a + o > 1) {
        a = 1 - a;
        o = 1 - o;
      }
      y.copy(E).addScaledVector(D.clone().sub(E), a).addScaledVector(k.clone().sub(E), o);
      A.subVectors(D, E).cross(k.clone().sub(E)).normalize();
      M.set([y.x, y.y, y.z], e * 3);
      N.set([A.x, A.y, A.z], e * 3);
      P[e] = g(y.x, y.y, y.z);
    }
  }
  return {
    bone: s,
    body: r,
    crystal: i,
    surface: {
      points: M,
      normals: N,
      t: P
    },
    grip: h,
    tip: _,
    inner: S
  };
}
var Qc = `
float reaperH3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float reaperNoise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(reaperH3(i), reaperH3(i + vec3(1, 0, 0)), f.x), mix(reaperH3(i + vec3(0, 1, 0)), reaperH3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(reaperH3(i + vec3(0, 0, 1)), reaperH3(i + vec3(1, 0, 1)), f.x), mix(reaperH3(i + vec3(0, 1, 1)), reaperH3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float reaperFbm(vec3 p) { return 0.5 * reaperNoise(p) + 0.3 * reaperNoise(p * 2.03) + 0.2 * reaperNoise(p * 4.01); }
`;
function $c(e, t) {
  Object.assign(e.uniforms, t);
  e.vertexShader = e.vertexShader.replace(`#include <common>`, `#include <common>
attribute float reaperT;
varying float vReaperT;`).replace(`#include <begin_vertex>`, `#include <begin_vertex>
vReaperT = reaperT;`);
  e.fragmentShader = e.fragmentShader.replace(`#include <common>`, `#include <common>
varying float vReaperT;
uniform float uGrip;
uniform float uReveal;
uniform float uEdgeWidth;
uniform vec3 uEdgeColor;
uniform float uEdgeStrength;`).replace(`#include <clipping_planes_fragment>`, `#include <clipping_planes_fragment>
float reaperDist = abs(vReaperT - uGrip);
if (reaperDist > uReveal) discard;`).replace(`#include <emissivemap_fragment>`, `#include <emissivemap_fragment>
{ float e = smoothstep(uReveal - uEdgeWidth, uReveal, reaperDist); totalEmissiveRadiance += uEdgeColor * (e * e * uEdgeStrength); }`);
}
function el(e, t) {
  Object.assign(e.uniforms, t);
  e.fragmentShader = e.fragmentShader.replace(`#include <common>`, `#include <common>
uniform float uTime; uniform sampler2D uRamp; uniform float uGlow; uniform float uContrast; uniform float uEmitPow; uniform float uSoft;
uniform float uRate; uniform vec2 uPan; uniform float uFlowStrength; uniform float uTile; uniform float uPulse; uniform float uRim;
uniform vec3 uRimColor;`).replace(`#include <emissivemap_fragment>`, `
#ifdef USE_EMISSIVEMAP
{
  vec2 ruv = vEmissiveMapUv;
  vec2 flowV = (texture2D(emissiveMap, ruv).gb - 0.5) * uFlowStrength;
  float ph = uTime * uRate;
  float p1 = fract(ph), p2 = fract(ph + 0.5);
  vec2 base = ruv * uTile + uPan * uTime;
  float s1 = texture2D(emissiveMap, base + flowV * p1).r;
  float s2 = texture2D(emissiveMap, base + flowV * p2).r;
  float smoke = mix(s2, s1, abs(2.0 * p1 - 1.0));
  float soft = texture2D(emissiveMap, ruv * 0.37 - uPan * uTime * 0.5).r;
  float heat = clamp(pow(clamp(smoke + soft * uSoft, 0.0, 1.0), uContrast) * uPulse, 0.0, 1.0);
  vec3 col = texture2D(uRamp, vec2(heat, 0.5)).rgb;
  float facing = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance = col * (uGlow * pow(heat, uEmitPow)) + uRimColor * (pow(facing, 3.0) * uRim);
}
#endif`);
}
function tl(e, t) {
  let n = t ? t.image.data : new Uint16Array(256);
  for (let t = 0; t < 64; t++) {
    let r = t / 63;
    let i = 1;
    while (i < e.ramp.length - 1 && e.ramp[i][0] < r) {
      i++;
    }
    let [a, o] = e.ramp[i - 1];
    let [s, c] = e.ramp[Math.min(i, e.ramp.length - 1)];
    let l = s > a ? Wc((r - a) / (s - a)) : 0;
    let u = l * l * (3 - l * 2);
    for (let e = 0; e < 3; e++) {
      n[t * 4 + e] = ye.toHalfFloat(o[e] + (c[e] - o[e]) * u);
    }
    n[t * 4 + 3] = ye.toHalfFloat(1);
  }
  if (t) {
    t.needsUpdate = true;
    return t;
  }
  let r = new T(n, 64, 1, De, U);
  r.magFilter = _e;
  r.minFilter = _e;
  r.wrapS = je;
  r.colorSpace = ``;
  r.needsUpdate = true;
  return r;
}
var nl = `
attribute vec3 aAnchor; attribute vec2 aCorner; attribute float aSeed; attribute float aT; attribute float aScale;
uniform float uTime; uniform float uGrip; uniform float uGate; uniform float uWave; uniform float uSurge;
uniform float uMode; uniform float uWidth; uniform float uHeight; uniform float uLift; uniform float uFall; uniform float uHang; uniform float uSpeed;
varying vec2 vUv; varying float vSeed; varying float vLife; varying float vGate;
void main() {
  vec4 a = modelViewMatrix * vec4(aAnchor, 1.0);
  vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 toCam = normalize(-a.xyz);
  vec3 side = normalize(cross(upV, toCam));
  float d = abs(aT - uGrip);
  float front = uGate * 0.9;
  float gate = clamp((front - d) / 0.18, 0.0, 1.0);
  vGate = gate;
  vSeed = aSeed;
  vUv = vec2(aCorner.x + 0.5, aCorner.y);
  vec3 pos;
  if (uMode < 0.5) {
    // Alev: boy dalgayla (Blender 1 + 2,2 exp(-((t - Dalga) / 0,12)^2)) ve doruğla (x 1,8) büyür.
    float wave = uWave >= 0.0 ? exp(-pow((aT - uWave) / 0.12, 2.0)) : 0.0;
    float h = uHeight * aScale * (1.0 + 2.2 * wave + 0.8 * uSurge) * gate;
    float w = uWidth * aScale * (gate > 0.0 ? 1.0 : 0.0);
    pos = a.xyz + side * (aCorner.x * w) + upV * (uLift * aScale + aCorner.y * h);
    vLife = 0.0;
  } else {
    // Damla / toz: yüzeyde şişer (ilk uHang), sonra yer çekimiyle düşer, uzar ve söner (Blender SuDamla).
    float life = fract(uTime * uSpeed * (0.8 + 0.4 * fract(aSeed * 7.13)) + aSeed);
    float fall = clamp((life - uHang) / (1.0 - uHang), 0.0, 1.0);
    float grow = mix(0.2, 1.0, clamp(life / max(uHang, 0.001), 0.0, 1.0));
    float fade = 1.0 - smoothstep(0.85, 1.0, life);
    float s = uWidth * aScale * grow * fade * gate;
    float stretch = 1.0 + 1.6 * fall * step(0.5, uLift);
    vec3 c = a.xyz - upV * (fall * fall * uFall);
    pos = c + side * (aCorner.x * s) + upV * ((aCorner.y - 0.5) * s * stretch);
    vLife = fade * gate;
  }
  gl_Position = projectionMatrix * vec4(pos, 1.0);
}`;
var rl = `
uniform float uTime; uniform float uSurge; uniform vec3 uColor; uniform vec3 uHot; uniform float uStrength;
varying vec2 vUv; varying float vSeed; varying float vGate;
${Qc}
void main() {
  float u = vUv.x, v = vUv.y;
  float n = reaperFbm(vec3(u * 2.5 + vSeed * 10.0, v * 1.6 - uTime * 2.4, vSeed * 10.0) * 2.0);
  float halfW = 0.45 - 0.38 * v;
  float side = 1.0 - clamp(abs(u - 0.5) / max(halfW, 0.001), 0.0, 1.0);
  float thr = 0.3 + 0.45 * v;
  float body = clamp((n - thr) * 6.0, 0.0, 1.0);
  float alpha = body * side * (1.0 - v) * vGate;
  float heat = alpha * (1.0 - v);
  vec3 col = mix(uColor * 0.45, uColor, smoothstep(0.0, 0.5, heat));
  col = mix(col, uHot, smoothstep(0.45, 1.0, heat));
  gl_FragColor = vec4(col * alpha * uStrength * (1.0 + 0.8 * uSurge), 1.0);
}`;
var il = `
uniform vec3 uColor; uniform vec3 uHot; uniform float uStrength;
varying vec2 vUv; varying float vLife;
void main() {
  vec2 p = vUv - vec2(0.5);
  float r = length(p) * 2.0;
  float a = (1.0 - smoothstep(0.55, 1.0, r)) * vLife;
  vec3 col = mix(uColor, uHot, 1.0 - smoothstep(0.0, 0.6, r));
  gl_FragColor = vec4(col * a * uStrength, 1.0);
}`;
var al = `
attribute vec3 aCenter; attribute vec3 aE1; attribute vec3 aE2; attribute float aU; attribute float aSide; attribute float aRadius;
attribute float aSpeed; attribute float aSeed; attribute float aT;
uniform float uTime; uniform float uGrip; uniform float uGate; uniform float uSurge;
varying float vU; varying float vSeed; varying float vGate;
void main() {
  float d = abs(aT - uGrip);
  float gate = clamp((uGate * 0.9 - d) / 0.18, 0.0, 1.0);
  float th = 6.2831853 * aU + uTime * aSpeed * (1.0 + 0.6 * uSurge);
  vec3 n = normalize(cross(aE1, aE2));
  float r = aRadius * (0.6 + 0.4 * gate);
  vec3 p = aCenter + r * (cos(th) * aE1 + sin(th) * aE2) + n * (0.005 * aSide);
  vU = aU; vSeed = aSeed; vGate = gate;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;
var ol = `
uniform float uTime; uniform float uSurge; uniform vec3 uColor; uniform float uStrength;
varying float vU; varying float vSeed; varying float vGate;
void main() {
  float f = fract(vU - uTime * 1.4 + vSeed);
  float tail = pow(smoothstep(0.25, 0.97, f), 1.6);
  float head = 1.0 - smoothstep(0.97, 1.0, f);
  float a = tail * head * vGate;
  gl_FragColor = vec4(uColor * a * uStrength * (1.0 + 0.8 * uSurge), 1.0);
}`;
function sl(e, t, n) {
  return new W({
    vertexShader: e,
    fragmentShader: t,
    uniforms: n,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: 2,
    side: 2,
    toneMapped: false
  });
}
function cl(e, t, n, r, i) {
  let a = r;
  let o = new Float32Array(a * 4 * 3);
  let s = new Float32Array(a * 4 * 2);
  let c = new Float32Array(a * 4);
  let l = new Float32Array(a * 4);
  let u = new Float32Array(a * 4);
  let d = [];
  let f = e.surface;
  let p = Math.max(1, Math.floor(Xc / a));
  let m = n === `flames` ? 0 : n === `drips` ? 1 : 2;
  for (let e = 0; e < a; e++) {
    let t = (e * p + m * 7) % Xc;
    let r = Jc(e * 3 + 101 + m * 1000);
    let i = n === `flames` ? 0.55 + Jc(e * 3 + 102) * 0.8 : 0.7 + Jc(e * 3 + 102) * 0.6;
    let a = [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]];
    for (let n = 0; n < 4; n++) {
      let d = e * 4 + n;
      o[d * 3] = f.points[t * 3];
      o[d * 3 + 1] = f.points[t * 3 + 1];
      o[d * 3 + 2] = f.points[t * 3 + 2];
      s[d * 2] = a[n][0];
      s[d * 2 + 1] = a[n][1];
      c[d] = r;
      l[d] = f.t[t];
      u[d] = i;
    }
    let h = e * 4;
    d.push(h, h + 1, h + 2, h, h + 2, h + 3);
  }
  let h = new fe();
  h.setAttribute(`position`, new q(o.slice(), 3));
  h.setAttribute(`aAnchor`, new q(o, 3));
  h.setAttribute(`aCorner`, new q(s, 2));
  h.setAttribute(`aSeed`, new q(c, 1));
  h.setAttribute(`aT`, new q(l, 1));
  h.setAttribute(`aScale`, new q(u, 1));
  h.setIndex(d);
  let g = n === `flames` ? {
    uMode: 0,
    uWidth: 0.045,
    uHeight: 0.1,
    uLift: -0.01,
    uFall: 0,
    uHang: 0,
    uSpeed: 0
  } : n === `drips` ? {
    uMode: 1,
    uWidth: 0.012,
    uHeight: 0,
    uLift: 1,
    uFall: 0.22,
    uHang: 0.4,
    uSpeed: 0.7
  } : {
    uMode: 1,
    uWidth: 0.0055,
    uHeight: 0,
    uLift: 0,
    uFall: 0.16,
    uHang: 0.1,
    uSpeed: 0.38
  };
  let _ = {
    ...i
  };
  for (let [e, t] of Object.entries(g)) {
    _[e] = {
      value: t
    };
  }
  if (n !== `flames`) {
    _.uStrength = {
      value: n === `drips` ? 1.4 : 0.8
    };
  }
  let v = sl(nl, n === `flames` ? rl : il, _);
  if (n === `dust`) {
    _.uColor = {
      value: new Q(...t.auraHot)
    };
    _.uHot = {
      value: new Q(...t.auraColor)
    };
  }
  let y = new k(h, v);
  y.name = `reaper-fx-${n}`;
  y.frustumCulled = false;
  y.renderOrder = 9;
  return {
    object: y,
    count: a,
    update() {},
    dispose() {
      h.dispose();
      v.dispose();
    }
  };
}
function ll(e, t, n) {
  let r = t * 82;
  let i = new Float32Array(r * 3);
  let a = new Float32Array(r * 3);
  let o = new Float32Array(r * 3);
  let s = new Float32Array(r);
  let c = new Float32Array(r);
  let l = new Float32Array(r);
  let u = new Float32Array(r);
  let d = new Float32Array(r);
  let f = new Float32Array(r);
  let p = [];
  let m = e.surface;
  let h = e.tip.clone().normalize();
  let g = Math.abs(h.y) < 0.9 ? new O(0, 1, 0) : new O(1, 0, 0);
  let _ = new O();
  let v = new O();
  let y = new V();
  let b = new j();
  for (let e = 0; e < t; e++) {
    let n = Math.floor((e + 0.5) / t * Xc) % Xc;
    _.crossVectors(h, g).normalize();
    v.crossVectors(h, _).normalize();
    y.set((Jc(e * 7 + 301) - 0.5) * 1.2, (Jc(e * 7 + 302) - 0.5) * 1.2, (Jc(e * 7 + 303) - 0.5) * 1.2);
    b.makeRotationFromEuler(y);
    _.applyMatrix4(b);
    v.applyMatrix4(b);
    let r = 0.06 + Jc(e * 7 + 304) * 0.06;
    let x = 2 + Jc(e * 7 + 305) * 2;
    let S = Jc(e * 7 + 306);
    for (let t = 0; t <= 40; t++) {
      for (let p = 0; p < 2; p++) {
        let h = e * 82 + t * 2 + p;
        i.set([m.points[n * 3], m.points[n * 3 + 1], m.points[n * 3 + 2]], h * 3);
        a.set([_.x, _.y, _.z], h * 3);
        o.set([v.x, v.y, v.z], h * 3);
        s[h] = t / 40;
        c[h] = p ? 1 : -1;
        l[h] = r;
        u[h] = x;
        d[h] = S;
        f[h] = m.t[n];
      }
      if (t < 40) {
        let n = e * 82 + t * 2;
        p.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
      }
    }
  }
  let x = new fe();
  x.setAttribute(`position`, new q(i.slice(), 3));
  x.setAttribute(`aCenter`, new q(i, 3));
  x.setAttribute(`aE1`, new q(a, 3));
  x.setAttribute(`aE2`, new q(o, 3));
  x.setAttribute(`aU`, new q(s, 1));
  x.setAttribute(`aSide`, new q(c, 1));
  x.setAttribute(`aRadius`, new q(l, 1));
  x.setAttribute(`aSpeed`, new q(u, 1));
  x.setAttribute(`aSeed`, new q(d, 1));
  x.setAttribute(`aT`, new q(f, 1));
  x.setIndex(p);
  let S = sl(al, ol, {
    ...n,
    uStrength: {
      value: 1.6
    }
  });
  let C = new k(x, S);
  C.name = `reaper-fx-rings`;
  C.frustumCulled = false;
  C.renderOrder = 9;
  return {
    object: C,
    count: t,
    update() {},
    dispose() {
      x.dispose();
      S.dispose();
    }
  };
}
function ul(e, t, n, r) {
  let i = new B(1, 0);
  let a = new R({
    color: new Q(0.1, 0.075, 0.055),
    roughness: 0.9,
    metalness: 0,
    flatShading: true,
    emissive: new Q(...t.auraColor),
    emissiveIntensity: 0.15
  });
  let o = new Ce(i, a, n);
  o.name = `reaper-fx-rocks`;
  o.frustumCulled = false;
  let s = e.surface;
  let c = new Float32Array(n * 3);
  let l = new Float32Array(n);
  let u = new Float32Array(n);
  let d = new Float32Array(n * 3);
  let f = new Float32Array(n * 3);
  let p = new Float32Array(n * 3);
  for (let e = 0; e < n; e++) {
    let t = Math.floor((e + 0.37) / n * Xc) % Xc;
    let r = 0.035 + Jc(e * 9 + 501) * 0.035;
    for (let n = 0; n < 3; n++) {
      c[e * 3 + n] = s.points[t * 3 + n] + s.normals[t * 3 + n] * r;
    }
    l[e] = s.t[t];
    u[e] = Jc(e * 9 + 502) * Math.PI * 2;
    let i = 0.011 + Jc(e * 9 + 503) * 0.013;
    for (let t = 0; t < 3; t++) {
      d[e * 3 + t] = Jc(e * 9 + 504 + t) * Math.PI * 2;
      f[e * 3 + t] = (Jc(e * 9 + 507 + t) - 0.5) * 1.6;
      p[e * 3 + t] = i * (0.6 + Jc(e * 9 + 510 + t) * 0.8);
    }
  }
  let m = new j();
  let h = new G();
  let g = new V();
  let _ = new O();
  let v = new O();
  return {
    object: o,
    count: n,
    update(e, t, i) {
      for (let a = 0; a < n; a++) {
        let n = Math.abs(l[a] - r.uGrip.value);
        let s = Wc((t.aura * 0.9 - n) / 0.18);
        let y = t.wave >= 0 ? Math.exp(-(((l[a] - t.wave) / 0.12) ** 2)) : 0;
        let b = Math.sin(e * 1.3 * (1 + t.surge) + u[a]) * 0.012 + y * 0.02;
        _.set(c[a * 3], c[a * 3 + 1], c[a * 3 + 2]).addScaledVector(i, b);
        g.set(d[a * 3] + f[a * 3] * e * (1 + t.surge * 2), d[a * 3 + 1] + f[a * 3 + 1] * e, d[a * 3 + 2] + f[a * 3 + 2] * e);
        h.setFromEuler(g);
        v.set(p[a * 3], p[a * 3 + 1], p[a * 3 + 2]).multiplyScalar(s);
        o.setMatrixAt(a, m.compose(_, h, v));
      }
      o.instanceMatrix.needsUpdate = true;
      a.emissiveIntensity = 0.15 + t.surge * 0.6;
    },
    dispose() {
      i.dispose();
      a.dispose();
      o.dispose();
    }
  };
}
var dl = {
  lifeMs: 210,
  minStepMs: 4,
  samples: 48,
  speedMin: 3,
  speedFull: 11,
  maxJumpM: 0.6,
  maxLengthM: 1.1,
  peak: 1.7,
  windowMs: [40, 1100]
};
var fl = {
  count: 28,
  lifeMs: [300, 650],
  sizeM: 0.042,
  peak: 2.6,
  motion: {
    wisps: {
      speed: [0.3, 0.8],
      upBias: 0.3,
      gravity: -0.4,
      drag: 4,
      ring: false
    },
    flames: {
      speed: [0.6, 1.8],
      upBias: 0.45,
      gravity: 2.6,
      drag: 3,
      ring: false
    },
    drips: {
      speed: [0.8, 1.9],
      upBias: 0.55,
      gravity: 6,
      drag: 1.5,
      ring: false
    },
    rocks: {
      speed: [0.5, 1.4],
      upBias: 0.35,
      gravity: 9,
      drag: 1,
      ring: false
    },
    rings: {
      speed: [1.2, 2.4],
      upBias: 0,
      gravity: 0,
      drag: 5,
      ring: true
    }
  }
};
var pl = {
  high: {
    flames: 76,
    drips: 14,
    dust: 40,
    rocks: 11,
    rings: 8,
    wisps: 0
  },
  low: {
    flames: 30,
    drips: 8,
    dust: 18,
    rocks: 6,
    rings: 5,
    wisps: 0
  }
};
function ml(e, t) {
  let n = Zc(e);
  if (!n) {
    return null;
  }
  let r = t.theme;
  let i = zc[r];
  let a = t.low ? pl.low : pl.high;
  let o = new K();
  o.name = `reaper-knife-fx`;
  o.visible = false;
  let s = new K();
  s.name = `reaper-knife-fx-bone`;
  s.matrixAutoUpdate = false;
  o.add(s);
  let c = n.body.material;
  let l = n.crystal.material;
  let u = c.clone();
  let d = l.clone();
  let f = d.emissiveMap;
  if (f) {
    f.colorSpace = ``;
    f.wrapS = f.wrapT = E;
    f.needsUpdate = true;
  }
  let p = {
    uGrip: {
      value: n.grip
    },
    uReveal: {
      value: 10
    },
    uEdgeWidth: {
      value: Vc.edge
    },
    uEdgeColor: {
      value: new Q()
    },
    uEdgeStrength: {
      value: 0
    }
  };
  let m = {
    uTime: {
      value: 0
    },
    uRamp: {
      value: tl(i)
    },
    uGlow: {
      value: i.glow
    },
    uContrast: {
      value: i.contrast
    },
    uEmitPow: {
      value: i.emitPow
    },
    uSoft: {
      value: i.soft
    },
    uRate: {
      value: i.rate
    },
    uPan: {
      value: new A()
    },
    uFlowStrength: {
      value: i.flowStrength
    },
    uTile: {
      value: i.tile
    },
    uPulse: {
      value: 1
    },
    uRim: {
      value: i.rim
    },
    uRimColor: {
      value: new Q()
    }
  };
  u.onBeforeCompile = e => $c(e, p);
  u.customProgramCacheKey = () => `valofy-reaper-body`;
  d.onBeforeCompile = e => {
    $c(e, p);
    el(e, m);
  };
  d.customProgramCacheKey = () => `valofy-reaper-crystal`;
  let h = c.color.clone();
  let g = c.roughness;
  let _ = u.emissiveMap;
  n.body.material = u;
  n.crystal.material = d;
  let v = {
    uTime: {
      value: 0
    },
    uGrip: {
      value: n.grip
    },
    uGate: {
      value: 1
    },
    uWave: {
      value: -1
    },
    uSurge: {
      value: 0
    },
    uColor: {
      value: new Q()
    },
    uHot: {
      value: new Q()
    },
    uStrength: {
      value: 1.6
    }
  };
  let y = [];
  let b = () => {
    i = zc[r];
    tl(i, m.uRamp.value);
    m.uGlow.value = i.glow;
    m.uContrast.value = i.contrast;
    m.uEmitPow.value = i.emitPow;
    m.uSoft.value = i.soft;
    m.uRate.value = i.rate;
    m.uPan.value.set(i.pan[0], i.pan[1]);
    m.uFlowStrength.value = i.flowStrength;
    m.uTile.value = i.tile;
    m.uRim.value = i.rim;
    m.uRimColor.value.setRGB(...i.rimColor);
    d.color.setRGB(...i.crystalTint);
    d.roughness = i.crystalRoughness;
    u.color.copy(h).multiply(new Q(...i.bodyTint));
    u.roughness = i.bodyRoughness ?? g;
    if (i.bodyRoughness === null) {
      u.roughnessMap = c.roughnessMap;
    } else {
      u.roughnessMap = null;
    }
    u.emissive.setRGB(...i.crack);
    u.emissiveMap = _;
    u.needsUpdate = true;
    p.uEdgeColor.value.setRGB(...i.edge);
    v.uColor.value.setRGB(...i.auraColor);
    v.uHot.value.setRGB(...i.auraHot);
    for (let e of y) {
      e.object.removeFromParent();
      e.dispose();
    }
    y = [];
    if (i.aura === `flames`) {
      y.push(cl(n, i, `flames`, a.flames, v));
    } else if (i.aura === `drips`) {
      y.push(cl(n, i, `drips`, a.drips, v));
    } else if (i.aura === `rocks`) {
      y.push(ul(n, i, a.rocks, v), cl(n, i, `dust`, a.dust, v));
    } else if (i.aura === `rings`) {
      y.push(ll(n, a.rings, v));
    }
    for (let e of y) {
      s.add(e.object);
    }
  };
  b();
  let x = dl;
  let S = x.samples + 1;
  let w = new Float32Array(S * 2 * 3);
  let T = new Float32Array(S * 2 * 3);
  let D = [];
  for (let e = 0; e < S - 1; e++) {
    let t = e * 2;
    D.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
  }
  let M = new fe();
  let N = new q(w, 3).setUsage(F);
  let P = new q(T, 3).setUsage(F);
  M.setAttribute(`position`, N);
  M.setAttribute(`color`, P);
  M.setIndex(D);
  let L = new ee({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: 2,
    side: 2,
    toneMapped: false
  });
  let R = new k(M, L);
  R.name = `reaper-knife-fx-trail`;
  R.frustumCulled = false;
  R.visible = false;
  R.renderOrder = 10;
  o.add(R);
  let z = new yc(x.samples);
  let B = fl;
  let V = new Float32Array(B.count * 3);
  let te = new Float32Array(B.count * 3);
  let H = new Float32Array(B.count * 3);
  let ne = new Float32Array(B.count * 3);
  let re = new Float32Array(B.count);
  let U = new Float32Array(B.count);
  let W = new fe();
  let G = new q(V, 3).setUsage(F);
  let ie = new q(te, 3).setUsage(F);
  W.setAttribute(`position`, G);
  W.setAttribute(`color`, ie);
  let ae = new I({
    size: B.sizeM,
    sizeAttenuation: true,
    map: t.glow ?? null,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: 2,
    toneMapped: false
  });
  let oe = new Te(W, ae);
  oe.name = `reaper-knife-fx-impact`;
  oe.frustumCulled = false;
  oe.visible = false;
  oe.renderOrder = 11;
  o.add(oe);
  let se = -Infinity;
  let ce = 0;
  let le = false;
  let ue = 0;
  let de = () => {
    ce++;
    let e = B.motion[i.aura];
    for (let t = 0; t < B.count; t++) {
      let n = e => Jc(ce * 997 + t * 13 + e);
      let r = 0.05 + n(1) * 0.6;
      H[t * 3] = Y.x + (be.x - Y.x) * r;
      H[t * 3 + 1] = Y.y + (be.y - Y.y) * r;
      H[t * 3 + 2] = Y.z + (be.z - Y.z) * r;
      let i = n(2) * Math.PI * 2;
      let a = e.ring ? (n(3) - 0.5) * 0.25 : e.upBias + (1 - e.upBias) * (n(3) * 2 - 1);
      let o = Math.sqrt(Math.max(0, 1 - a * a));
      ne[t * 3] = Math.cos(i) * o;
      ne[t * 3 + 1] = a;
      ne[t * 3 + 2] = Math.sin(i) * o;
      re[t] = e.speed[0] + (e.speed[1] - e.speed[0]) * n(4);
      U[t] = B.lifeMs[0] + (B.lifeMs[1] - B.lifeMs[0]) * n(5);
    }
  };
  let pe = (e, t) => {
    if (le) {
      le = false;
      if (!t) {
        de();
        se = e;
      }
    }
    let n = e - se;
    if (!(n >= 0) || n > B.lifeMs[1]) {
      oe.visible = false;
      ue = 0;
      return;
    }
    let r = B.motion[i.aura];
    let a = i.auraHot;
    let o = i.aura === `wisps` ? i.rimColor : i.auraColor;
    let s = 0;
    for (let e = 0; e < B.count; e++) {
      let t = e * 3;
      let i = 1 - n / U[e];
      if (i <= 0) {
        te[t] = te[t + 1] = te[t + 2] = 0;
        continue;
      }
      let c = n / 1000;
      let l = r.drag > 0 ? (1 - Math.exp(-r.drag * c)) / r.drag : c;
      let u = re[e] * l;
      V[t] = H[t] + ne[t] * u;
      V[t + 1] = H[t + 1] + ne[t + 1] * u - r.gravity * 0.5 * c * c;
      V[t + 2] = H[t + 2] + ne[t + 2] * u;
      let d = B.peak * i * Math.sqrt(i);
      for (let e = 0; e < 3; e++) {
        te[t + e] = d * (o[e] + (a[e] - o[e]) * i * i);
      }
      s++;
    }
    ue = s;
    oe.visible = s > 0;
    if (s > 0) {
      G.needsUpdate = true;
      ie.needsUpdate = true;
    }
  };
  let me = {
    reveal: 1,
    aura: 1,
    wave: -1,
    surge: 0
  };
  let he = 0;
  let J = -2;
  let ge = null;
  let _e = -1;
  let ve = 0;
  let ye = 1;
  let Y = new O();
  let be = new O();
  let xe = new O();
  let Se = new j();
  let Ce = () => {
    n.bone.updateWorldMatrix(true, false);
    s.matrix.copy(n.bone.matrixWorld);
    if (o.parent && o.parent.parent) {
      o.parent.updateWorldMatrix(true, false);
      s.matrix.premultiply(Se.copy(o.parent.matrixWorld).invert());
    }
    s.matrixWorldNeedsUpdate = true;
    Se.extractRotation(n.bone.matrixWorld).invert();
    xe.set(0, 1, 0).applyMatrix4(Se).normalize();
    Y.copy(n.tip).applyMatrix4(s.matrix);
    be.copy(n.inner).applyMatrix4(s.matrix);
  };
  let we = () => {
    z.reset();
    R.visible = false;
    ve = 0;
  };
  let Ee = (e, t) => {
    let n = e.attack;
    let r = e.attackElapsedMs;
    if (e.reducedMotion || !n || n === `equip` || r < 0) {
      we();
      ge = n;
      _e = r;
      return;
    }
    if (!t || n !== ge || r < _e) {
      z.reset();
    }
    ge = n;
    _e = r;
    if (r > x.windowMs[1] + x.lifeMs) {
      we();
      return;
    }
    let a = r >= x.windowMs[0] && r <= x.windowMs[1];
    if (a && r - z.lastTime() >= x.minStepMs) {
      let e = 0;
      if (z.count > 0) {
        let t = z.head * 3;
        let n = (r - z.times[z.head]) / 1000;
        let i = Math.hypot(Y.x - z.tip[t], Y.y - z.tip[t + 1], Y.z - z.tip[t + 2]);
        if (i > x.maxJumpM) {
          z.reset();
        } else if (n > 0) {
          e = i / n;
        }
      }
      z.push(r, Y, be, e);
    }
    let o = i.trailHead;
    let s = i.trailTail;
    let c = -1;
    let l = 0;
    let u = 0;
    for (let e = 0; e < S; e++) {
      let t;
      let n;
      let i;
      let d;
      let f;
      let p;
      let m = 0;
      let h = 0;
      if (e === 0) {
        t = Y.x;
        n = Y.y;
        i = Y.z;
        d = be.x;
        f = be.y;
        p = be.z;
        m = z.count > 0 && a ? vc(z.speed[z.head], x.speedMin, x.speedFull) : 0;
      } else if (e - 1 < z.count && (h = r - z.times[z.slot(e - 1)]) < x.lifeMs) {
        let r = z.slot(e - 1);
        let a = r * 3;
        t = z.tip[a];
        n = z.tip[a + 1];
        i = z.tip[a + 2];
        d = z.inner[a];
        f = z.inner[a + 1];
        p = z.inner[a + 2];
        let o = 1 - h / x.lifeMs;
        m = vc(z.speed[r], x.speedMin, x.speedFull) * o ** 1.6;
      } else {
        let e = c >= 0 ? c : 0;
        t = w[e * 3];
        n = w[e * 3 + 1];
        i = w[e * 3 + 2];
        d = w[e * 3 + 3];
        f = w[e * 3 + 4];
        p = w[e * 3 + 5];
        m = -1;
      }
      if (e > 0 && c >= 0) {
        l += Math.hypot(t - w[c * 3], n - w[c * 3 + 1], i - w[c * 3 + 2]);
      }
      if (m > 0) {
        let e = 1 - l / x.maxLengthM;
        m *= e > 0 ? e : 0;
      }
      let g = e * 2;
      w[g * 3] = t;
      w[g * 3 + 1] = n;
      w[g * 3 + 2] = i;
      w[g * 3 + 3] = d;
      w[g * 3 + 4] = f;
      w[g * 3 + 5] = p;
      if (m < 0) {
        T.fill(0, g * 3, g * 3 + 6);
        continue;
      }
      c = g;
      if (e > 0 && m > 0.002) {
        u++;
      }
      let _ = m * x.peak;
      for (let e = 0; e < 3; e++) {
        T[g * 3 + e] = _ * (s[e] + (o[e] - s[e]) * m);
        T[g * 3 + 3 + e] = T[g * 3 + e] * 0.2;
      }
    }
    ve = u;
    R.visible = u > 0;
    if (R.visible) {
      N.needsUpdate = true;
      P.needsUpdate = true;
    }
  };
  let De = () => {
    for (let e of y) {
      e.dispose();
    }
    y = [];
    M.dispose();
    L.dispose();
    W.dispose();
    ae.dispose();
    m.uRamp.value.dispose();
    u.dispose();
    d.dispose();
  };
  let Oe = null;
  let ke = 1;
  let X = {
    bodyFrom: new Q(),
    bodyTo: new Q(),
    crystalFrom: new Q(),
    crystalTo: new Q(),
    active: false
  };
  return {
    object: o,
    begin() {
      he++;
      o.visible = false;
    },
    update(e) {
      let t = J === he - 1;
      J = he;
      o.visible = true;
      let n = (e.timeMs ?? 0) / 1000;
      qc(e, me);
      ke = 1;
      if (Oe) {
        if (e.reducedMotion) {
          r = Oe.to;
          b();
          Oe = null;
          X.active = false;
        } else {
          let t = _t((e.timeMs ?? 0) - Oe.at);
          if (t.swapped && !Oe.swapped) {
            X.bodyFrom.copy(u.color);
            X.crystalFrom.copy(d.color);
            Oe.swapped = true;
            r = Oe.to;
            b();
            le = true;
            X.bodyTo.copy(u.color);
            X.crystalTo.copy(d.color);
            X.active = true;
          }
          if (X.active) {
            let t = Math.min(1, ((e.timeMs ?? 0) - Oe.at - vt.outMs) / vt.inMs);
            let n = t * t * (3 - t * 2);
            u.color.lerpColors(X.bodyFrom, X.bodyTo, n);
            d.color.lerpColors(X.crystalFrom, X.crystalTo, n);
            if (t >= 1) {
              X.active = false;
            }
          }
          me.aura = Math.min(me.aura, t.aura);
          if (t.wave >= 0) {
            me.wave = t.wave;
          }
          ke = t.glow;
          if (t.done) {
            Oe = null;
          }
        }
      }
      Ce();
      let a = i.pulse;
      let s = e.reducedMotion ? 0 : Math.sin(Math.PI * 2 * a.hz[0] * n) + (a.hz[1] > 0 ? Math.sin(Math.PI * 2 * a.hz[1] * n) * 0.67 : 0);
      ye = 1 + a.amount * s;
      m.uTime.value = e.reducedMotion ? 0 : n;
      m.uPulse.value = ye;
      m.uGlow.value = i.glow * (1 + me.surge * 1.3) * ke;
      let c = i.crackBase + i.crackSwing * (e.reducedMotion ? 0 : 0.5 + Math.sin(Math.PI * 2 * i.crackHz * n + Math.sin(n * 2.1) * 1.3) * 0.5);
      u.emissiveIntensity = (c + me.surge * 2.5) * ke;
      p.uReveal.value = me.reveal >= 1 ? 10 : me.reveal * Vc.radius;
      p.uEdgeStrength.value = me.reveal >= 1 ? 0 : 6;
      v.uTime.value = e.reducedMotion ? 0 : n;
      v.uGate.value = me.aura;
      v.uWave.value = me.wave;
      v.uSurge.value = me.surge;
      for (let e of y) {
        e.update(n, me, xe);
      }
      Ee(e, t);
      pe(e.timeMs ?? 0, e.reducedMotion);
    },
    impact() {
      le = true;
    },
    showForCompile() {
      o.visible = true;
      R.visible = true;
      oe.visible = true;
    },
    endCompile() {
      o.visible = false;
      R.visible = false;
      oe.visible = false;
    },
    state: () => ({
      pulse: ye,
      trailSegments: R.visible && o.visible ? ve : 0,
      sparksAlive: o.visible ? ue + (me.aura > 0 ? y.reduce((e, t) => e + t.count, 0) : 0) : 0,
      blades: 1,
      glowMaterials: 2
    }),
    setTheme(e) {
      Oe = null;
      X.active = false;
      if (e !== r) {
        r = e;
        b();
      }
    },
    theme: () => Oe?.to ?? r,
    cycleTheme(e) {
      let t = Oe?.to ?? r;
      let n = C[(C.indexOf(t) + 1) % C.length];
      if (Oe && !Oe.swapped) {
        Oe.to = n;
      } else {
        X.active &&= (u.color.copy(X.bodyTo), d.color.copy(X.crystalTo), false);
        Oe = {
          at: e,
          to: n,
          swapped: false
        };
      }
      return n;
    },
    dispose() {
      n.body.material = c;
      n.crystal.material = l;
      o.removeFromParent();
      De();
    }
  };
}
var hl = Object.freeze({
  glowBoost: 1.65,
  pulse: {
    periodMs: 1800,
    low: 0.85,
    high: 1.3,
    boostPeak: 1.85,
    boostMs: 320,
    reducedLift: 1.08
  },
  sparks: {
    count: 32,
    windowMs: 220,
    lifeMs: [240, 460],
    speed: [0.35, 1.05],
    gravity: 2.2,
    drag: 3.2,
    sizeM: 0.02,
    peak: 1.6
  }
});
function gl(e, t, n) {
  let r = hl.pulse;
  if (n) {
    return r.reducedLift;
  }
  let i = 0.5 - Math.cos(Math.PI * 2 * Math.max(0, e) / r.periodMs) * 0.5;
  let a = r.low + (r.high - r.low) * i;
  if (t >= 0 && t < r.boostMs) {
    let e = 1 - t / r.boostMs;
    return Math.max(a, a + (r.boostPeak - a) * e * e);
  }
  return a;
}
function _l(e) {
  let t = [];
  e.traverse(e => {
    let n = e;
    if (n.isMesh) {
      for (let e of Array.isArray(n.material) ? n.material : [n.material]) {
        let n = e;
        if (!!n && !!n.emissive && !t.includes(n)) {
          if (n.emissiveIntensity > 0 && (n.emissiveMap || n.emissive.r + n.emissive.g + n.emissive.b > 0)) {
            t.push(n);
          }
        }
      }
    }
  });
  return t;
}
function vl(e) {
  let t = Math.imul(e ^ -1640531527, 2246822507);
  t ^= t >>> 13;
  t = Math.imul(t, 3266489909);
  t ^= t >>> 16;
  return (t >>> 0) / 4294967296;
}
function yl(e, t, n) {
  let r = _l(e);
  let i = t.filter(e => e !== null);
  if (r.length === 0 && i.length === 0) {
    return null;
  }
  let a = r.map(e => {
    let t = e.userData;
    if (t.valofyRestEmissive === undefined) {
      t.valofyRestEmissive = e.emissiveIntensity;
    }
    return t.valofyRestEmissive;
  });
  let o = a.map(e => e * hl.glowBoost);
  for (let e = 0; e < r.length; e += 1) {
    r[e].emissiveIntensity = o[e];
  }
  let s = new K();
  s.name = `jett-blade-1p-fx`;
  s.visible = false;
  let c = new Q(ks);
  let l = c.r;
  let u = c.g;
  let d = c.b;
  let f = hl.sparks;
  let p = i.length > 0 ? f.count : 0;
  let m = new Float32Array(p);
  let h = new Float32Array(p);
  let g = new Float32Array(p);
  let _ = new Float32Array(p * 3);
  let v = new Float32Array(p * 3);
  let y = new Float32Array(p * 3);
  let b = new Uint8Array(p);
  for (let e = 0; e < p; e += 1) {
    m[e] = f.windowMs * vl(e * 11 + 1);
    h[e] = f.lifeMs[0] + (f.lifeMs[1] - f.lifeMs[0]) * vl(e * 11 + 2);
    g[e] = f.speed[0] + (f.speed[1] - f.speed[0]) * vl(e * 11 + 3);
    _[e * 3] = (vl(e * 11 + 4) - 0.5) * 0.45;
    _[e * 3 + 1] = (vl(e * 11 + 5) - 0.65) * 0.45;
    _[e * 3 + 2] = (vl(e * 11 + 6) - 0.35) * 0.4;
  }
  let x = new Float32Array(Math.max(1, p) * 3);
  let S = new Float32Array(Math.max(1, p) * 3);
  let C = new fe();
  let w = new q(x, 3).setUsage(F);
  let T = new q(S, 3).setUsage(F);
  C.setAttribute(`position`, w);
  C.setAttribute(`color`, T);
  let E = new I({
    size: f.sizeM,
    sizeAttenuation: true,
    map: n,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: 2,
    toneMapped: false
  });
  let D = new Te(C, E);
  D.name = `jett-blade-1p-sparks`;
  D.frustumCulled = false;
  D.visible = false;
  D.renderOrder = 11;
  if (p > 0) {
    s.add(D);
  }
  let k = 1;
  let A = 0;
  let j = 0;
  let M = -1;
  let N = -1;
  let P = new O();
  let L = new O();
  let R = e => {
    if (e !== k) {
      k = e;
      for (let t = 0; t < r.length; t += 1) {
        r[t].emissiveIntensity = o[t] * e;
      }
    }
  };
  let z = () => {
    b.fill(0);
    D.visible = false;
    A = 0;
  };
  let ee = e => {
    if (p === 0 || e.reducedMotion || M < 0) {
      z();
      return;
    }
    let n = e.elapsedMs - M;
    if (n < 0 || n > f.windowMs + f.lifeMs[1]) {
      D.visible = false;
      A = 0;
      return;
    }
    let r = t.filter(e => e !== null && e.visible);
    if (r.length === 0) {
      D.visible = false;
      A = 0;
      return;
    }
    let i = 0;
    for (let e = 0; e < p; e += 1) {
      let t = n - m[e];
      let a = e * 3;
      if (t < 0 || b[e] === 2) {
        S[a] = S[a + 1] = S[a + 2] = 0;
        continue;
      }
      if (b[e] === 0) {
        if (t >= h[e]) {
          b[e] = 2;
          S[a] = S[a + 1] = S[a + 2] = 0;
          continue;
        }
        let n = r[e % r.length];
        n.updateWorldMatrix(true, false);
        n.getWorldPosition(P);
        y[a] = P.x;
        y[a + 1] = P.y;
        y[a + 2] = P.z;
        let i = Math.hypot(P.x, P.y) || 1;
        let o = P.x / i + _[a] * 0.45;
        let s = P.y / i * 0.7 + _[a + 1] * 0.45;
        let c = -0.35 + _[a + 2] * 0.45;
        let l = Math.hypot(o, s, c) || 1;
        v[a] = o / l;
        v[a + 1] = s / l;
        v[a + 2] = c / l;
        b[e] = 1;
      }
      if (t >= h[e]) {
        b[e] = 2;
        S[a] = S[a + 1] = S[a + 2] = 0;
        continue;
      }
      bc(y, a, v, g[e], t / 1000, f.drag, f.gravity, 1, L);
      x[a] = L.x;
      x[a + 1] = L.y;
      x[a + 2] = L.z;
      let o = 1 - t / h[e];
      let s = f.peak * o * Math.sqrt(o);
      let c = o * 0.35 * o;
      S[a] = s * (l + (1 - l) * c);
      S[a + 1] = s * (u * (0.42 + o * 0.58) + (1 - u) * c);
      S[a + 2] = s * (d * (0.3 + o * 0.7) + (1 - d) * c * 0.4);
      i += 1;
    }
    A = i;
    D.visible = i > 0;
    if (i > 0) {
      w.needsUpdate = true;
      T.needsUpdate = true;
    }
  };
  return {
    object: s,
    begin() {
      s.visible = false;
    },
    update(e) {
      s.visible = true;
      if (e.trigger <= 0 || e.elapsedMs < N) {
        j = e.trigger;
        M = -1;
        z();
      } else if (e.trigger > j) {
        j = e.trigger;
        M = e.elapsedMs;
        b.fill(0);
      }
      N = e.elapsedMs;
      let t = M >= 0 ? e.elapsedMs - M : -1;
      R(r.length > 0 ? gl(e.elapsedMs, t, e.reducedMotion) : 1);
      ee(e);
    },
    showForCompile() {
      s.visible = true;
      D.visible = p > 0;
    },
    endCompile() {
      s.visible = false;
      D.visible = false;
    },
    state: () => ({
      pulse: k,
      sparksAlive: D.visible && s.visible ? A : 0,
      glowMaterials: r.length
    }),
    dispose() {
      R(1);
      for (let e = 0; e < r.length; e += 1) {
        r[e].emissiveIntensity = a[e];
      }
      s.removeFromParent();
      C.dispose();
      E.dispose();
    }
  };
}
var bl = e => typeof e == `object` && !!e && !Array.isArray(e);
function xl(e, t) {
  if (!bl(e) || typeof e.idle != `string` || !t(e.idle) || !bl(e.after)) {
    return null;
  }
  let n = typeof e.idleLoop == `string` && t(e.idleLoop) ? e.idleLoop : null;
  let r = {};
  for (let [t, n] of Object.entries(e.after)) {
    if (n === 0 || n === 1) {
      r[t] = n;
    }
  }
  let i = {};
  if (bl(e.leadIn)) {
    for (let [n, r] of Object.entries(e.leadIn)) {
      if (typeof r == `string` && t(r)) {
        i[n] = r;
      }
    }
  }
  return {
    idle: e.idle,
    idleLoop: n,
    after: r,
    leadIn: i
  };
}
var Sl = () => ({
  grip: 0,
  clip: null,
  clipTimeS: -1,
  lead: null,
  inspectLead: null
});
function Cl(e) {
  e.grip = 0;
  e.clip = null;
  e.clipTimeS = -1;
  e.lead = null;
  e.inspectLead = null;
}
function wl(e, t, n) {
  let r = e.after[n];
  if (r === undefined) {
    return null;
  }
  let i = r === t.grip ? null : e.leadIn[n] ?? null;
  t.grip = r;
  return i;
}
function Tl(e, t, n, r, i) {
  if (!i) {
    if (n === t.clip) {
      t.clip = null;
    }
    return;
  }
  if (n !== t.clip || r < t.clipTimeS) {
    t.lead = wl(e, t, n);
  }
  t.clip = n;
  t.clipTimeS = r;
}
var El = `Gun_Reflex`;
var Dl = 0.9;
function Ol(e, t) {
  e.material.opacity = t;
  if (e.baked) {
    e.material.color.setScalar(t);
  }
}
function kl(e, t) {
  let n = e.getObjectByName(`Reflex`) ?? e;
  let r = [];
  n.traverse(e => {
    if (!e.isMesh || !e.name.startsWith(`ReflexFrame_Mesh`)) {
      return;
    }
    let t = e;
    let n = Array.isArray(t.material) ? t.material[0] : t.material;
    let i = n.map ?? null;
    let a = i ? new Q(0, 0, 0) : n.emissive ? n.emissive.clone() : new Q(1, 0.52, 0.02);
    let o = i ?? n.emissiveMap ?? null;
    let s = new ee({
      color: a,
      map: o,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: 2,
      toneMapped: false
    });
    if (i) {
      s.blending = 5;
      s.blendEquation = 100;
      s.blendSrc = 201;
      s.blendDst = 205;
      s.blendSrcAlpha = 201;
      s.blendDstAlpha = 205;
    } else {
      s.blending = 2;
    }
    s.name = `ReflexFrame`;
    n.dispose();
    t.material = s;
    t.renderOrder = 10;
    t.frustumCulled = false;
    t.visible = false;
    let c = Nl(t, o);
    if (c) {
      t.userData[Al] = c;
    }
    r.push({
      mesh: t,
      material: s,
      baked: i !== null
    });
  });
  return {
    root: n,
    open: t.find(e => e.name === `open`) ?? null,
    close: t.find(e => e.name === `close`) ?? null,
    frame: r[0]?.mesh ?? null,
    frameMaterial: r[0]?.material ?? null,
    frames: r,
    adsArms: t.find(e => e.name === `ads`) ?? null,
    adsGun: t.find(e => e.name === `adsGun`) ?? null
  };
}
var Al = `reflexOutline`;
var jl = 0.2;
function Ml(e, t, n, r) {
  let i = e.getAttribute(`position`);
  let a = e.getAttribute(`uv`);
  if (!i || !a || !(n > 0) || !(r > 0)) {
    return null;
  }
  let o = 0;
  for (let e = 0; e < t.length; e += 4) {
    let n = Math.max(t[e], t[e + 1], t[e + 2]);
    if (n > o) {
      o = n;
    }
  }
  if (o === 0) {
    return null;
  }
  let s = o * jl;
  let c = e.getIndex();
  let l = c ? c.count : i.count;
  let u = Math.floor(l / 3);
  if (u === 0) {
    return null;
  }
  let d = Math.max(2, Math.min(128, Math.ceil(128 / Math.sqrt(u / 2))));
  let f = e => c ? c.getX(e) : e;
  let p = [];
  let m = e => e - Math.floor(e);
  for (let e = 0; e < u; e++) {
    let o = f(e * 3);
    let c = f(e * 3 + 1);
    let l = f(e * 3 + 2);
    for (let e = 0; e <= d; e++) {
      for (let u = 0; u <= d - e; u++) {
        let f = e / d;
        let h = u / d;
        let g = 1 - f - h;
        let _ = m(a.getX(o) * g + a.getX(c) * f + a.getX(l) * h);
        let v = m(a.getY(o) * g + a.getY(c) * f + a.getY(l) * h);
        let y = Math.min(n - 1, Math.floor(_ * n));
        let b = (Math.min(r - 1, Math.floor(v * r)) * n + y) * 4;
        if (!(Math.max(t[b], t[b + 1], t[b + 2]) < s)) {
          for (let e = 0; e < 3; e++) {
            p.push(i.getComponent(o, e) * g + i.getComponent(c, e) * f + i.getComponent(l, e) * h);
          }
        }
      }
    }
  }
  if (p.length > 0) {
    return new Float32Array(p);
  } else {
    return null;
  }
}
function Nl(e, t) {
  let n = t?.image;
  if (!n || !(n.width > 0) || !(n.height > 0)) {
    return null;
  }
  try {
    let t = st(n.width, n.height);
    let r = ct(t);
    if (r) {
      r.drawImage(n, 0, 0);
      return Ml(e.geometry, r.getImageData(0, 0, n.width, n.height).data, n.width, n.height);
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
var Pl = new Set();
async function Fl(e, t) {
  let n = c(e);
  if (n === null || Pl.has(n.file)) {
    return null;
  }
  try {
    let e = await b(u(n), {
      bytes: n.bytes,
      sha256: n.sha256
    }, t, {
      label: `viewmodel`
    });
    let r = await new Ve().parseAsync(e, ``);
    return kl(r.scene, r.animations);
  } catch {
    if (!t.aborted) {
      Pl.add(n.file);
    }
    return null;
  }
}
function Il(e) {
  let t = (e - 0.5) / 0.5;
  if (t <= 0) {
    return 0;
  } else if (t >= 1) {
    return 1;
  } else {
    return t * t * (3 - t * 2);
  }
}
var Ll = {
  riseMs: 30,
  fallMs: 180
};
function Rl(e, t) {
  if (t || !(e >= 0)) {
    return 0;
  }
  let {
    riseMs: n,
    fallMs: r
  } = Ll;
  if (e < n) {
    return e / n;
  }
  let i = (e - n) / r;
  if (i >= 1) {
    return 0;
  }
  let a = 1 - i;
  return a * a * (3 - a * 2);
}
function zl(e) {
  let t = new Set();
  let n = [];
  e.traverse(e => {
    let r = e;
    if (r.isMesh) {
      for (let e of Array.isArray(r.material) ? r.material : [r.material]) {
        if (!e || t.has(e)) {
          continue;
        }
        t.add(e);
        let r = e.userData?.valofyFirePulse;
        let i = e;
        if (typeof r == `number` && r > 0 && typeof i.emissiveIntensity == `number`) {
          n.push({
            material: i,
            gain: r,
            base: i.emissiveIntensity
          });
        }
      }
    }
  });
  return n;
}
function Bl(e, t) {
  for (let n of e) {
    n.material.emissiveIntensity = n.base * (1 + n.gain * t);
  }
}
async function Vl(e, t, n) {
  let r = await Hl(l(e), e, t, n);
  if (c(e.id) === null) {
    return r;
  }
  let i = false;
  let a = new AbortController();
  let o = () => a.abort();
  let s = {
    root: r.root,
    clips: r.clips,
    dispose() {
      i = true;
      t.removeEventListener(`abort`, o);
      a.abort();
      r.dispose();
    }
  };
  t.addEventListener(`abort`, o, {
    once: true
  });
  Fl(e.id, a.signal).then(e => {
    if (e === null) {
      return;
    }
    let t = i ? null : s.root.getObjectByName(El);
    if (!t) {
      Ie(e.root);
      return;
    }
    t.add(e.root);
    s.reflex = e;
  });
  return s;
}
async function Hl(e, t, n, r = {}) {
  let i = yt(r.arms);
  try {
    let r = await b(e, t, n, {
      label: `viewmodel`
    });
    let a = await new Ve().parseAsync(r, ``);
    let o = null;
    try {
      o = await i.attach(a.scene, n);
    } catch (e) {
      Ie(a.scene);
      throw e;
    }
    let s = false;
    let c = {
      root: a.scene,
      clips: a.animations,
      dispose() {
        if (!s) {
          s = true;
          o?.detach();
          Ie(a.scene);
        }
      }
    };
    if (n.aborted) {
      c.dispose();
      n.throwIfAborted();
    }
    return c;
  } finally {
    i.end();
  }
}
var Ul = [`reload`, `equip`, `fire`];
var Wl = 0.2;
var Gl = 67.4;
var Kl = Object.freeze({
  x: -0.06,
  y: 0.03,
  z: 0,
  pitchDeg: 0
});
function ql(e) {
  let t = 0;
  for (let n of e) {
    if (n.clip === `crouchIn`) {
      t += n.weight;
    }
  }
  if (t >= 1) {
    return 0;
  } else if (t <= 0) {
    return 1;
  } else {
    return 1 - t;
  }
}
function Jl() {
  return Kl;
}
var Yl = 0.6;
var Xl = 0.45;
var Zl = 0.03;
var Ql = Object.freeze({
  x: -0.11,
  y: 0.01,
  z: 0.04
});
var $l = Object.freeze({
  x: 0,
  y: -0.006,
  z: 0.1,
  pitchDeg: -0.5
});
function eu() {
  return $l;
}
var tu = 0.85;
function nu(e, t = {
  environment: false
}) {
  let n = t.tone ?? null;
  let r = new ie();
  let i = 70;
  let a = null;
  let o = new ne(tc(i, 16 / 9), 16 / 9, Zl, 10);
  let s = false;
  let c = () => {
    o.fov = tc(s ? Gl : a ?? i, o.aspect);
    o.updateProjectionMatrix();
  };
  let l = e => {
    if (s !== e) {
      s = e;
      c();
    }
  };
  let u = new K();
  let f = e => {
    if (!!e && (e.dropM !== 0 || e.pitchDeg !== 0)) {
      u.position.y -= e.dropM;
      u.rotation.x -= e.pitchDeg * Math.PI / 180;
    }
  };
  let m = new K();
  m.name = `viewmodel-hand`;
  m.add(u);
  let h = null;
  if (t.environment) {
    try {
      let t = new Fe(e);
      let n = new He();
      h = t.fromScene(n, 0.04);
      n.dispose();
      t.dispose();
      r.environment = h.texture;
      r.environmentIntensity = Yl * Xl;
    } catch {
      h = null;
    }
  }
  r.add(m, new ae(14478079, 6707790, h ? 1.8 : 2.2));
  let g = new M(16774632, h ? 2.6 : 3);
  g.position.set(-1, 2, 1);
  r.add(g);
  let b = 1;
  let C = null;
  let w = null;
  let T = null;
  let E = null;
  let D = null;
  let A = `none`;
  let j = () => {
    let e = C?.reflex?.adsArms ?? E;
    if (D && w && D.getClip() !== e) {
      D.stop();
      w.uncacheAction(D.getClip());
    }
    D = w && e ? Ae(w.clipAction(e)) : null;
    if (D) {
      D.enabled = false;
      D.setEffectiveWeight(0);
    }
  };
  let N = null;
  let P = null;
  let F = null;
  let I = null;
  let L = 0;
  let ee = true;
  let B = false;
  let V = false;
  let H = (e, t = e) => {
    if (e === B && t === V) {
      return;
    }
    B = e;
    V = t;
    let n = t ? me() : null;
    v(e, n ? n.bottom : -1, n ? n.top : -1);
  };
  let re = null;
  let U = -1;
  let W = -1;
  let G = NaN;
  let oe = {
    minX: 0,
    maxX: 0,
    minY: 0,
    maxY: 0,
    depth: 0,
    point: new O()
  };
  let ce = e => {
    m.updateMatrixWorld(true);
    let t = oe;
    let n = t.point;
    t.minX = t.minY = Infinity;
    t.maxX = t.maxY = -Infinity;
    let r = 0;
    let i = 0;
    for (let a = 0; a < e.length; a++) {
      let o = e[a].mesh;
      let s = o.userData[Al];
      let c = o.geometry.getAttribute(`position`);
      let l = s ? s.length / 3 : c ? c.count : 0;
      for (let e = 0; e < l; e++) {
        if (s) {
          n.set(s[e * 3], s[e * 3 + 1], s[e * 3 + 2]);
        } else {
          n.fromBufferAttribute(c, e);
        }
        m.worldToLocal(n.applyMatrix4(o.matrixWorld));
        if (!(n.z < -0.0001)) {
          continue;
        }
        let a = n.x / -n.z;
        let l = n.y / -n.z;
        if (a < t.minX) {
          t.minX = a;
        }
        if (a > t.maxX) {
          t.maxX = a;
        }
        if (l < t.minY) {
          t.minY = l;
        }
        if (l > t.maxY) {
          t.maxY = l;
        }
        r += -n.z;
        i++;
      }
    }
    t.depth = i > 0 ? r / i : 0;
    return i > 0;
  };
  let le = (e, t, n) => {
    let r = oe.point;
    for (let i = 0; i < e.length; i++) {
      let a = e[i].mesh;
      if (a.parent) {
        m.worldToLocal(a.getWorldPosition(r));
        r.x += t;
        r.y += n;
        a.position.copy(a.parent.worldToLocal(m.localToWorld(r)));
      }
    }
  };
  let q = 0.03;
  let de = new Float32Array();
  let fe = (e, t) => {
    if (!C) {
      return NaN;
    }
    m.updateMatrixWorld(true);
    let n = oe.point;
    let r = -Infinity;
    C.root.traverse(i => {
      let a = i;
      if (!a.isMesh || !a.geometry) {
        return;
      }
      for (let t = 0; t < e.length; t++) {
        if (e[t].mesh === a) {
          return;
        }
      }
      let o = a.geometry.getAttribute(`position`);
      if (!o) {
        return;
      }
      let s = a.isSkinnedMesh && a.skeleton ? a : null;
      if (de.length < o.count * 2) {
        de = new Float32Array(o.count * 2);
      }
      let c = de;
      for (let e = 0; e < o.count; e++) {
        if (s) {
          s.getVertexPosition(e, n);
        } else {
          n.fromBufferAttribute(o, e);
        }
        m.worldToLocal(n.applyMatrix4(a.matrixWorld));
        let t = n.z < -0.0001;
        c[e * 2] = t ? n.x / -n.z : NaN;
        c[e * 2 + 1] = t ? n.y / -n.z : NaN;
      }
      let l = a.geometry.getIndex();
      let u = l ? l.count : o.count;
      for (let e = 0; e + 2 < u; e += 3) {
        let n = l ? l.getX(e) : e;
        let i = l ? l.getX(e + 1) : e + 1;
        let a = l ? l.getX(e + 2) : e + 2;
        let o = c[n * 2];
        let s = c[i * 2];
        let u = c[a * 2];
        if (o !== o || s !== s || u !== u || Math.min(o, s, u) > t || Math.max(o, s, u) < -t) {
          continue;
        }
        let d = Math.max(c[n * 2 + 1], c[i * 2 + 1], c[a * 2 + 1]);
        if (d > r) {
          r = d;
        }
      }
    });
    if (r > -Infinity) {
      return -r;
    } else {
      return NaN;
    }
  };
  let pe = e => {
    re = null;
    U = -1;
    W = -1;
    G = NaN;
    for (let t = 0; t < e.frames.length; t++) {
      let n = e.frames[t].mesh;
      let r = n.userData.reflexBasePosition;
      if (r) {
        n.position.copy(r);
      } else {
        n.userData.reflexBasePosition = n.position.clone();
      }
    }
    let t = e.adsArms ?? E;
    let n = t ?? T?.getClip();
    if (!C || !n) {
      return;
    }
    let r = new se(C.root);
    for (let t of [n, e.adsGun]) {
      if (!t) {
        continue;
      }
      let e = r.clipAction(t);
      e.setEffectiveWeight(1);
      e.play();
    }
    r.update(0);
    let a = u.position.x;
    let o = u.position.y;
    let s = u.position.z;
    let c = u.rotation.x;
    let l = u.rotation.y;
    let f = u.rotation.z;
    let p = t ? $l : {
      ...Ql,
      pitchDeg: 0
    };
    let m = !t || !!e.adsArms;
    u.position.set(m ? 0 : p.x, m ? 0 : p.y, p.z);
    u.rotation.set(p.pitchDeg * Math.PI / 180, 0, 0);
    let h = oe;
    if (m && ce(e.frames)) {
      let e = -(h.minX + h.maxX) / 2 * h.depth;
      let t = -(h.minY + h.maxY) / 2 * h.depth;
      re = {
        x: e,
        y: t,
        z: p.z,
        pitchDeg: p.pitchDeg
      };
      u.position.set(e, t, p.z);
    }
    for (let t = 0; t < 4 && ce(e.frames); t++) {
      let t = (h.minX + h.maxX) / 2;
      let n = (h.minY + h.maxY) / 2;
      if (Math.abs(t) < 0.00001 && Math.abs(n) < 0.00001) {
        break;
      }
      le(e.frames, -t * h.depth, -n * h.depth);
    }
    if (ce(e.frames)) {
      U = -h.minY;
      W = h.maxY;
    }
    G = fe(e.frames, Math.tan(d(i, 1) * Math.PI / 360) * 0.064);
    r.stopAllAction();
    r.uncacheRoot(C.root);
    u.position.set(a, o, s);
    u.rotation.set(c, l, f);
  };
  let me = () => {
    let e = Math.tan(d(i, 1) * Math.PI / 360) / o.aspect;
    let t = y * o.aspect;
    let n = U >= 0 ? U / (e * 2) : t;
    let r = W >= 0 ? W / (e * 2) : t;
    if (!Number.isFinite(G)) {
      return {
        bottom: n,
        top: -1
      };
    }
    let a = G / (e * 2) - n;
    if (a >= q) {
      return {
        bottom: n + (a - q) / 2,
        top: -1
      };
    } else {
      return {
        bottom: n,
        top: r > 0 ? r : t
      };
    }
  };
  let he = () => {
    re = null;
    U = -1;
    W = -1;
    G = NaN;
    N = null;
    P = F = I = null;
    L = 0;
    ee = true;
    H(false);
  };
  let J = e => {
    if (!w) {
      return;
    }
    N = e;
    P = e.open ? Ae(w.clipAction(e.open)) : null;
    F = e.close ? Ae(w.clipAction(e.close)) : null;
    I = e.adsGun ? Ae(w.clipAction(e.adsGun)) : null;
    for (let e of [P, F, I]) {
      if (e) {
        e.enabled = false;
        e.setEffectiveWeight(0);
      }
    }
    if (e.adsArms) {
      j();
    }
    pe(e);
    je(e.root);
    let t = C?.root.visible;
    if (C) {
      C.root.visible = true;
    }
    for (let t = 0; t < e.frames.length; t++) {
      e.frames[t].mesh.visible = true;
    }
    Me();
    for (let t = 0; t < e.frames.length; t++) {
      e.frames[t].mesh.visible = false;
    }
    if (C && t !== undefined) {
      C.root.visible = t;
    }
    if (C && ct === C.root) {
      e.root.traverse(e => {
        if (e.isMesh && e.visible) {
          e.visible = false;
          st.push(e);
        }
      });
    }
  };
  let ge = e => {
    if (!C || !N) {
      return;
    }
    if (e !== L) {
      ee = e > L;
      L = e;
    }
    let t = P ? P.getClip().duration : 0;
    let n = !ee && F !== null;
    let r = n ? F : P;
    if (P) {
      P.enabled = P === r;
      P.setEffectiveWeight(+(P === r));
    }
    if (F) {
      F.enabled = F === r;
      F.setEffectiveWeight(+(F === r));
    }
    if (r) {
      r.time = n ? (1 - e) * r.getClip().duration : e * t;
    }
    if (I) {
      I.enabled = e > 0;
      I.setEffectiveWeight(e);
      I.time = 0;
    }
    let i = Il(e);
    for (let e = 0; e < N.frames.length; e++) {
      let t = N.frames[e];
      t.mesh.visible = i > 0;
      Ol(t, i * Dl);
    }
    H(N.frame !== null && e > 0, e > 0);
  };
  let _e = new Map();
  let ve = new Map();
  let ye = {
    elapsedS: 0,
    equipElapsedS: -1,
    equipRemainingS: 0,
    fast: false,
    last: false,
    shotAgeS: -1,
    ads: 0,
    lowered: 0,
    fireEnabled: true
  };
  let Y = null;
  let be = {
    reload: 0,
    equip: 0,
    fire: 0
  };
  let xe = mc(null);
  let Se = oc();
  let Ce = {
    elapsedS: 0,
    reloadElapsedS: -1,
    reloadRemainingS: 0,
    equipElapsedS: -1,
    equipRemainingS: 0,
    shotAgeS: -1,
    fireEnabled: true
  };
  let we = false;
  let Te = null;
  let Ee = [];
  let De = new O();
  let ke = lt();
  let X = new ue({
    map: ke,
    color: 16764814,
    transparent: true,
    depthWrite: false,
    blending: 2,
    toneMapped: false
  });
  let Z = new Oe(X);
  Z.name = `viewmodel-muzzle-flash`;
  Z.visible = false;
  r.add(Z);
  let Ae = e => {
    e.setLoop(te, 1);
    e.clampWhenFinished = true;
    e.play();
    e.paused = true;
    return e;
  };
  let je = e => {
    e.traverse(e => {
      if (e instanceof k) {
        e.frustumCulled = false;
        for (let t of Array.isArray(e.material) ? e.material : [e.material]) {
          if (t.transparent && t.side === 2) {
            t.forceSinglePass = true;
          }
          if (!(t instanceof R)) {
            continue;
          }
          let e = typeof t.userData.sourceMetalness == `number` ? t.userData.sourceMetalness : t.metalness;
          t.userData.sourceMetalness = e;
          t.metalness = h ? e : Math.min(e, 0.35);
          if (t.name.endsWith(`_Overlay`)) {
            t.polygonOffset = true;
            t.polygonOffsetFactor = -1;
            t.polygonOffsetUnits = -4;
          }
        }
      }
    });
  };
  let Me = () => {
    let t = e.toneMapping;
    let i = e.toneMappingExposure;
    if (n) {
      e.toneMapping = n.toneMapping;
      e.toneMappingExposure = n.exposure;
    }
    e.compile(r, o);
    if (n) {
      e.toneMapping = t;
      e.toneMappingExposure = i;
    }
  };
  let Q = null;
  let Pe = null;
  let Ie = {};
  let Le = false;
  let $ = null;
  let Re = null;
  let ze = new Map();
  let Be = {};
  let Ve = false;
  let Ue = -1;
  let We = false;
  let Ge = -1;
  let Ke = -1;
  let qe = null;
  let Je = Sl();
  let Ye = null;
  let Xe = null;
  let Ze = null;
  let Qe = -1;
  let $e = false;
  let et = {
    equipElapsedMs: -1,
    attack: null,
    attackElapsedMs: -1,
    inspectMs: -1,
    inspectWeight: 0,
    reducedMotion: false,
    side: 1,
    timeMs: 0
  };
  let tt = t.clock ?? (() => performance.now());
  let nt = x(() => Xe?.setTheme(S()));
  let rt = null;
  let it = new Map();
  let at = new WeakMap();
  let ot = new Set();
  let st = [];
  let ct = null;
  let ut = null;
  let dt = false;
  let ft = (e, t, n) => {
    let r = rt?.get(t);
    if (!r) {
      return null;
    }
    let i = at.get(e);
    if (!i) {
      i = new Map();
      at.set(e, i);
    }
    let a = `${t}#${n}`;
    let o = i.get(a);
    if (!o) {
      let s = r;
      if (n === 1) {
        s = it.get(t) ?? r.clone();
        s.name = `${t}#1`;
        it.set(t, s);
      }
      o = Ae(e.clipAction(s));
      o.enabled = false;
      o.setEffectiveWeight(0);
      i.set(a, o);
    }
    return o;
  };
  let pt = () => {
    for (let e of ot) {
      e.enabled = false;
      e.setEffectiveWeight(0);
    }
    ot.clear();
  };
  let mt = () => {
    for (let e of st) {
      e.visible = true;
    }
    st = [];
    ct = null;
  };
  let ht = null;
  let gt = new Map();
  let _t = null;
  let vt = () => {
    if (ht) {
      ht.root.visible = false;
    }
    for (let e of gt.values()) {
      e.root.visible = false;
    }
    _t?.begin();
  };
  let yt = e => {
    e.mixer.stopAllAction();
    e.mixer.uncacheRoot(e.root);
    e.root.removeFromParent();
  };
  let bt = () => {
    for (let e of gt.values()) {
      yt(e);
    }
    gt.clear();
  };
  let xt = () => {
    _t?.dispose();
    _t = null;
    ht &&= (yt(ht), null);
  };
  let St = (e, t, n, r) => {
    let i = t.getObjectByName(e.attach ?? `Arms_Camera`) ?? t;
    if (e.root.parent !== i) {
      i.add(e.root);
    }
    e.root.visible = true;
    let a = null;
    for (let e of n) {
      if (a === null || e.weight > a.weight) {
        a = e;
      }
    }
    let o = a === null ? undefined : e.actions.get(a.clip);
    let s = o ?? e.actions.get(e.idle) ?? null;
    if (e.live !== s) {
      if (e.live) {
        e.live.enabled = false;
        e.live.setEffectiveWeight(0);
      }
      e.live = s;
    }
    if (s) {
      let t = s.getClip().duration;
      s.enabled = true;
      s.setEffectiveWeight(1);
      s.time = o && a ? Math.min(a.time, t) : t > 0 ? r / 1000 % t : 0;
      e.mixer.update(0);
    }
  };
  let Ct = (e, t, n, r) => {
    for (let [i, a] of gt) {
      if (i === n) {
        St(a, e, t, r);
      } else {
        a.root.visible = false;
      }
    }
  };
  let wt = (e, t, n, r, i, a) => {
    let o = ht;
    if (!o) {
      return;
    }
    if (!(n > 0)) {
      o.root.visible = false;
      _t?.begin();
      return;
    }
    let s = o.knives.length - n;
    for (let e = 0; e < o.knives.length; e += 1) {
      let t = o.knives[e];
      if (t) {
        t.visible = e >= s;
      }
    }
    St(o, e, t, r);
    _t?.update({
      elapsedMs: r,
      trigger: i,
      knivesShown: n,
      reducedMotion: a
    });
  };
  let Tt = (e, t, n, r) => {
    e.traverse(e => {
      e.userData.valofyRigProp = true;
      e.frustumCulled = false;
    });
    je(e);
    let i = new se(e);
    let a = new Map();
    for (let e of t) {
      let t = Ae(i.clipAction(e));
      t.enabled = false;
      t.setEffectiveWeight(0);
      a.set(e.name, t);
    }
    e.visible = false;
    return {
      root: e,
      mixer: i,
      actions: a,
      knives: r,
      idle: n,
      live: null
    };
  };
  let Et = e => {
    if (ct !== e) {
      mt();
      ct = e;
      e.traverse(e => {
        if (e.isMesh && e.name !== `Arms_Mesh` && e.visible && e.userData.valofyRigProp !== true) {
          e.visible = false;
          st.push(e);
        }
      });
    }
  };
  let Dt = e => {
    if (Te === null || !(e.shotAgeMs >= 0) || !(e.shotAgeMs < 65) || !(e.lowered < 0.1)) {
      return false;
    }
    u.updateMatrixWorld(true);
    Te.getWorldPosition(Z.position);
    let t = 1 - e.shotAgeMs / 65;
    Z.scale.setScalar((0.5 + t * 0.5) * 0.12);
    X.opacity = t;
    return true;
  };
  let Ot = (e, t) => {
    let n = ye;
    n.elapsedS = t.elapsedMs / 1000;
    n.equipElapsedS = t.equipElapsedMs >= 0 ? t.equipElapsedMs / 1000 : -1;
    n.equipRemainingS = Math.max(0, t.equipRemainingMs) / 1000;
    n.fast = t.abilityGun?.fast === true;
    n.last = t.abilityGun?.last === true;
    n.shotAgeS = t.shotAgeMs >= 0 ? t.shotAgeMs / 1000 : -1;
    let r = n.ads = t.ads !== undefined && t.ads > 0 ? Math.min(1, t.ads) : 0;
    n.lowered = t.lowered;
    n.fireEnabled = !t.reducedMotion;
    if (ot.size > 0) {
      pt();
    }
    for (let e of ve.values()) {
      e.enabled = false;
      e.setEffectiveWeight(0);
    }
    for (let t of e.step(n)) {
      let e = ve.get(t.clip);
      if (e) {
        e.enabled = true;
        e.setEffectiveWeight(t.weight);
        e.time = t.time;
      }
    }
    w?.update(0);
    A = r > 0 ? `clip` : `none`;
    let i = e.spec.adsFraming;
    let a = t.reducedMotion ? 0 : t.kick ?? 0;
    let o = 1 - tu * r;
    u.position.set((t.reducedMotion ? 0 : b * t.x * o) + i.x * r, (t.reducedMotion ? 0 : t.y * o) + i.y * r, a * (t.punchM ?? 0) + i.z * r);
    u.rotation.set((a * (t.punchRotationDeg ?? 0) + i.pitchDeg * r) * Math.PI / 180, 0, t.reducedMotion ? 0 : b * t.rollDeg * o * Math.PI / 180);
    f(t.dip);
    let s = r > 0 && e.sightDrawn;
    if (s !== B) {
      B = V = s;
      v(s, s ? e.spec.sightTop ?? -1 : -1, s ? e.spec.sightTop ?? -1 : -1);
    }
  };
  return {
    scene: r,
    camera: o,
    hasEnvironment: () => h !== null,
    setFovDeg(e) {
      i = Math.min(110, Math.max(40, e));
      c();
    },
    setAsset(e) {
      if (e !== C && (mt(), pt(), C && (w?.stopAllAction(), w?.uncacheRoot(C.root), C.root.removeFromParent()), C?.abilityRig?.reset(), C = e, w = null, T = null, D = null, he(), _e.clear(), ve.clear(), be.reload = be.equip = be.fire = 0, sc(Se), Te = null, Z.visible = false, Bl(Ee, 0), Ee = [], e)) {
        Ee = zl(e.root);
        u.add(e.root);
        Te = e.root.getObjectByName(`Silencer_Muzzle`) ?? e.root.getObjectByName(`Gun_Muzzle`) ?? null;
        xe = mc(e.root.userData);
        w = new se(e.root);
        if (e.abilityRig) {
          e.abilityRig.reset();
          for (let t of e.clips) {
            ve.set(t.name, Ae(w.clipAction(t)));
          }
        } else {
          for (let t of e.clips) {
            if (t.name === `idle`) {
              T = Ae(w.clipAction(t));
              continue;
            }
            let e = Ul.find(e => e === t.name);
            if (e) {
              _e.set(e, Ae(w.clipAction(t)));
              be[e] = t.duration;
            }
          }
        }
        if (!e.abilityRig) {
          j();
        }
        je(e.root);
        Me();
      }
    },
    setDefuser(e) {
      if (e === Q) {
        return;
      }
      if (Q) {
        Pe?.stopAllAction();
        Pe?.uncacheRoot(Q.root);
        Q.root.removeFromParent();
      }
      Q = e;
      Pe = null;
      for (let e of Object.keys(Ie)) {
        delete Ie[e];
      }
      Le = false;
      if (!e) {
        return;
      }
      e.root.visible = false;
      u.add(e.root);
      Pe = new se(e.root);
      for (let t of e.clips) {
        if (t.name === `idle` || t.name === `defuseStart` || t.name === `defuseLoop` || t.name === `defuseStop`) {
          Ie[t.name] = Ae(Pe.clipAction(t));
        }
      }
      je(e.root);
      e.root.visible = true;
      let t = C?.root.visible;
      if (C) {
        C.root.visible = false;
      }
      Me();
      e.root.visible = false;
      if (C) {
        C.root.visible = t ?? true;
      }
    },
    setMelee(e) {
      if (e === $ || (mt(), pt(), $ && (Re?.stopAllAction(), Re?.uncacheRoot($.root), $.root.removeFromParent()), Ye?.dispose(), Ye = null, Xe = null, $ = e, Re = null, ze.clear(), Be = {}, Ve = false, Ue = -1, qe = null, Cl(Je), !e)) {
        return;
      }
      e.root.visible = false;
      u.add(e.root);
      Re = new se(e.root);
      for (let t of e.clips) {
        ze.set(t.name, Ae(Re.clipAction(t)));
      }
      let t = e.root.userData.montages ?? {};
      for (let [e, n] of Object.entries(t)) {
        if (Array.isArray(n) && typeof n[1] == `number` && Number.isFinite(n[1]) && n[1] >= 0) {
          Be[e] = n[1];
        }
      }
      qe = xl(e.root.userData.grips, e => ze.has(e));
      je(e.root);
      let n = gc(e.meleeModel);
      if (e.meleeModel === `valofy-reaper`) {
        let t = false;
        try {
          t = _().lowGraphics;
        } catch {}
        Xe = ml(e.root, {
          theme: S(),
          low: t,
          glow: ke
        });
        Ye = Xe;
      } else {
        Ye = e.meleeModel === `valofy-monarch-rainbow` ? Lc(e.root) : n ? Tc(e.root, n, ke) : null;
      }
      if (Ye) {
        r.add(Ye.object);
        Ye.showForCompile();
      }
      e.root.visible = true;
      let i = C?.root.visible;
      if (C) {
        C.root.visible = false;
      }
      Me();
      e.root.visible = false;
      if (C) {
        C.root.visible = i ?? true;
      }
      Ye?.endCompile();
    },
    setHighGear(e) {
      pt();
      mt();
      it.clear();
      at = new WeakMap();
      rt = e ? new Map(e.map(e => [e.name, e])) : null;
    },
    setRigProp(e) {
      xt();
      if (!e) {
        return;
      }
      let t = e.nodes.map(t => e.root.getObjectByName(t) ?? null);
      ht = Tt(e.root, e.clips, e.idle, t);
      _t = yl(e.root, t, ke);
      if (_t) {
        r.add(_t.object);
        _t.showForCompile();
        Me();
        _t.endCompile();
      }
    },
    setKitRigProps(e) {
      bt();
      for (let t of e) {
        gt.set(t.id, Object.assign(Tt(t.root, t.clips, t.idle ?? ``, []), {
          attach: t.attach
        }));
      }
      if (e.length > 0) {
        Me();
      }
    },
    kitHands() {
      if (Y !== null) {
        return Y;
      }
      let t = new K();
      t.name = `kit-hands`;
      r.add(t);
      Y = {
        group: t,
        camera: o,
        warm(t = []) {
          let i = t.filter(e => e.parent === null);
          for (let e of i) {
            je(e);
            u.add(e);
          }
          let a = e.autoClear;
          let s = e.toneMapping;
          let c = e.toneMappingExposure;
          let l = e.getScissorTest();
          let d = e.getScissor(new z());
          if (n) {
            e.toneMapping = n.toneMapping;
            e.toneMappingExposure = n.exposure;
          }
          e.autoClear = false;
          e.setScissor(0, 0, 1, 1);
          e.setScissorTest(true);
          e.render(r, o);
          e.setScissorTest(l);
          e.setScissor(d);
          e.autoClear = a;
          if (n) {
            e.toneMapping = s;
            e.toneMappingExposure = c;
          }
          for (let e of i) {
            e.removeFromParent();
          }
        }
      };
      return Y;
    },
    highGearShown: () => ut,
    handsNdc() {
      let e = ut?.host === `weapon` ? C : ut?.host === `melee` ? $ : null;
      if (!e || !we) {
        return null;
      }
      let t = t => {
        let n = e.root.getObjectByName(t);
        if (!n) {
          return null;
        }
        m.updateMatrixWorld(true);
        o.updateMatrixWorld();
        n.getWorldPosition(De);
        let r = {
          vx: De.x,
          vy: De.y,
          vz: De.z
        };
        De.project(o);
        return {
          x: De.x,
          y: De.y,
          ...r
        };
      };
      let n = t(`Arms_L_Hand`);
      let r = t(`Arms_R_Hand`);
      if (n && r) {
        return {
          left: n,
          right: r
        };
      } else {
        return null;
      }
    },
    fastEquipShown: () => dt,
    sync(e) {
      Ye?.begin();
      _t?.begin();
      let t = e.ads !== undefined && e.ads > 0 && e.melee === undefined && !e.highGear ? Math.min(1, e.ads) : 0;
      let n = t > 0 ? eu().fovDeg : undefined;
      let r = C?.abilityRig?.spec.adsFraming.fovDeg;
      let o = t > 0 && r !== undefined ? i + (r - i) * t : t > 0 ? n === undefined ? d(i, t) : i + (n - i) * t : null;
      if (o !== a) {
        a = o;
        c();
      }
      if (t <= 0) {
        A = `none`;
        H(false);
      }
      if (C?.abilityRig) {
        C.abilityRig.shown.drawn = false;
      }
      if (C?.reflex && C.reflex !== N) {
        J(C.reflex);
      }
      let s = e.highGear;
      if (s && e.visible) {
        let t = C ?? $;
        let n = C ? w : Re;
        if (ut === null) {
          sc(Se);
          C?.abilityRig?.reset();
        }
        if (ct !== t?.root) {
          mt();
        }
        pt();
        if (Q) {
          Q.root.visible = false;
        }
        Le = false;
        Ve = false;
        dt = false;
        Ue = -1;
        Z.visible = false;
        if (C) {
          C.root.visible = t === C;
        }
        if ($) {
          $.root.visible = t === $;
        }
        ut = {
          host: t === null ? null : t === C ? `weapon` : `melee`,
          layers: [],
          clips: rt !== null
        };
        l(s.plain !== true);
        if (!t || !n || !rt) {
          if (t) {
            t.root.visible = false;
          }
          vt();
          we = false;
          return;
        }
        Et(t.root);
        for (let e of n === w ? [..._e.values(), ...ve.values(), ...(T ? [T] : [])] : [...ze.values()]) {
          e.enabled = false;
          e.setEffectiveWeight(0);
        }
        for (let e of s.layers) {
          let t = ft(n, e.clip, e.instance);
          if (t) {
            t.enabled = true;
            t.setEffectiveWeight(e.weight);
            t.time = Math.min(e.time, t.getClip().duration);
            ot.add(t);
            ut.layers.push({
              clip: e.instance === 1 ? `${e.clip}#1` : e.clip,
              weight: e.weight
            });
          }
        }
        n.update(0);
        wt(t.root, s.layers, s.knives ?? 0, e.elapsedMs, s.bladeTrigger ?? 0, e.reducedMotion === true);
        if (gt.size > 0) {
          Ct(t.root, s.layers, s.prop, e.elapsedMs);
        }
        we = true;
        let r = Jl();
        let i = s.plain === true ? 0 : ql(s.layers);
        u.position.set((e.reducedMotion ? 0 : b * e.x) + r.x * i, (e.reducedMotion ? 0 : e.y) + r.y * i, r.z * i);
        u.rotation.set(r.pitchDeg * i * Math.PI / 180, 0, e.reducedMotion ? 0 : b * e.rollDeg * Math.PI / 180);
        f(e.dip);
        return;
      }
      if (ut !== null) {
        mt();
        pt();
        vt();
        if ($ && e.melee === undefined) {
          $.root.visible = false;
        }
      }
      ut = null;
      l(false);
      if (C && !Le) {
        C.root.visible = true;
      }
      let p = e.defuseElapsedMs ?? -1;
      let m = e.defuseStopElapsedMs ?? -1;
      let h = Ie.defuseStop?.getClip().duration ?? 0;
      let g = e.visible && Q !== null && (p >= 0 || m >= 0 && m < h * 1000);
      if (g !== Le) {
        Le = g;
        if (Q) {
          Q.root.visible = g;
        }
        if (C) {
          C.root.visible = !g;
        }
      }
      if (g && Pe) {
        Ve = false;
        Ue = -1;
        if ($) {
          $.root.visible = false;
        }
        let t = Ie.defuseStart;
        let n = Ie.defuseLoop;
        let r = Ie.defuseStop;
        let i = t?.getClip().duration ?? 0;
        let a = n?.getClip().duration ?? 0;
        for (let e of [Ie.idle, t, n, r]) {
          if (e) {
            e.enabled = false;
            e.setEffectiveWeight(0);
          }
        }
        let o = (e, t) => {
          if (e) {
            e.enabled = true;
            e.setEffectiveWeight(1);
            e.time = t;
          }
        };
        let s = p / 1000;
        if (p >= 0) {
          if (s < i || a <= 0) {
            o(t, Math.min(s, i));
          } else {
            o(n, (s - i) % a);
          }
        } else {
          o(r, Math.min(m / 1000, h));
        }
        Pe.update(0);
        we = true;
        Z.visible = false;
        u.position.set(e.reducedMotion ? 0 : b * e.x, e.reducedMotion ? 0 : e.y, 0);
        u.rotation.set(0, 0, e.reducedMotion ? 0 : b * e.rollDeg * Math.PI / 180);
        return;
      }
      let _ = e.melee;
      let v = e.visible && _ !== undefined && $ !== null;
      if (v !== Ve) {
        Ge = Ke = -1;
        Ve = v;
        if ($) {
          $.root.visible = v;
        }
        if (!v) {
          Ue = -1;
        }
      }
      if (_ !== undefined) {
        if (C) {
          C.root.visible = false;
        }
        if (Q) {
          Q.root.visible = false;
        }
        Le = false;
        Z.visible = false;
        we = v;
        if (!v || !Re) {
          return;
        }
        for (let e of ze.values()) {
          e.enabled = false;
          e.setEffectiveWeight(0);
        }
        let t = ze.get(`idle`);
        let n = null;
        let r = 0;
        if (_.attack !== null && _.attackElapsedMs >= 0) {
          n = _.attack;
          r = _.attackElapsedMs / 1000;
        } else if (_.equipElapsedMs >= 0) {
          n = `equip`;
          r = _.equipElapsedMs / 1000;
        }
        let i = n === `equip` ? _.equipElapsedMs : -1;
        if (i < 0 || i < Ge) {
          Ke = -1;
        }
        Ge = i;
        let a = n === null ? undefined : ze.get(n);
        let o = 0;
        if (a) {
          let e = a.getClip().duration;
          let t = Be[n] ?? 0.2;
          let i = e - r;
          o = i <= 0 ? 0 : t > 0 ? Math.min(1, i / t) : 1;
          if (o > 0 && Ke >= 0) {
            let e = Ne.clamp((tt() - Ke) / 80, 0, 1);
            o *= 1 - e;
          }
          let s = a;
          if (qe !== null) {
            Tl(qe, Je, n, r, o > 0);
            let e = Je.lead === null ? undefined : ze.get(Je.lead);
            if (e && r < e.getClip().duration) {
              s = e;
            }
          }
          if (o > 0) {
            s.enabled = true;
            s.setEffectiveWeight(o);
            s.time = Math.min(r, e);
          }
        }
        We = o > 0 && n !== `equip`;
        if (o > 0 && Ke < 0) {
          Ue = -1;
        }
        let s = Ue >= 0 ? ze.get(`inspect`) : undefined;
        let c = -1;
        let l = 0;
        if (s && o < 1) {
          let e = s.getClip().duration;
          let t = (tt() - Ue) / 1000;
          let n = Be.inspect ?? 0.2;
          let r = e - t;
          let i = r <= 0 ? 0 : n > 0 ? Math.min(1, r / n) : 1;
          if (i <= 0) {
            Ue = -1;
          } else {
            let n = qe !== null && Je.inspectLead !== null ? ze.get(Je.inspectLead) : undefined;
            let r = n && t < n.getClip().duration ? n : s;
            r.enabled = true;
            r.setEffectiveWeight(i * (1 - o));
            r.time = Math.min(t, e);
            c = t * 1000;
            l = i * (1 - o);
            o += i * (1 - o);
          }
        }
        let d = qe !== null && Je.grip === 1 ? qe : null;
        let p = d === null ? t : ze.get(d.idle);
        if (p && o < 1) {
          p.enabled = true;
          p.setEffectiveWeight(1 - o);
          p.time = 0;
        }
        let m = ze.get(d !== null && d.idleLoop !== null ? d.idleLoop : `idleLoop`);
        if (m && o < 1) {
          let e = m.getClip().duration;
          m.enabled = true;
          m.setEffectiveWeight(1 - o);
          m.time = e > 0 ? tt() / 1000 % e : 0;
        }
        Re.update(0);
        u.position.set(e.reducedMotion ? 0 : b * e.x, e.reducedMotion ? 0 : e.y, 0);
        u.rotation.set(0, 0, e.reducedMotion ? 0 : b * e.rollDeg * Math.PI / 180);
        f(e.dip);
        if (Ye) {
          let t = et;
          t.equipElapsedMs = Ke >= 0 ? -1 : _.equipElapsedMs;
          t.attack = _.attack;
          t.attackElapsedMs = _.attackElapsedMs;
          t.inspectMs = c;
          t.inspectWeight = l;
          t.reducedMotion = e.reducedMotion;
          t.side = b;
          t.timeMs = tt();
          if (Qe >= 0 && (Ue < 0 || !Xe)) {
            Qe = -1;
          }
          if (Xe && Qe >= 0 && !$e && t.timeMs - Qe >= 400) {
            Ze = Xe.cycleTheme(t.timeMs);
            $e = true;
          }
          Ye.update(t);
        }
        return;
      }
      we = e.visible && C !== null;
      if (!we || !w) {
        return;
      }
      let y = C?.abilityRig;
      if (y) {
        Ot(y, e);
        Z.visible = !y.muzzleDrawn && Dt(e);
        return;
      }
      let x = Ce;
      x.elapsedS = e.elapsedMs / 1000;
      x.reloadElapsedS = e.reloadElapsedMs >= 0 ? e.reloadElapsedMs / 1000 : -1;
      x.reloadRemainingS = Math.max(0, e.reloadRemainingMs) / 1000;
      x.equipElapsedS = e.equipElapsedMs >= 0 ? e.equipElapsedMs / 1000 : -1;
      x.equipRemainingS = Math.max(0, e.equipRemainingMs) / 1000;
      let S = e.equipFast;
      let E = S && S.clip && S.elapsedMs >= 0 ? ft(w, S.clip, 0) : null;
      if (S && S.elapsedMs >= 0 && S.totalMs > 0) {
        if (E) {
          x.equipElapsedS = -1;
          x.equipRemainingS = 0;
        } else if (be.equip > 0) {
          let e = be.equip / (S.totalMs / 1000);
          x.equipElapsedS = S.elapsedMs / 1000 * e;
          x.equipRemainingS = Math.max(0, S.totalMs - S.elapsedMs) / 1000 * e;
        }
      }
      x.shotAgeS = e.shotAgeMs >= 0 ? e.shotAgeMs / 1000 : -1;
      x.fireEnabled = !e.reducedMotion && _e.has(`fire`);
      pc(Se, x, be, xe);
      let O = e.ads !== undefined && e.ads > 0 ? Math.min(1, e.ads) : 0;
      let k = 0;
      for (let [e, t] of _e) {
        let n = 0;
        let r = 0;
        for (let t of Se.slots) {
          if (t.name === e) {
            n = t.weight;
            r = t.time;
          }
        }
        if (O > 0 && e === `fire` && D) {
          k += n * O;
          n *= 1 - O;
        }
        t.enabled = n > 0;
        t.setEffectiveWeight(n);
        t.time = r;
      }
      let j = 0;
      if (E && S) {
        let e = E.getClip().duration;
        let t = Math.min(S.elapsedMs / 1000, e);
        let n = e - t;
        j = n <= 0 ? 0 : Math.min(1, n / Wl);
        if (j > 0) {
          E.enabled = true;
          E.setEffectiveWeight(j);
          E.time = t;
          ot.add(E);
        }
        for (let e of _e.values()) {
          e.setEffectiveWeight(e.getEffectiveWeight() * (1 - j));
        }
      }
      dt = j > 0;
      if (j <= 0 && ot.size > 0) {
        pt();
      }
      let M = D ? (Se.idleWeight * O + k) * (1 - j) : 0;
      if (T) {
        let e = D ? Se.idleWeight * (1 - j) * (1 - O) : Se.idleWeight * (1 - j);
        T.enabled = e > 0;
        T.setEffectiveWeight(e);
        T.time = 0;
      }
      if (D) {
        D.enabled = M > 0;
        D.setEffectiveWeight(M);
        D.time = 0;
      }
      A = O <= 0 ? `none` : D ? `clip` : `procedural`;
      ge(O);
      w.update(0);
      let P = e.reducedMotion ? 0 : e.kick ?? 0;
      let F = 1 - tu * O;
      let I = D ? 0 : O;
      let L = re ?? Ql;
      let R = D ? O : 0;
      let z = R > 0 ? re !== null && D?.getClip() === N?.adsArms ? re : eu() : $l;
      u.position.set((e.reducedMotion ? 0 : b * e.x * F) + L.x * I + z.x * R, (e.reducedMotion ? 0 : e.y * F) - e.lowered * 0.8 + L.y * I + z.y * R, P * (e.punchM ?? 0) + L.z * I + z.z * R);
      u.rotation.set((P * (e.punchRotationDeg ?? 0) + z.pitchDeg * R) * Math.PI / 180, 0, e.reducedMotion ? 0 : b * e.rollDeg * F * Math.PI / 180);
      f(e.dip);
      if (Ee.length > 0) {
        Bl(Ee, Rl(e.shotAgeMs, e.reducedMotion));
      }
      Z.visible = Dt(e);
    },
    montageState() {
      return {
        idle: Se.idleWeight,
        slots: Se.slots.map(e => ({
          name: e.name,
          time: e.time,
          weight: e.weight,
          tail: !e.driven
        }))
      };
    },
    resize(e, t) {
      o.aspect = e / Math.max(1, t);
      c();
    },
    active: () => we && (C !== null || Le || Ve || ut !== null),
    setAdsClip(e) {
      if (e !== E) {
        if (E && w) {
          w.uncacheClip(E);
        }
        E = e;
        j();
        if (N) {
          pe(N);
        }
      }
    },
    adsPose: () => A,
    reflexState: () => ({
      attached: N !== null,
      frame: N?.frame?.visible === true,
      sightModel: B
    }),
    setLeftHanded(e) {
      b = e ? -1 : 1;
      m.scale.x = b;
      g.position.x = b * -1;
      m.updateMatrixWorld(true);
    },
    leftHanded: () => b < 0,
    muzzleNdc(e) {
      if (!we || !Te || Le || Ve || ut !== null || (u.updateMatrixWorld(true), o.updateMatrixWorld(), Te.getWorldPosition(De).project(o), !Number.isFinite(De.x) || !Number.isFinite(De.y))) {
        return false;
      } else {
        e.x = De.x;
        e.y = De.y;
        return true;
      }
    },
    defuserShown: () => Le,
    meleeShown: () => Ve,
    meleeImpact() {
      Ye?.impact?.(tt());
    },
    inspectMelee() {
      if (!Ve || We || !ze.has(`inspect`)) {
        return false;
      } else {
        Ue = tt();
        if (Ge >= 0 && Ke < 0) {
          Ke = Ue;
        }
        Qe = Xe ? Ue : -1;
        $e = false;
        if (qe !== null) {
          Je.inspectLead = wl(qe, Je, `inspect`);
        }
        return true;
      }
    },
    meleeInspecting: () => Ue >= 0,
    releaseInspect() {
      Qe = -1;
    },
    meleeThemeCycles: () => Xe !== null,
    meleeTheme: () => Xe?.theme() ?? null,
    takeMeleeThemeShift() {
      let e = Ze;
      Ze = null;
      return e;
    },
    meleeFxState: () => Ye?.state() ?? null,
    meleeGripState: () => qe === null ? null : {
      grip: Je.grip,
      lead: Je.lead
    },
    render() {
      if (!we || !C && !Le && !Ve && ut === null) {
        return;
      }
      let t = e.autoClear;
      let i = e.toneMapping;
      let s = e.toneMappingExposure;
      if (n) {
        e.toneMapping = n.toneMapping;
        e.toneMappingExposure = n.exposure;
      }
      e.autoClear = false;
      e.clearDepth();
      let c = Ve ? $ : C;
      let l = p(e.domElement, !!c && !Le && !ut && a === null);
      if (c && l) {
        Wt(u, c.root, l.id, l.ms, o.aspect, () => e.render(r, o));
      } else {
        e.render(r, o);
      }
      e.autoClear = t;
      if (n) {
        e.toneMapping = i;
        e.toneMappingExposure = s;
      }
    },
    dispose() {
      xt();
      bt();
      he();
      w?.stopAllAction();
      if (C) {
        w?.uncacheRoot(C.root);
        C.root.removeFromParent();
      }
      _e.clear();
      ve.clear();
      Y?.group.removeFromParent();
      Y = null;
      T = null;
      w = null;
      C = null;
      Pe?.stopAllAction();
      if (Q) {
        Pe?.uncacheRoot(Q.root);
        Q.root.removeFromParent();
      }
      Pe = null;
      Q = null;
      Re?.stopAllAction();
      if ($) {
        Re?.uncacheRoot($.root);
        $.root.removeFromParent();
      }
      Ye?.dispose();
      Ye = null;
      Xe = null;
      nt();
      Re = null;
      ze.clear();
      $ = null;
      rt = null;
      it.clear();
      ot.clear();
      st = [];
      ct = null;
      ke.dispose();
      X.dispose();
      h?.dispose();
      h = null;
    }
  };
}
export { Gt as A, aa as C, ma as D, da as E, Mt as M, At as N, Wi as O, Ia as S, oa as T, Ja as _, Qs as a, Ha as b, ic as c, Fs as d, Is as f, io as g, Xa as h, Vl as i, Nt as j, Mr as k, Ns as l, Ao as m, nu as n, rc as o, Os as p, Hl as r, tc as s, Zl as t, Rs as u, Ya as v, fa as w, Fa as x, Ba as y };