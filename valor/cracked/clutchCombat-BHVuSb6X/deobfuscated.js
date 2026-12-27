import { $ as e, A as t, Ct as n, D as r, Et as i, G as a, K as o, St as s, X as c, _ as l, bt as u, f as d, gt as f, h as p, ht as m, m as h, n as g, o as _, q as v, s as y, t as b, ut as x, wt as S, x as C, xt as w, yt as T } from "./clutchBody-3MNdlRaQ.js";
import { D as E, O as D, j as O, k } from "./clutchMovement-C4gHcT_q.js";
import { c as A } from "./arena2BodyMetrics-CLq1dNm8.js";
import { n as ee } from "./skirmishRandom-DFue-6J2.js";
import { n as te } from "./movementTuning-B6nAE9mc.js";
import { s as j } from "./skirmishMovement-Cjbe_fNI.js";
import { a as ne, c as re, d as ie, i as ae, l as oe, o as se, r as ce, s as le, t as ue, u as de } from "./clutchMelee-CA1nKTYx.js";
import { i as fe, n as pe } from "./penetrationClassWorld-7zZrGUE6.js";
import { g as M, h as me, u as he, y as ge } from "./adsState-C1LJWOtH.js";
var _e = {
  schema: 1,
  gameVersion: `13.09`,
  classes: {
    FullyPenetrable: {
      energyReduction: 0,
      participatesInAirDropoff: false,
      verified: true,
      source: `WallPen_FullyPenetrable CDO EnergyReductionMultiplier`
    },
    VeryLow: {
      energyReduction: 0.2,
      participatesInAirDropoff: null,
      verified: true,
      source: `WallPen_VeryLow CDO EnergyReductionMultiplier`
    },
    Low: {
      energyReduction: 0.25,
      participatesInAirDropoff: null,
      verified: true,
      source: `WallPen_Low CDO EnergyReductionMultiplier`
    },
    Moderate: {
      energyReduction: 0.333,
      participatesInAirDropoff: null,
      verified: true,
      source: `WallPen_Moderate CDO EnergyReductionMultiplier`
    },
    High: {
      energyReduction: null,
      participatesInAirDropoff: null,
      verified: false,
      source: `WallPen_High CDO yazmiyor (C++ varsayilani)`
    },
    VeryHigh: {
      energyReduction: 2,
      participatesInAirDropoff: null,
      verified: true,
      source: `WallPen_VeryHigh CDO EnergyReductionMultiplier`
    },
    Impenetrable: {
      energyReduction: 100000,
      participatesInAirDropoff: null,
      verified: true,
      source: `WallPen_Impenetrable CDO EnergyReductionMultiplier`
    }
  },
  surfaceNames: `Default.Concrete.Dirt.Gravel.Water.Metal.Wood.Grass.Glass.Flesh.Snow.MetalThin.BrokenGlass.Impenetrable.Linoleum.BubbleCage.MetalNonResonant.CarpetOnWood.MetalPipe.ConcretePuddle.GarbageBag.Thorns.Sand.Mud.Tree.Ice.ShootinRangeTarget.Cloth.CobbleStone.CeramicTile.CarpetOnConcrete.EtherGlass.CFabric.GoldenRipple.PlasticHollow.WoodPuddle.CrunchyLeaves.GlassFloor`.split(`.`),
  surfaceClasses: `High.High.Low.Moderate.FullyPenetrable.VeryHigh.Moderate.Low.VeryLow.FullyPenetrable.Low.VeryHigh.FullyPenetrable.Impenetrable.High.Impenetrable.VeryHigh.FullyPenetrable.VeryHigh.High.Low.High.Low.High.High.High.High.FullyPenetrable.High.High.FullyPenetrable.Moderate.Impenetrable.Impenetrable.Moderate.Moderate.VeryLow.VeryLow`.split(`.`),
  curve: [{
    time: 0,
    value: 1,
    interp: `cubic`,
    arrive: -0.013784,
    leave: -0.013784
  }, {
    time: 1,
    value: 0.9,
    interp: `linear`,
    arrive: 0,
    leave: 0
  }, {
    time: 25,
    value: 0.6,
    interp: `linear`,
    arrive: 0,
    leave: 0
  }, {
    time: 50,
    value: 0.5,
    interp: `linear`,
    arrive: 0,
    leave: 0
  }, {
    time: 99,
    value: 0.3,
    interp: `cubic`,
    arrive: -0.003913,
    leave: 0.006223
  }, {
    time: 100,
    value: 0,
    interp: `linear`,
    arrive: 0,
    leave: 0
  }],
  weapons: {
    vandal: {
      power: {
        value: null,
        verified: false,
        source: `PenetrationPowerMultiplier zincirde yazili degil (C++ varsayilani)`
      },
      stopping: {
        value: null,
        verified: false,
        source: `StoppingDistanceMultiplier zincirde yazili degil (C++ varsayilani)`
      },
      applyPostPenetrationAirDropoff: {
        value: null,
        verified: false,
        source: `bApplyPostPenetrationAirDropoff zincirde yazili degil (C++ varsayilani)`
      },
      postPenetrationAirDropoffDistance: {
        value: null,
        verified: false,
        source: `PostPenetrationAirDropoffDistance zincirde yazili degil (C++ varsayilani)`
      },
      pellets: 1,
      pelletsSource: `not-set`
    },
    phantom: {
      power: {
        value: null,
        verified: false,
        source: `PenetrationPowerMultiplier zincirde yazili degil (C++ varsayilani)`
      },
      stopping: {
        value: null,
        verified: false,
        source: `StoppingDistanceMultiplier zincirde yazili degil (C++ varsayilani)`
      },
      applyPostPenetrationAirDropoff: {
        value: null,
        verified: false,
        source: `bApplyPostPenetrationAirDropoff zincirde yazili degil (C++ varsayilani)`
      },
      postPenetrationAirDropoffDistance: {
        value: null,
        verified: false,
        source: `PostPenetrationAirDropoffDistance zincirde yazili degil (C++ varsayilani)`
      },
      pellets: 1,
      pelletsSource: `not-set`
    },
    sheriff: {
      power: {
        value: 1.2,
        verified: true,
        source: `Projectile_Revolver zinciri PenetrationPowerMultiplier`
      },
      stopping: {
        value: 1.5,
        verified: true,
        source: `Projectile_Revolver zinciri StoppingDistanceMultiplier`
      },
      applyPostPenetrationAirDropoff: {
        value: null,
        verified: false,
        source: `bApplyPostPenetrationAirDropoff zincirde yazili degil (C++ varsayilani)`
      },
      postPenetrationAirDropoffDistance: {
        value: null,
        verified: false,
        source: `PostPenetrationAirDropoffDistance zincirde yazili degil (C++ varsayilani)`
      },
      pellets: 1,
      pelletsSource: `not-set`
    }
  },
  sources: {
    vandal: {
      gun: `ShooterGame/Content/Equippables/Guns/Rifles/AK/AssaultRifle_AK.uasset`,
      chain: [`ShooterGame/Content/Equippables/Guns/Rifles/AK/AssaultRifle_AK.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun_Zoomable.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun.uasset`],
      projectile: `ShooterGame/Content/Equippables/Guns/Rifles/AK/Projectile_AK.uasset`,
      projectileChain: [`ShooterGame/Content/Equippables/Guns/Rifles/AK/Projectile_AK.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Projectile_Gun.uasset`],
      components: [`BlueprintGeneratedClass'Projectile_Gun_C'`]
    },
    phantom: {
      gun: `ShooterGame/Content/Equippables/Guns/Rifles/Carbine/AssaultRifle_ACR.uasset`,
      chain: [`ShooterGame/Content/Equippables/Guns/Rifles/Carbine/AssaultRifle_ACR.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun_Zoomable.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun.uasset`],
      projectile: `ShooterGame/Content/Equippables/Guns/Rifles/Carbine/Projectile_ACR.uasset`,
      projectileChain: [`ShooterGame/Content/Equippables/Guns/Rifles/Carbine/Projectile_ACR.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Projectile_Gun.uasset`],
      components: [`BlueprintGeneratedClass'Projectile_Gun_C'`]
    },
    sheriff: {
      gun: `ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/RevolverPistol.uasset`,
      chain: [`ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/RevolverPistol.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun.uasset`],
      projectile: `ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/Projectile_Revolver.uasset`,
      projectileChain: [`ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/Projectile_Revolver.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Projectile_Gun.uasset`],
      components: [`BlueprintGeneratedClass'Projectile_Revolver_C'`, `BlueprintGeneratedClass'Projectile_Gun_C'`]
    }
  },
  interpretation: [`surfaceClasses[i]: EPhysicalSurface SurfaceType i (0 = Default; DefaultEngine.ini +PhysicalSurfaces sirasi) -> duvar sinifi. Dizinin yazilmamis son girdisi (usmap 39) okunmaz: yok sayilan yuzey Default (High) sayilir.`, `classes.*.energyReduction null: sinif varsayilani yazmiyor, deger C++ kodunda (oyun verisinde yok); calisma ani bunu dogrulanmamis varsayimla doldurur (src/domain/wallbang/wallPenTables.ts).`, `weapons.*: mermi zincirinin WallPenetrationComponent sablonlari birlesik (cocuk kazanir). value null = zincirde yazili degil (C++ varsayilani, dogrulanmadi).`, `curve: GlobalPenetrationCurve anahtarlari (time = harcanan enerji % [yorum, dogrulanmadi], value = hasar carpani).`]
};
var ve = [`FullyPenetrable`, `VeryLow`, `Low`, `Moderate`, `High`, `VeryHigh`, `Impenetrable`];
var ye = {
  High: 1
};
var N = _e ?? {};
var P = true;
var be = ve.map(e => {
  let t = N.classes?.[e];
  let n = typeof t?.source == `string` ? t.source : `uretilen tabloda yok`;
  let r = t?.energyReduction;
  if (typeof r == `number` && Number.isFinite(r) && r >= 0) {
    return Object.freeze({
      name: e,
      energy: r,
      verified: true,
      source: n
    });
  }
  let i = ye[e];
  if (i !== undefined && r == null) {
    return Object.freeze({
      name: e,
      energy: i,
      verified: false,
      source: `varsayim (${n}); docs/plans/wallbang-v2.md V0`
    });
  } else {
    P = false;
    return Object.freeze({
      name: e,
      energy: Infinity,
      verified: false,
      source: `gecersiz (${n})`
    });
  }
});
var F = Float64Array.from(be, e => e.energy);
var xe = Object.freeze(Array.isArray(N.surfaceNames) && N.surfaceNames.every(e => typeof e == `string`) ? [...N.surfaceNames] : [`Default`]);
(() => {
  let e = Array.isArray(N.surfaceClasses) ? N.surfaceClasses : [];
  if (e.length === 0 || e.length !== xe.length) {
    P = false;
  }
  return Uint8Array.from(e.length > 0 ? e : [`High`], e => {
    let t = ve.indexOf(e);
    if (t < 0) {
      P = false;
    }
    if (t < 0) {
      return 4;
    } else {
      return t;
    }
  });
})();
var Se = P;
be.some(e => !e.verified);
Object.freeze([`Wood`, `WoodPuddle`, `MetalThin`, `Glass`, `GlassFloor`, `PlasticHollow`, `EtherGlass`, `Cloth`]);
var I = {
  maxWalls: 6,
  energyPerStopping: 100,
  epsM: 0.001,
  probeBackM: 0.02,
  thinToleranceM: 0.06,
  thinExitSkipM: 0.06,
  thinMaxM: 0.3,
  searchMarginM: 0.05,
  hardSearchM: 3,
  maxStack: 8,
  maxCrossings: 24,
  maxFreeLayers: 16,
  sheetM: 0.01
};
var L = {
  none: 0,
  object: 1,
  cap: 2,
  unclassified: 3,
  impenetrable: 4,
  backFace: 5,
  noExit: 6,
  energy: 7,
  stack: 8
};
function Ce() {
  return {
    walls: 0,
    spentPct: 0,
    damageScale: 1,
    entries: new Float64Array(I.maxWalls * 3),
    exits: new Float64Array(I.maxWalls * 3),
    materials: new Uint8Array(I.maxWalls),
    classes: new Uint8Array(I.maxWalls),
    thin: new Uint8Array(I.maxWalls),
    exitless: new Uint8Array(I.maxWalls),
    freeLayers: 0,
    sheets: 0,
    insideHits: 0,
    stop: 0,
    queries: 0
  };
}
var we = {
  kind: `none`
};
var R = {
  x: 0,
  y: 0,
  z: 0
};
var z = {
  x: 0,
  y: 0,
  z: -1
};
var B = {
  x: 0,
  y: 0,
  z: 0
};
var V = fe();
var H = pe();
var U = new Uint8Array(I.maxStack);
var W = 0;
var Te = 0;
function G(e) {
  B.x = R.x + z.x * e;
  B.y = R.y + z.y * e;
  B.z = R.z + z.z * e;
  return B;
}
var Ee = -1;
function De(e, t = false, n = false) {
  for (let e = 0; e < H.count; e += 1) {
    if (H.cls[e] === 6) {
      return L.impenetrable;
    }
  }
  let r = false;
  let i = false;
  for (let e = 0; e < H.count; e += 1) {
    if (H.front[e] === 1) {
      r = true;
    } else {
      i = true;
    }
  }
  if (t && r && i && !n) {
    return Ee;
  }
  if (t && r) {
    let e = 0;
    for (let t = 0; t < H.count; t += 1) {
      if (H.front[t] === 1) {
        if (e >= I.maxStack) {
          return L.stack;
        }
        U[e++] = H.cls[t];
      }
    }
    W = e;
    return L.none;
  }
  let a = e;
  for (let e = 0; e < H.count; e += 1) {
    if (H.front[e] === 1) {
      if (a >= I.maxStack) {
        return L.stack;
      }
      U[a++] = H.cls[e];
    }
  }
  for (let e = 0; e < H.count; e += 1) {
    if (H.front[e] !== 1) {
      if (a === 0) {
        return L.backFace;
      }
      --a;
    }
  }
  W = a;
  return L.none;
}
function Oe() {
  let e = -1;
  let t = -1;
  for (let n = 0; n < H.count; n += 1) {
    let r = F[H.cls[n]];
    if (H.front[n] === 1) {
      t = Math.max(t, r);
    } else {
      e = Math.max(e, r);
    }
  }
  if (e >= 0) {
    return e;
  } else {
    return Math.max(0, t);
  }
}
function ke(e, t, n) {
  let r = F[n];
  if (r > 0) {
    return Math.min(I.hardSearchM, Math.max(0, e * t / r / 100) + I.searchMarginM);
  } else {
    return I.hardSearchM;
  }
}
var Ae = {
  firstWallT: () => -1
};
var je = new Float64Array(I.maxCrossings + 1);
var Me = new Float64Array(I.maxCrossings + 1);
var Ne = new Float64Array(I.maxCrossings + 1);
var K = 0;
function Pe(e) {
  for (let t = K - 1; t >= 0; --t) {
    if (e >= je[t]) {
      return Ne[t] + Math.max(0, e - je[t]) * Me[t];
    }
  }
  return 0;
}
function Fe(e, t, n) {
  let r = t;
  for (let t = 0; t < I.maxCrossings && n - r > 0; t += 1) {
    let t = e.firstWallT(G(r), z, n - r);
    if (t < 0) {
      return -1;
    }
    if ((e.lastWallObject?.() ?? null) !== null) {
      return r + t;
    }
    r += t + I.epsM;
  }
  return -1;
}
function Ie(e, t, n, r, i, a = false) {
  if (e.walls >= I.maxWalls) {
    return false;
  }
  let o = e.walls * 3;
  e.entries[o] = R.x + z.x * t;
  e.entries[o + 1] = R.y + z.y * t;
  e.entries[o + 2] = R.z + z.z * t;
  e.exits[o] = R.x + z.x * n;
  e.exits[o + 1] = R.y + z.y * n;
  e.exits[o + 2] = R.z + z.z * n;
  e.materials[e.walls] = r === 3 ? 0 : 1;
  e.classes[e.walls] = r;
  e.thin[e.walls] = +!!i;
  e.exitless[e.walls] = +!!a;
  e.walls += 1;
  return true;
}
function Le(e, t, n) {
  e.firstWallT(R, z, n + I.epsM);
  return t;
}
function q(e, t, n, r) {
  e.stop = n;
  e.queries = t.queries() - Te;
  return r;
}
function Re(e, t, n, r) {
  let i = n - I.epsM * 2;
  if (!e.castCrossing(G(i), z, I.thinExitSkipM + I.epsM * 2, H)) {
    return n;
  }
  let a = i + H.t;
  let o = false;
  let s = true;
  for (let e = 0; e < H.count; e += 1) {
    if (H.front[e] === 1) {
      o = true;
    }
    if (H.front[e] === 1 || H.cls[e] !== r) {
      s = false;
    }
  }
  if (o) {
    if (a <= n + 0.001) {
      return n - I.epsM * 3;
    } else {
      return n;
    }
  } else if (!s || a <= n || t.firstWallT(G(n + I.epsM), z, a - n) >= 0 && (t.lastWallObject?.() ?? null) !== null) {
    return n;
  } else {
    return a;
  }
}
function ze(e, t, n, r, i, a, o, s, c, l) {
  s.walls = 0;
  s.spentPct = 0;
  s.damageScale = 1;
  s.freeLayers = 0;
  s.sheets = 0;
  s.insideHits = 0;
  s.stop = L.none;
  s.queries = 0;
  Te = i.queries();
  let u = Math.sqrt(t.x * t.x + t.y * t.y + t.z * t.z);
  if (!(u > 0) || !(o >= 0)) {
    return O(e, t, n, r, o, c, l);
  }
  z.x = t.x / u;
  z.y = t.y / u;
  z.z = t.z / u;
  R.x = e.x;
  R.y = e.y;
  R.z = e.z;
  let d = I.energyPerStopping * a.stopping;
  let f = a.power;
  let p = f > 0 && Number.isFinite(f) && d > 0 && Number.isFinite(d);
  let m = 0;
  let h = 0;
  let g = 0;
  let _ = false;
  while (true) {
    let e = O(R, z, n, r, o - h, c, l);
    if (e.kind === `none`) {
      return q(s, i, L.none, e);
    }
    e.distanceM += h;
    if (e.kind === `bot`) {
      s.damageScale = s.walls > 0 ? k(s.spentPct) : 1;
      return q(s, i, L.none, e);
    }
    let t = e.distanceM - h;
    if ((r.lastWallObject?.() ?? null) !== null) {
      return q(s, i, L.object, e);
    }
    if (!p) {
      return q(s, i, L.impenetrable, e);
    }
    let a = Math.min(I.probeBackM, t);
    if (!i.castCrossing(G(t - a), z, I.probeBackM * 2, H)) {
      return q(s, i, L.unclassified, e);
    }
    let u = t - a + H.t;
    let v = De(0, true, _);
    _ = false;
    let y = d - m;
    let b = -1;
    let x = -1;
    let S = 0;
    let C = false;
    let w = 0;
    let T;
    let E = false;
    if (v === Ee) {
      T = H.cls[0];
      for (let e = 1; e < H.count; e += 1) {
        if (F[H.cls[e]] > F[T]) {
          T = H.cls[e];
        }
      }
      E = true;
    } else {
      if (v !== L.none) {
        return q(s, i, v, e);
      }
      w = W;
      if (w === 0) {
        return q(s, i, L.backFace, e);
      }
      T = U[0];
      for (let e = 1; e < w; e += 1) {
        if (F[U[e]] > F[T]) {
          T = U[e];
        }
      }
    }
    let D = Math.min(I.thinToleranceM, u);
    if (i.castThin(G(u - D), z, D + I.thinToleranceM, V) && V.front && V.cls === T) {
      let t = u - D + V.t;
      let n = Math.min(I.thinMaxM, ke(y, f, T));
      if (i.castThin(G(t + I.epsM), z, n, V) && !V.front && V.cls === T) {
        u = t;
        b = t + I.epsM + V.t;
        S = (b - u) * 100 * F[T] / f;
        if (!Number.isFinite(S)) {
          return q(s, i, L.impenetrable, e);
        }
        if (S >= y) {
          return q(s, i, L.energy, e);
        }
        x = Re(i, r, b, T);
        _ = x < b;
        C = true;
      }
    }
    if (b < 0 && E) {
      b = u;
      x = u;
      S = I.sheetM * 100 * F[T] / f;
      C = true;
      s.sheets += 1;
    }
    if (b < 0) {
      let a = u;
      let o = 0;
      for (K = 0;;) {
        if (o++ >= I.maxCrossings) {
          return q(s, i, L.stack, e);
        }
        let t = a + I.epsM;
        let n = ke(y - S, f, U[w - 1]);
        if (!i.castCrossing(G(t), z, n, H)) {
          return q(s, i, L.noExit, e);
        }
        let r = t + H.t;
        let c = Math.max(F[U[w - 1]], Oe()) * 100 / f;
        je[K] = a;
        Me[K] = c;
        Ne[K] = S;
        K += 1;
        S += (r - a) * c;
        if (!Number.isFinite(S)) {
          return q(s, i, L.impenetrable, e);
        }
        if (S >= y) {
          return q(s, i, L.energy, e);
        }
        a = r;
        let l = De(w);
        if (l !== L.none) {
          return q(s, i, l, e);
        }
        w = W;
        if (w === 0) {
          b = r;
          break;
        }
      }
      x = b;
      let p = O(G(u + I.epsM), z, n, Ae, b - u - I.epsM, c, l);
      if (p.kind === `bot`) {
        let n = u + I.epsM + p.distanceM;
        let a = Pe(n);
        let o = Fe(r, u + I.epsM, n);
        if (o >= 0) {
          return q(s, i, L.object, {
            kind: `wall`,
            point: {
              ...G(o)
            },
            distanceM: h + o
          });
        }
        if (a > 0) {
          if (g >= I.maxWalls) {
            return q(s, i, L.cap, Le(r, e, t));
          }
          g += 1;
          m += a;
          s.spentPct = m / d * 100;
          Ie(s, u, n, T, false, true);
        }
        p.distanceM = h + n;
        s.damageScale = s.walls > 0 ? k(s.spentPct) : 1;
        s.insideHits += 1;
        return q(s, i, L.none, p);
      }
    }
    if (!Number.isFinite(S)) {
      return q(s, i, L.impenetrable, e);
    }
    if (S >= y) {
      return q(s, i, L.energy, e);
    }
    if (S > 0) {
      if (g >= I.maxWalls || (g += 1, m += S, s.spentPct = m / d * 100, !Ie(s, u, b, T, C))) {
        return q(s, i, L.cap, Le(r, e, t));
      }
    } else {
      if (s.freeLayers >= I.maxFreeLayers) {
        return q(s, i, L.cap, e);
      }
      s.freeLayers += 1;
    }
    let A = x + I.epsM;
    R.x += z.x * A;
    R.y += z.y * A;
    R.z += z.z * A;
    h += A;
    if (h >= o) {
      return q(s, i, L.none, we);
    }
  }
}
var Be = {
  power: 1,
  stopping: 1
};
var Ve = _e.weapons ?? {};
var He = e => typeof e == `number` && Number.isFinite(e) && e > 0;
var Ue = e => typeof e == `string` ? e : ``;
function We(e, n, r) {
  if (v(e)) {
    return t[e]?.wallPenetration ?? `medium`;
  } else if (n > 1 || r > 1) {
    return `high`;
  } else if (n < 1 || r < 1) {
    return `low`;
  } else {
    return `medium`;
  }
}
function Ge(e) {
  let t = Ve[e];
  if (!t || typeof t != `object`) {
    return null;
  }
  let n = t.power?.value;
  let r = t.stopping?.value;
  let i = n === null ? Be.power : n;
  let a = r === null ? Be.stopping : r;
  if (!He(i) || !He(a)) {
    return null;
  }
  let o = t.pellets ?? 1;
  if (!He(o) || !Number.isInteger(o)) {
    return null;
  }
  let s = t.power?.verified === true && t.stopping?.verified === true;
  let c = t.applyPostPenetrationAirDropoff?.value === true;
  let l = t.postPenetrationAirDropoffDistance?.value;
  let u = `${Ue(t.power?.source)}; ${Ue(t.stopping?.source)}`;
  return Object.freeze({
    power: i,
    stopping: a,
    airDropoffM: c && He(l) ? l / 100 : null,
    pellets: o,
    verified: s,
    source: s ? u : `varsayim 1,0 / 1,0 (${u})`,
    label: We(e, i, a)
  });
}
var Ke = Object.freeze(Object.fromEntries(a.map(e => [e, Ge(e)]).filter(e => e[1] !== null)));
function qe(e) {
  if (Se) {
    return Ke[e] ?? null;
  } else {
    return null;
  }
}
var Je = Object.freeze({
  down: false,
  pressed: false,
  toggle: false
});
function Ye(e) {
  let t = e.weapon;
  return e.alive && e.action === `none` && e.holstered !== true && e.slotLocked !== true && e.loadout.slot === `primary` && t.reloadMs <= 0 && t.equipMs <= 0 && e.gunRaise >= 1;
}
function Xe(e) {
  if (e.holstered === true || e.slotLocked === true) {
    return `blocked`;
  } else if (Ye(e)) {
    return `ready`;
  } else {
    return `wait`;
  }
}
function Ze(e, t, n, r, i = true) {
  if (e.ads === undefined) {
    if (n === undefined) {
      return;
    }
    e.ads = M();
  }
  let a = d(t, e.weapon.classId).ads;
  if (a !== null) {
    ge(e.ads, n ?? Je, i ? Xe(e) : `wait`, a, r, e.weapon.rt.cooldownMs > 0);
  }
}
function Qe(e, t) {
  let n = e.ads;
  if (n === undefined || !(n.amount > 0)) {
    return e.runSpeed;
  }
  let r = d(t, e.weapon.classId).ads;
  if (r === null) {
    return e.runSpeed;
  } else {
    return e.runSpeed * he(r, n.amount);
  }
}
function $e(e, t) {
  let n = e.ads;
  if (n === undefined || n.phase !== `in` && n.phase !== `zoomed`) {
    return false;
  }
  let r = d(t, e.weapon.classId).ads;
  return r !== null && r.breakZoomOnFire && me(n, r);
}
function et(t, n) {
  return t.spareGun === undefined || e(t.weapon.classId) === n;
}
function tt(e, t) {
  let n = e.abilityGun !== undefined && rt(e) !== null;
  if (et(e, t)) {
    return n;
  }
  let r = e.weapon;
  r.reloadMs = 0;
  e.weapon = e.spareGun;
  e.spareGun = r;
  if (e.ads !== undefined) {
    e.ads = M();
  }
  return true;
}
function nt(e, t) {
  if (e.abilityGun !== undefined) {
    rt(e);
  }
  let n = e.weapon;
  n.reloadMs = 0;
  e.abilityGun = {
    stowed: n,
    slot: e.loadout.slot
  };
  e.weapon = t;
  se(e.loadout);
  if (e.ads !== undefined) {
    e.ads = M();
  }
}
function rt(e) {
  let t = e.abilityGun;
  if (t === undefined) {
    return null;
  } else {
    e.weapon = t.stowed;
    delete e.abilityGun;
    if (e.ads !== undefined) {
      e.ads = M();
    }
    return t.slot;
  }
}
var it = 0.000001;
function at(e, t, n, r) {
  if (r.kit === undefined) {
    return 120;
  }
  let i = r.kit.blockRayT(t, n, 120, e.isPlayer);
  if (i < 120) {
    return Math.max(0, i);
  } else {
    return 120;
  }
}
var ot = Object.freeze([]);
var st = Object.freeze([]);
var J = new Int32Array(1);
var ct = E();
var lt = Ce();
function ut(e, t, n = i) {
  let r = {
    world: e,
    bodies: t,
    targetsFor: [],
    hitTargetsFor: null,
    simMs: 0,
    firing: n
  };
  ft(r, null);
  return r;
}
function dt(e, t) {
  ft(e, t);
}
function ft(e, t) {
  let n = e.bodies;
  let r = n.reduce((e, t) => t.id > e ? t.id : e, 0);
  let i = [];
  for (let e = 0; e <= r; e += 1) {
    i.push([]);
  }
  for (let e of n) {
    for (let r of n) {
      if (r.side !== e.side && (t === null || t(r))) {
        i[e.id].push({
          botId: r.id,
          parts: r.parts
        });
      }
    }
  }
  let a = null;
  if (n.some(e => e.hitShapes !== null)) {
    a = [];
    for (let e = 0; e <= r; e += 1) {
      a.push([]);
    }
    for (let e of n) {
      for (let r of n) {
        if (r.side !== e.side && (t === null || !!t(r))) {
          a[e.id].push(r.hitShapes === null ? {
            botId: r.id,
            parts: r.parts
          } : {
            botId: r.id,
            shapes: r.hitShapes
          });
        }
      }
    }
  }
  e.targetsFor = i;
  e.hitTargetsFor = a;
}
function pt(e, t) {
  let n = t > 0 ? t : 0;
  let r = n < e.shield ? n : e.shield;
  e.shield -= r;
  let i = n - r;
  let a = i < e.hp ? i : e.hp;
  e.hp -= a;
  let o = e.hp <= it;
  if (o) {
    e.hp = 0;
  }
  return {
    toShield: r,
    toHp: a,
    killed: o
  };
}
function mt(e, t, n, r, i, a, o, s) {
  let c = o.kit === undefined ? i : o.kit.damage(t, i, e.id, n, a, s);
  if (o.kit !== undefined && !(c > 0)) {
    return null;
  }
  let l = t.lastHit;
  l.seq += 1;
  l.zone = n;
  l.fromX = e.move.x;
  l.fromZ = e.move.z;
  l.shape = r;
  l.damage = c;
  return pt(t, c);
}
function ht(e) {
  let t = e.weapon;
  return e.alive && e.action === `none` && e.holstered !== true && e.loadout.slot === `primary` && t.reloadMs <= 0 && t.equipMs <= 0 && t.ammo > 0 && e.gunRaise >= 1;
}
function gt(e, t, n, r = null, i = te) {
  let a = j(g(e), e.runSpeed, t, i);
  e.movementState = a;
  if (a === `accurate`) {
    e.moveError = 0;
  } else {
    let t = i.moveErrorRiseMs;
    let r = t > 0 ? e.moveError + n / t : 1;
    e.moveError = r < 1 ? r : 1;
  }
  S(e, r, n);
}
function _t(e, t, n) {
  let r = e.firingErrorScale;
  if (r === undefined) {
    return m(e, t, n);
  } else {
    return f(e, t, n, r);
  }
}
var vt = new Map();
function yt(e, t) {
  let n = Ct(e, t);
  let r = e.gunTuning?.fireRateScale;
  if (r === undefined || r === 1 || !(r > 0)) {
    return n;
  } else {
    return xt(n, r);
  }
}
var bt = new Map();
function xt(e, t) {
  let n = bt.get(e);
  if (n === undefined || n.fireIntervalMs !== e.fireIntervalMs / t) {
    n = {
      ...e,
      fireIntervalMs: e.fireIntervalMs / t
    };
    bt.set(e, n);
  }
  return n;
}
function St(e, t, n, r) {
  let i = e.gunTuning?.recoveryRateScale;
  if (i === undefined || t || e.weapon.rt.msSinceShot < n) {
    return r;
  } else {
    return r * i;
  }
}
function Ct(e, t) {
  let n = h(e.weapon.classId);
  let r = e.ads !== undefined && e.ads.phase === `zoomed` ? t.ads : null;
  if (r === null || !(r.fireRateMultiplier > 0) || r.fireRateMultiplier === 1) {
    return n;
  }
  let i = vt.get(n);
  if (i === undefined || i.fireIntervalMs !== n.fireIntervalMs / r.fireRateMultiplier) {
    i = {
      ...n,
      fireIntervalMs: n.fireIntervalMs / r.fireRateMultiplier
    };
    vt.set(n, i);
  }
  return i;
}
function wt(e, t, i, a, o) {
  let l = e.weapon;
  let d = i.firing;
  let f = p(d, l.classId, e.ads);
  let m = yt(e, f);
  let h = ht(e);
  let g = h ? _t(e, f, d.tuning) : 0;
  let _ = T();
  let v = s(l.firing);
  if (h && t && c(l.classId)) {
    Dt(l, a);
  }
  let y = r(l.rt, m, h && t, a);
  if (y) {
    let t = o.length;
    Ht(e, g, _, v, i, o);
    u(e, f, d.tuning);
    Ot(e, i, o, t);
    $e(e, d);
  }
  if (y && e.ads !== undefined) {
    e.adsShotIntervalMs = m.fireIntervalMs;
  }
  let b = e.ads === undefined ? m.fireIntervalMs : e.adsShotIntervalMs ?? m.fireIntervalMs;
  n(e, f, d.tuning, y, b, St(e, y, b, a));
  return y;
}
function Tt(e, t, n) {
  let r = e.weapon;
  if (!e.alive || e.action !== `none` || e.holstered === true || e.loadout.slot !== `primary` || r.reloadMs > 0 || r.equipMs > 0 || e.gunRaise < 1) {
    return false;
  }
  let i = b(e, Ft);
  let a = zt(e, It);
  n.push({
    type: `shot`,
    atMs: t.simMs,
    shooterId: e.id,
    origin: {
      x: i.x,
      y: i.y,
      z: i.z
    },
    dir: {
      x: a.x,
      y: a.y,
      z: a.z
    },
    accurate: true,
    spreadDeg: 0,
    burstIndex: 0,
    suppress: true
  });
  $(e, h(r.classId).silenced ? `gunshotSilenced` : `gunshot`, t, n);
  let o = at(e, i, a, t);
  let s = t.world.sight.resolveShot(i, a, [], o);
  if (s.kind === `wall`) {
    n.push({
      type: `impact`,
      atMs: t.simMs,
      shooterId: e.id,
      point: s.point
    });
  } else if (t.kit !== undefined && o < 120) {
    t.kit.onBlocked(e.id, i, a, o, n);
  }
  return true;
}
function Et(e) {
  if (!c(e)) {
    return t[o(e)].wallPenetration;
  }
  let n = l(e)?.json.wallPenetration;
  if (n != null && (n.stoppingDistanceMultiplier > 1 || n.powerMultiplier > 1)) {
    return `high`;
  } else {
    return `medium`;
  }
}
function Dt(e, t) {
  if (!c(e.classId)) {
    return;
  }
  let n = l(e.classId);
  if (n === null || n.heldFireIntervalMs === null) {
    return;
  }
  let r = e.rt;
  if (!r.semiArmed && r.msSinceShot + t >= n.heldFireIntervalMs) {
    r.semiArmed = true;
  }
}
function Ot(e, t, n, r) {
  --e.weapon.ammo;
  if (t.refillOnKillId === e.id && kt(n, r, e.id)) {
    At(e);
  }
  if (e.weapon.ammo <= 0) {
    jt(e, t, n);
  }
}
function kt(e, t, n) {
  for (let r = t; r < e.length; r += 1) {
    let t = e[r];
    if (t.type === `kill` && t.shooterId === n && t.targetId !== n) {
      return true;
    }
  }
  return false;
}
function At(e) {
  for (let t of [e.weapon, e.spareGun]) {
    if (t !== undefined) {
      t.ammo = _(t.classId);
      t.reloadMs = 0;
    }
  }
}
function jt(e, t, n) {
  let r = e.weapon;
  if (e.abilityGun !== undefined || !e.alive || e.action !== `none` || e.loadout.slot !== `primary` || r.reloadMs > 0 || r.equipMs > 0 || e.holstered === true || r.ammo >= _(r.classId)) {
    return false;
  } else {
    r.reloadMs = h(r.classId).reloadMs;
    n.push({
      type: `reloadStart`,
      atMs: t.simMs,
      id: e.id
    });
    $(e, `reload`, t, n);
    return true;
  }
}
function Mt(e, t, n) {
  if (e.alive) {
    if (e.equipTotalMs !== undefined) {
      e.equipTotalMs = 0;
    }
    if (e.adsShotIntervalMs !== undefined) {
      e.adsShotIntervalMs = undefined;
    }
    if (e.loadout.slot === `melee`) {
      e.loadout.meleeEquipMs = ue.equipMs;
      de(e.loadout);
      $(e, `equip`, t, n);
      return;
    }
    e.weapon.equipMs = h(e.weapon.classId).equipMs;
    e.weapon.reloadMs = 0;
    $(e, `equip`, t, n);
  }
}
function Nt(e, t, n, r) {
  let i = e.weapon;
  if (!e.alive) {
    return;
  }
  let a = e.gunTuning;
  let o = a === undefined ? t : t / a.reloadTimeScale;
  if (i.reloadMs > 0) {
    let t = c(i.classId) ? l(i.classId) : null;
    if (t !== null && t.reloadMs - (i.reloadMs - o) >= t.reloadLoadMs && t.reloadMs - i.reloadMs < t.reloadLoadMs) {
      i.ammo = _(i.classId);
    }
    i.reloadMs -= o;
    if (i.reloadMs <= 0) {
      i.reloadMs = 0;
      i.ammo = _(i.classId);
      r.push({
        type: `reloadDone`,
        atMs: n.simMs,
        id: e.id
      });
    }
  }
  if (i.equipMs > 0) {
    i.equipMs -= a === undefined ? t : t / a.drawTimeScale;
    if (i.equipMs < 0) {
      i.equipMs = 0;
    }
  }
  if (e.action !== `none` || e.holstered === true) {
    e.gunRaise = 0;
  } else {
    let t = e.equipTotalMs !== undefined && e.equipTotalMs > 0 ? e.equipTotalMs : h(i.classId).equipMs;
    e.gunRaise = i.equipMs > 0 && t > 0 ? 1 - i.equipMs / t : 1;
  }
}
var Pt = Math.PI / 180;
var Ft = {
  x: 0,
  y: 0,
  z: 0
};
var It = {
  x: 0,
  y: 0,
  z: 0
};
var Lt = {
  yawDeg: 0,
  pitchDeg: 0
};
var Rt = {
  dYawDeg: 0,
  dPitchDeg: 0
};
function zt(e, t) {
  let n = x(e.move.yawDeg, e.move.pitchDeg, e.weapon.recoil, Lt, 1);
  return A(n.yawDeg, n.pitchDeg, t);
}
function Bt(e) {
  let t = ee(e.weapon.spreadRng);
  e.weapon.spreadRng = t.state;
  return t.value;
}
function Vt(e, t, n, r) {
  let i = zt(e, r);
  if (t <= 0) {
    return i;
  }
  w(t, n, Bt(e), Bt(e), Rt);
  let a = Lt.yawDeg * Pt;
  let o = Math.cos(a);
  let s = Math.sin(a);
  let c = -s * i.y;
  let l = s * i.x - o * i.z;
  let u = o * i.y;
  let d = Math.tan(Rt.dYawDeg * Pt);
  let f = Math.tan(Rt.dPitchDeg * Pt);
  let p = i.x + o * d + c * f;
  let m = i.y + l * f;
  let h = i.z + s * d + u * f;
  let g = Math.sqrt(p * p + m * m + h * h);
  r.x = p / g;
  r.y = m / g;
  r.z = h / g;
  return r;
}
function Ht(e, t, n, r, i, a) {
  let o = b(e, Ft);
  let s = Vt(e, t, n, It);
  let c = e.movementState === `accurate` && e.move.grounded;
  a.push({
    type: `shot`,
    atMs: i.simMs,
    shooterId: e.id,
    origin: {
      x: o.x,
      y: o.y,
      z: o.z
    },
    dir: {
      x: s.x,
      y: s.y,
      z: s.z
    },
    accurate: c,
    spreadDeg: t,
    burstIndex: r
  });
  $(e, h(e.weapon.classId).silenced ? `gunshotSilenced` : `gunshot`, i, a);
  e.shotSeq += 1;
  let l = i.hitTargetsFor;
  J[0] = -1;
  let u = e.isPlayer ? i.world.penetration ?? null : null;
  let d = e.isPlayer && i.world.kind === `valorant`;
  let f = e.isPlayer ? i.world.wallbangV2 ?? null : null;
  let p = f === null ? null : qe(e.weapon.classId);
  let m = p === null ? null : f;
  let g = m === null ? ct : lt;
  ct.walls = 0;
  ct.damageScale = 1;
  let _ = i.kit;
  let v = at(e, o, s, i);
  let y = _ !== undefined && !e.isPlayer && _.playerUntouchable();
  let x = l === null ? null : y ? st : l[e.id];
  let S = y ? ot : i.targetsFor[e.id];
  let w = m !== null && p !== null ? ze(o, s, x ?? S, i.world.sight, m, p, v, lt, J) : u !== null || d ? D(o, s, x ?? S, i.world.sight, u, Et(e.weapon.classId), v, ct, J, undefined, d) : x === null ? i.world.sight.resolveShot(o, s, S, v) : O(o, s, x, i.world.sight, v, J);
  let T = g.walls;
  for (let t = 0; t < T; t += 1) {
    let n = t * 3;
    let {
      entries: r,
      exits: o
    } = g;
    let s = g.materials[t] === 1;
    let c = {
      x: r[n],
      y: r[n + 1],
      z: r[n + 2]
    };
    let l = {
      x: o[n],
      y: o[n + 1],
      z: o[n + 2]
    };
    let u = g.exitless?.[t] !== 1;
    if (s) {
      a.push({
        type: `impact`,
        atMs: i.simMs,
        shooterId: e.id,
        point: c,
        wallbang: `entry`,
        material: `concrete`
      });
      if (u) {
        a.push({
          type: `impact`,
          atMs: i.simMs,
          shooterId: e.id,
          point: l,
          wallbang: `exit`,
          material: `concrete`
        });
      }
    } else {
      a.push({
        type: `impact`,
        atMs: i.simMs,
        shooterId: e.id,
        point: c,
        wallbang: `entry`
      });
      if (u) {
        a.push({
          type: `impact`,
          atMs: i.simMs,
          shooterId: e.id,
          point: l,
          wallbang: `exit`
        });
      }
    }
  }
  let E = J[0];
  if (_ !== undefined) {
    if (w.kind === `none` && v < 120) {
      _.onBlocked(e.id, o, s, v, a);
    }
    if (e.isPlayer) {
      _.onPlayerShot(o, s, w.kind === `none` ? v : w.distanceM, w.kind === `bot` ? w.botId : -1, e.weapon.classId, 0, a);
    }
  }
  if (w.kind === `none`) {
    return;
  }
  if (w.kind === `wall`) {
    if (T > 0) {
      a.push({
        type: `impact`,
        atMs: i.simMs,
        shooterId: e.id,
        point: w.point,
        wallbang: `after`
      });
    } else {
      a.push({
        type: `impact`,
        atMs: i.simMs,
        shooterId: e.id,
        point: w.point
      });
    }
    let t = i.dynamics ? i.world.sight.lastWallObject?.() ?? null : null;
    if (t !== null && i.dynamics) {
      let n = Math.hypot(w.point.x - o.x, w.point.y - o.y, w.point.z - o.z);
      i.dynamics.damage(t, C(h(e.weapon.classId), `body`, n), i.simMs, a);
    }
    return;
  }
  let k = Qt(i, w.botId);
  if (k === null || !k.alive) {
    return;
  }
  let A = C(h(e.weapon.classId), w.zone, w.distanceM);
  let ee = T > 0 ? g.damageScale : 1;
  let te = T > 0 ? Math.max(1, Math.round(A * ee)) : A;
  let j = mt(e, k, w.zone, E, te, w.point, i, a);
  if (j !== null) {
    a.push({
      type: `hit`,
      atMs: i.simMs,
      shooterId: e.id,
      targetId: k.id,
      zone: w.zone,
      damage: j.toShield + j.toHp,
      point: w.point,
      distanceM: w.distanceM,
      ...(T > 0 ? {
        throughWall: true,
        walls: T,
        damageScale: ee
      } : {})
    });
    if (j.killed) {
      Ut(k, e.id, w.zone, w.point, w.distanceM, i, a, undefined, undefined, T > 0);
    }
  }
}
function Ut(e, t, n, r, i, a, o, s, c, l, u) {
  e.alive = false;
  e.hp = 0;
  e.diedAtMs = a.simMs;
  if (e.hitShapes !== null) {
    e.hitShapes.active = false;
  }
  y(e, s === `fall`);
  e.action = `none`;
  e.weapon.reloadMs = 0;
  e.move.vx = 0;
  e.move.vz = 0;
  let d = {
    x: r.x,
    y: r.y,
    z: r.z
  };
  if (u === undefined) {
    if (c === undefined) {
      if (s === undefined && l === true) {
        o.push({
          type: `kill`,
          atMs: a.simMs,
          shooterId: t,
          targetId: e.id,
          zone: n,
          point: d,
          distanceM: i,
          throughWall: true
        });
      } else if (s === undefined) {
        o.push({
          type: `kill`,
          atMs: a.simMs,
          shooterId: t,
          targetId: e.id,
          zone: n,
          point: d,
          distanceM: i
        });
      } else {
        o.push({
          type: `kill`,
          atMs: a.simMs,
          shooterId: t,
          targetId: e.id,
          zone: n,
          point: d,
          distanceM: i,
          cause: s
        });
      }
    } else {
      o.push({
        type: `kill`,
        atMs: a.simMs,
        shooterId: t,
        targetId: e.id,
        zone: n,
        point: d,
        distanceM: i,
        weapon: c
      });
    }
  } else {
    o.push({
      type: `kill`,
      atMs: a.simMs,
      shooterId: t,
      targetId: e.id,
      zone: n,
      point: d,
      distanceM: i,
      weapon: `ability`,
      abilityId: u
    });
  }
}
function Wt(e, t, n, r) {
  if (!e.alive || e.action !== `none` || e.holstered === true || e.slotLocked === true) {
    return false;
  } else if (t !== `melee` && tt(e, t)) {
    se(e.loadout);
    e.runSpeed = h(e.weapon.classId).runSpeed;
    Mt(e, n, r);
    return true;
  } else if (t === `melee`) {
    if (e.abilityGun !== undefined) {
      rt(e);
    }
    if (ne(e.loadout)) {
      e.weapon.reloadMs = 0;
      e.runSpeed = ue.runSpeedMps;
      $(e, `equip`, n, r);
      return true;
    } else {
      return false;
    }
  } else if (se(e.loadout)) {
    e.runSpeed = h(e.weapon.classId).runSpeed;
    Mt(e, n, r);
    return true;
  } else {
    return false;
  }
}
var Y = ce();
var X = ae();
var Z = null;
var Q = null;
var Gt = (e, t, n) => {
  let r = Q;
  let i = Z;
  let a = r.hitTargetsFor;
  if (a === null) {
    return r.world.sight.resolveShot(e, t, r.targetsFor[i.id], n);
  } else {
    return O(e, t, a[i.id], r.world.sight, n);
  }
};
function Kt(e, t, n, r, i, a) {
  if (!e.alive || e.loadout.slot !== `melee` || e.holstered === true || e.slotLocked === true) {
    return false;
  }
  let o = e.action !== `none`;
  ie(e.loadout, t && !o, n && !o, i, Y);
  if (Y.started !== null) {
    a.push({
      type: `meleeSwing`,
      atMs: r.simMs,
      id: e.id,
      kind: Y.started,
      combo: Y.startedCombo
    });
    $(e, `meleeSwing`, r, a);
  }
  return Y.strike !== null && qt(e, Y.strike, r, a);
}
function qt(e, t, n, r) {
  let i = re(t);
  let a = b(e, Ft);
  let o = zt(e, It);
  Z = e;
  Q = n;
  oe(a, o, i.reachM, i.radiusM, Gt, X);
  Z = null;
  Q = null;
  if (!X.hit) {
    if (n.dynamics) {
      Jt(e, a, o, i.reachM, i.damage, n, r);
    }
    return false;
  }
  let s = Qt(n, X.botId);
  if (s === null || !s.alive) {
    return false;
  }
  let c = le(e.move.x, e.move.z, s.move.x, s.move.z, s.move.yawDeg);
  let l = c ? i.backstabDamage : i.damage;
  let u = {
    x: X.point.x,
    y: X.point.y,
    z: X.point.z
  };
  let d = mt(e, s, `body`, -1, l, u, n, r);
  return d === null || (r.push({
    type: `hit`,
    atMs: n.simMs,
    shooterId: e.id,
    targetId: s.id,
    zone: `body`,
    damage: d.toShield + d.toHp,
    point: u,
    distanceM: X.distanceM,
    weapon: `melee`,
    backstab: c
  }), d.killed && (Ut(s, e.id, `body`, u, X.distanceM, n, r, undefined, `melee`), n.refillOnKillId === e.id && At(e)), true);
}
function Jt(e, t, n, r, i, a, o) {
  let s = a.dynamics;
  if (!s) {
    return;
  }
  Z = e;
  Q = a;
  let c = Gt(t, n, r);
  Z = null;
  Q = null;
  if (c.kind !== `wall`) {
    return;
  }
  let l = a.world.sight.lastWallObject?.() ?? null;
  if (l !== null) {
    s.damage(l, i, a.simMs, o);
  }
}
function Yt(e, t, n, r, i, a, o) {
  let s = Xt(e, t, a, 120);
  n.push({
    type: `jettThrow`,
    atMs: t.simMs,
    id: e.id,
    origin: s.origin,
    dir: s.dir,
    end: s.end,
    index: r,
    burst: i,
    hit: s.target === null ? -1 : s.target.id
  });
  return Zt(e, s, t, n, o, i ? `bladeBurst` : `blade`);
}
function Xt(e, t, n, r) {
  let i = b(e, Ft);
  let a = A(e.move.yawDeg + (n ? n.yawDeg : 0), e.move.pitchDeg + (n ? n.pitchDeg : 0), It);
  let o = t.hitTargetsFor;
  J[0] = -1;
  let s = o === null ? t.world.sight.resolveShot(i, a, t.targetsFor[e.id], r) : O(i, a, o[e.id], t.world.sight, r, J);
  let c = s.kind === `bot` ? Qt(t, s.botId) : null;
  return {
    origin: {
      x: i.x,
      y: i.y,
      z: i.z
    },
    dir: {
      x: a.x,
      y: a.y,
      z: a.z
    },
    end: s.kind === `none` ? {
      x: i.x + a.x * r,
      y: i.y + a.y * r,
      z: i.z + a.z * r
    } : {
      x: s.point.x,
      y: s.point.y,
      z: s.point.z
    },
    result: s,
    shape: J[0],
    target: c !== null && c.alive ? c : null
  };
}
function Zt(e, t, n, r, i, a, o) {
  let {
    result: s,
    target: c
  } = t;
  if (s.kind === `wall`) {
    r.push({
      type: `impact`,
      atMs: n.simMs,
      shooterId: e.id,
      point: s.point
    });
    let t = n.dynamics ? n.world.sight.lastWallObject?.() ?? null : null;
    if (t !== null && n.dynamics) {
      n.dynamics.damage(t, i(`body`), n.simMs, r);
    }
    return false;
  }
  if (s.kind !== `bot` || c === null) {
    return false;
  }
  let l = mt(e, c, s.zone, t.shape, i(s.zone), s.point, n, r);
  return l !== null && (r.push({
    type: `hit`,
    atMs: n.simMs,
    shooterId: e.id,
    targetId: c.id,
    zone: s.zone,
    damage: l.toShield + l.toHp,
    point: s.point,
    distanceM: s.distanceM,
    weapon: a,
    ...(o === undefined ? {} : {
      abilityId: o
    })
  }), l.killed && Ut(c, e.id, s.zone, s.point, s.distanceM, n, r, undefined, a, undefined, o), l.killed);
}
function Qt(e, t) {
  let n = e.bodies;
  for (let e = 0; e < n.length; e += 1) {
    if (n[e].id === t) {
      return n[e];
    }
  }
  return null;
}
function $(e, t, n, r) {
  r.push({
    type: `sound`,
    atMs: n.simMs,
    sourceId: e.id,
    kind: t,
    pos: {
      x: e.move.x,
      y: e.move.feetY,
      z: e.move.z
    }
  });
}
export { Ze as S, rt as _, wt as a, $e as b, Kt as c, Mt as d, jt as f, gt as g, Yt as h, ut as i, Wt as l, Tt as m, pt as n, yt as o, Nt as p, ht as r, Ut as s, zt as t, dt as u, nt as v, Qe as x, tt as y };