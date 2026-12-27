import { c as e, d as t, f as n, l as r, o as i, s as a, u as o } from "./responsiveFeel-D8_YjTRz.js";
import { a as s, c, i as l, l as u, n as d, o as f, r as p, t as m, u as h } from "./pose-BRSysWUq.js";
import { F as g, N as _, P as v, _ as y, a as b, n as x } from "./clutchMovement-C4gHcT_q.js";
import { H as S, V as C, W as ee, d as te, f as ne, ut as re } from "./skirmishConstants-BvEkFxBP.js";
import { h as ie, r as ae } from "./arena2BodyMetrics-CLq1dNm8.js";
import { a as oe, i as se, o as ce } from "./skirmishMannequin-CwPz7IF4.js";
import { n as le, r as ue } from "./skirmishRandom-DFue-6J2.js";
import { n as w, r as de, t as T } from "./ueRichCurve-DVV2y5h4.js";
import { s as fe } from "./skirmishMovement-Cjbe_fNI.js";
import { n as pe } from "./clutchMelee-CA1nKTYx.js";
function me(e, t) {
  if (e.frames <= 1 || e.length <= 0) {
    return 0;
  }
  let n = t / e.length * (e.frames - 1);
  if (n <= 0) {
    return 0;
  } else if (n >= e.frames - 1) {
    return e.frames - 1;
  } else {
    return n;
  }
}
var E = new Float64Array(3);
function he(e, t, n, r, i, a) {
  E[0] = i;
  ge(e, t, n, r, a);
}
function ge(e, t, n, r, i) {
  let a = me(t, E[0]);
  let s = Math.floor(a);
  let c = s + 1 < t.frames ? s + 1 : s;
  let l = a - s;
  let u = t.additive !== `none`;
  let d = n.refPos[r];
  let {
    rotData: f,
    posData: p
  } = t;
  let {
    indices: m,
    count: h
  } = i;
  for (let r = 0; r < h; r++) {
    let i = m[r];
    let a = i * 4;
    let h = i * 3;
    let g = t.rotMode[i];
    if (g === 2) {
      let n = t.rotStart[i] * 4;
      if (l === 0 || c === s) {
        let t = n + s * 4;
        e.rot[a] = f[t];
        e.rot[a + 1] = f[t + 1];
        e.rot[a + 2] = f[t + 2];
        e.rot[a + 3] = f[t + 3];
      } else {
        o(e.rot, a, f, n + s * 4, f, n + c * 4, l);
      }
    } else if (g === 1) {
      let n = t.rotStart[i] * 4;
      e.rot[a] = f[n];
      e.rot[a + 1] = f[n + 1];
      e.rot[a + 2] = f[n + 2];
      e.rot[a + 3] = f[n + 3];
    } else if (u) {
      e.rot[a] = 0;
      e.rot[a + 1] = 0;
      e.rot[a + 2] = 0;
      e.rot[a + 3] = 1;
    } else {
      e.rot[a] = n.refRot[a];
      e.rot[a + 1] = n.refRot[a + 1];
      e.rot[a + 2] = n.refRot[a + 2];
      e.rot[a + 3] = n.refRot[a + 3];
    }
    let _ = t.posMode[i];
    if (_ === 2) {
      let n = t.posStart[i] * 3;
      let r = n + s * 3;
      let a = n + c * 3;
      let o = 1 - l;
      e.pos[h] = p[r] * o + p[a] * l;
      e.pos[h + 1] = p[r + 1] * o + p[a + 1] * l;
      e.pos[h + 2] = p[r + 2] * o + p[a + 2] * l;
    } else if (_ === 1) {
      let n = t.posStart[i] * 3;
      e.pos[h] = p[n];
      e.pos[h + 1] = p[n + 1];
      e.pos[h + 2] = p[n + 2];
    } else if (u) {
      e.pos[h] = 0;
      e.pos[h + 1] = 0;
      e.pos[h + 2] = 0;
    } else {
      e.pos[h] = d[h];
      e.pos[h + 1] = d[h + 1];
      e.pos[h + 2] = d[h + 2];
    }
  }
  if (t.rootMotion && !u && h > 0 && m[0] === 0) {
    e.rot[0] = n.refRot[0];
    e.rot[1] = n.refRot[1];
    e.rot[2] = n.refRot[2];
    e.rot[3] = n.refRot[3];
    e.pos[0] = d[0];
    e.pos[1] = d[1];
    e.pos[2] = d[2];
  }
}
function _e(e, t, n, r, i) {
  let a = me(t, E[0]);
  let s = Math.floor(a);
  let c = s + 1 < t.frames ? s + 1 : s;
  let l = a - s;
  let u = t.additive !== `none`;
  let d = i * 4;
  let f = i * 3;
  let p = t.rotMode[i];
  if (p === 2) {
    let n = t.rotStart[i] * 4;
    if (l === 0 || c === s) {
      let r = n + s * 4;
      e[3] = t.rotData[r];
      e[4] = t.rotData[r + 1];
      e[5] = t.rotData[r + 2];
      e[6] = t.rotData[r + 3];
    } else {
      o(e, 3, t.rotData, n + s * 4, t.rotData, n + c * 4, l);
    }
  } else if (p === 1) {
    let n = t.rotStart[i] * 4;
    e[3] = t.rotData[n];
    e[4] = t.rotData[n + 1];
    e[5] = t.rotData[n + 2];
    e[6] = t.rotData[n + 3];
  } else if (u) {
    e[3] = 0;
    e[4] = 0;
    e[5] = 0;
    e[6] = 1;
  } else {
    e[3] = n.refRot[d];
    e[4] = n.refRot[d + 1];
    e[5] = n.refRot[d + 2];
    e[6] = n.refRot[d + 3];
  }
  let m = t.posMode[i];
  if (m === 2) {
    let n = t.posStart[i] * 3;
    let r = n + s * 3;
    let a = n + c * 3;
    let o = 1 - l;
    e[0] = t.posData[r] * o + t.posData[a] * l;
    e[1] = t.posData[r + 1] * o + t.posData[a + 1] * l;
    e[2] = t.posData[r + 2] * o + t.posData[a + 2] * l;
  } else if (m === 1) {
    let n = t.posStart[i] * 3;
    e[0] = t.posData[n];
    e[1] = t.posData[n + 1];
    e[2] = t.posData[n + 2];
  } else if (u) {
    e[0] = 0;
    e[1] = 0;
    e[2] = 0;
  } else {
    let t = n.refPos[r];
    e[0] = t[f];
    e[1] = t[f + 1];
    e[2] = t[f + 2];
  }
}
var D = new Float64Array(7);
var O = new Float64Array(7);
function ve(e, t, n, r, i, a) {
  E[1] = i;
  E[2] = a;
  ye(e, t, n, r);
}
function ye(r, i, a, o) {
  E[0] = E[1];
  _e(D, i, a, o, 0);
  E[0] = E[2];
  _e(O, i, a, o, 0);
  O[0] -= D[0];
  O[1] -= D[1];
  O[2] -= D[2];
  D[3] = -D[3];
  D[4] = -D[4];
  D[5] = -D[5];
  n(r, 0, D, 3, O, 0);
  e(r, 3, D, 3, O, 3);
  t(r, 3);
}
function be(r, i) {
  let a = i[0];
  let o = i[1];
  let s = i[2];
  D[0] = a;
  D[1] = o;
  D[2] = s;
  n(O, 0, r, 3, D, 0);
  r[0] += O[0];
  r[1] += O[1];
  r[2] += O[2];
  e(r, 3, r, 3, i, 3);
  t(r, 3);
}
function xe(e) {
  e[0] = 0;
  e[1] = 0;
  e[2] = 0;
  e[3] = 0;
  e[4] = 0;
  e[5] = 0;
  e[6] = 1;
}
function Se(e, t, n = 120) {
  let r = e > 0 && t !== `none` ? Math.ceil(e * n) + 2 : 1;
  return {
    duration: e,
    type: t,
    values: new Float64Array(r),
    times: new Float64Array(r),
    now: 0,
    count: 0,
    head: 0,
    input: 0,
    value: 0
  };
}
function Ce(e) {
  e.now = 0;
  e.count = 0;
  e.head = 0;
}
function we(e, t) {
  switch (e) {
    case `average`:
      return 1;
    case `linear`:
      return 1 - t;
    case `cubic`:
      return 1 - t * t * t;
    case `easeInOut`:
      if (t < 0.5) {
        return 1 - t * 2 * t;
      } else {
        return (1 - t) * 2 * (1 - t);
      }
    default:
      return 1;
  }
}
function Te(e, t) {
  let n = e.input;
  if (e.duration <= 0 || e.type === `none`) {
    e.value = n;
    return;
  }
  e.now += t;
  let r = e.values.length;
  e.values[e.head] = n;
  e.times[e.head] = e.now;
  e.head = (e.head + 1) % r;
  if (e.count < r) {
    e.count++;
  }
  let i = 0;
  let a = 0;
  for (let t = 0; t < e.count; t++) {
    let n = (e.head - 1 - t + r * 2) % r;
    let o = e.now - e.times[n];
    if (o > e.duration) {
      break;
    }
    let s = we(e.type, o / e.duration);
    if (!(s <= 0)) {
      i += e.values[n] * s;
      a += s;
    }
  }
  e.value = a > 0 ? i / a : n;
}
function Ee(e, t = 120) {
  return {
    def: e,
    filters: e.axes.map(e => Se(e.interpTime, e.interpType, t)),
    weights: new Float64Array(e.samples.length),
    target: new Float64Array(e.samples.length),
    time: 0,
    initialized: false,
    inputX: 0,
    inputY: 0,
    filtered: new Float64Array(2)
  };
}
function k(e) {
  for (let t of e.filters) {
    Ce(t);
  }
  e.weights.fill(0);
  e.time = 0;
  e.initialized = false;
}
function De(e, t) {
  let n = e.max - e.min;
  if (!(n > 0)) {
    return 0;
  }
  let r = t;
  r = e.wrap ? ((r - e.min) % n + n) % n + e.min : r < e.min ? e.min : r > e.max ? e.max : r;
  return (r - e.min) / n * e.grid;
}
function Oe(e, t, n, r) {
  if (!(r <= 0)) {
    for (let i = 0; i < 3; i++) {
      let a = e.gridIndices[n + i];
      if (a >= 0) {
        t[a] += r * e.gridWeights[n + i];
      }
    }
  }
}
function ke(e, t, n) {
  n.fill(0);
  let r = e.axes[0];
  let i = r.grid;
  let a = e.axes.length > 1;
  let o = a ? e.axes[1].grid : 0;
  let s = De(r, t[0]);
  let c = a ? De(e.axes[1], t[1]) : 0;
  let l = Math.floor(s);
  let u = Math.floor(c);
  if (l >= i) {
    l = i - 1;
  }
  if (u >= o) {
    u = o > 0 ? o - 1 : 0;
  }
  if (l < 0) {
    l = 0;
  }
  if (u < 0) {
    u = 0;
  }
  let d = i > 0 ? s - l : 0;
  let f = o > 0 ? c - u : 0;
  if (a) {
    Oe(e, n, (u * (i + 1) + l) * 3, (1 - d) * (1 - f));
    Oe(e, n, (u * (i + 1) + l + 1) * 3, d * (1 - f));
    Oe(e, n, ((u + 1) * (i + 1) + l) * 3, (1 - d) * f);
    Oe(e, n, ((u + 1) * (i + 1) + l + 1) * 3, d * f);
  } else {
    Oe(e, n, l * 3, 1 - d);
    Oe(e, n, (l + 1) * 3, d);
  }
  let p = 0;
  for (let e = 0; e < n.length; e++) {
    if (n[e] < 0.00001) {
      n[e] = 0;
    }
    p += n[e];
  }
  if (p > 0) {
    for (let e = 0; e < n.length; e++) {
      n[e] /= p;
    }
  }
}
function A(e, t, n, r, i) {
  let a = e.def;
  let o = e.filters[0];
  o.input = e.inputX;
  Te(o, n);
  e.filtered[0] = o.value;
  if (e.filters.length > 1) {
    let t = e.filters[1];
    t.input = e.inputY;
    Te(t, n);
    e.filtered[1] = t.value;
  } else {
    e.filtered[1] = 0;
  }
  ke(a, e.filtered, e.target);
  let s = e.weights;
  if (!e.initialized || a.targetWeightSpeed <= 0) {
    s.set(e.target);
    e.initialized = true;
  } else {
    let t = n * a.targetWeightSpeed;
    let r = 0;
    for (let n = 0; n < s.length; n++) {
      let i = e.target[n] - s[n];
      s[n] = i * i < 1e-8 ? e.target[n] : s[n] + (i > t ? t : i < -t ? -t : i);
      if (s[n] < 0.00001) {
        s[n] = 0;
      }
      r += s[n];
    }
    if (r > 0) {
      for (let e = 0; e < s.length; e++) {
        s[e] /= r;
      }
    }
  }
  let c = 0;
  for (let e = 0; e < s.length; e++) {
    if (s[e] <= 0) {
      continue;
    }
    let n = a.samples[e];
    let r = t[n.clip];
    let i = r.rateScale * n.rate;
    if (i > 0) {
      c += r.length / i * s[e];
    }
  }
  if (c > 0) {
    let t = e.time + n * r / c;
    if (i) {
      t -= Math.floor(t);
    } else {
      t = t < 0 ? 0 : t > 1 ? 1 : t;
    }
    e.time = t;
  }
}
function Ae(e, t, n, r, i, a, o, s) {
  let c = t.def;
  let l = 0;
  for (let e = 0; e < t.weights.length && l < o.length; e++) {
    let u = t.weights[e];
    if (u <= 0) {
      continue;
    }
    let d = n[c.samples[e].clip];
    he(o[l], d, r, i, t.time * d.length, a);
    s[l] = u;
    l++;
  }
  if (l === 0) {
    let t = n[c.samples[0].clip];
    he(e, t, r, i, 0, a);
    return;
  }
  let u = 0;
  for (let e = 0; e < l; e++) {
    u += s[e];
  }
  for (let e = 0; e < l; e++) {
    s[e] /= u;
  }
  p(e, o, s, l, a);
}
var je = [`grounded`, `leftHand`, `rightHand`];
var j = 0.000001;
var Me = 0.00001;
var M = new Float64Array(36);
var N = new Float64Array(20);
var Ne = new Float64Array(1);
var P = (e, t, n, r, i) => {
  M[e] = t[n] - r[i];
  M[e + 1] = t[n + 1] - r[i + 1];
  M[e + 2] = t[n + 2] - r[i + 2];
};
var Pe = e => Math.sqrt(M[e] * M[e] + M[e + 1] * M[e + 1] + M[e + 2] * M[e + 2]);
var Fe = e => {
  let t = M[e] * M[e] + M[e + 1] * M[e + 1] + M[e + 2] * M[e + 2];
  if (t < 1e-16) {
    M[e] = 0;
    M[e + 1] = 0;
    M[e + 2] = 0;
    return;
  }
  let n = 1 / Math.sqrt(t);
  M[e] *= n;
  M[e + 1] *= n;
  M[e + 2] *= n;
};
function F(e, t) {
  let n = 0;
  let r = e.count - 1;
  while (n <= r) {
    let i = n + r >> 1;
    let a = e.indices[i];
    if (a === t) {
      return true;
    }
    if (a < t) {
      n = i + 1;
    } else {
      r = i - 1;
    }
  }
  return false;
}
function Ie(e, t, n) {
  let r = h(e, t);
  let i = [];
  for (let e of n) {
    if (F(r, e.upper)) {
      i.push(e.effector, e.pole);
    }
  }
  if (i.length === 0) {
    return r;
  } else {
    return h(e, [...r.indices.subarray(0, r.count), ...i]);
  }
}
function Le(e, t) {
  return F(t, e.upper) && F(t, e.effector) && F(t, e.pole);
}
function Re(e) {
  let t = Math.abs(M[e]);
  let n = Math.abs(M[e + 1]);
  let r = Math.abs(M[e + 2]);
  let i = 0;
  let a = 0;
  let o = 1;
  if (r > t && r > n) {
    i = 1;
    o = 0;
  }
  let s = i * M[e] + a * M[e + 1] + o * M[e + 2];
  i -= M[e] * s;
  a -= M[e + 1] * s;
  o -= M[e + 2] * s;
  let c = Math.sqrt(i * i + a * a + o * o);
  if (c > 1e-8) {
    i /= c;
    a /= c;
    o /= c;
  }
  M[18] = a * M[e + 2] - o * M[e + 1];
  M[19] = o * M[e] - i * M[e + 2];
  M[20] = i * M[e + 1] - a * M[e];
}
function ze(e, t, n, r, i) {
  Ne[0] = i;
  Be(e, t, n, r);
}
function Be(t, r, a, s) {
  let c = Ne[0] > 1 ? 1 : Ne[0];
  if (!(c > Me)) {
    return;
  }
  let l = r.pos;
  let u = r.rot;
  let d = s.upper * 3;
  let f = s.lower * 3;
  let p = s.bone * 3;
  M[0] = l[d];
  M[1] = l[d + 1];
  M[2] = l[d + 2];
  M[3] = l[f];
  M[4] = l[f + 1];
  M[5] = l[f + 2];
  M[6] = l[p];
  M[7] = l[p + 1];
  M[8] = l[p + 2];
  let m = s.effector * 3;
  let h = s.pole * 3;
  M[9] = l[m];
  M[10] = l[m + 1];
  M[11] = l[m + 2];
  M[12] = l[h];
  M[13] = l[h + 1];
  M[14] = l[h + 2];
  P(33, M, 3, M, 0);
  let g = Pe(33);
  P(33, M, 6, M, 3);
  let _ = Pe(33);
  let v = g + _;
  P(15, M, 9, M, 0);
  let y = Pe(15);
  if (y < j) {
    y = j;
    M[15] = 1;
    M[16] = 0;
    M[17] = 0;
  } else {
    M[15] /= y;
    M[16] /= y;
    M[17] /= y;
  }
  P(33, M, 12, M, 0);
  if (M[33] * M[33] + M[34] * M[34] + M[35] * M[35] < j * j) {
    M[18] = 0;
    M[19] = 1;
    M[20] = 0;
  } else {
    let e = M[16] * M[35] - M[17] * M[34];
    let t = M[17] * M[33] - M[15] * M[35];
    let n = M[15] * M[34] - M[16] * M[33];
    if (e * e + t * t + n * n < j * j) {
      Re(15);
    } else {
      let e = M[33] * M[15] + M[34] * M[16] + M[35] * M[17];
      M[18] = M[33] - e * M[15];
      M[19] = M[34] - e * M[16];
      M[20] = M[35] - e * M[17];
      let t = Math.sqrt(M[18] * M[18] + M[19] * M[19] + M[20] * M[20]);
      M[18] /= t;
      M[19] /= t;
      M[20] /= t;
    }
  }
  let b = s.stretch;
  if (b) {
    let e = b[1] - b[0];
    if (e > j && v > j) {
      let t = (y / v - b[0]) / e;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      let n = (b[1] - 1) * t;
      if (n > j) {
        _ *= 1 + n;
        g *= 1 + n;
        v *= 1 + n;
      }
    }
  }
  if (y >= v) {
    M[24] = M[0] + v * M[15];
    M[25] = M[1] + v * M[16];
    M[26] = M[2] + v * M[17];
    M[21] = M[0] + g * M[15];
    M[22] = M[1] + g * M[16];
    M[23] = M[2] + g * M[17];
  } else {
    M[24] = M[9];
    M[25] = M[10];
    M[26] = M[11];
    let e = g * 2 * y;
    let t = e === 0 ? 0 : (g * g + y * y - _ * _) / e;
    let n = t < 0;
    let r = g * Math.sin(Math.acos(t < -1 ? -1 : t > 1 ? 1 : t));
    let i = g * g - r * r;
    let a = i > 0 ? Math.sqrt(i) : 0;
    if (n) {
      a = -a;
    }
    M[21] = M[0] + a * M[15] + r * M[18];
    M[22] = M[1] + a * M[16] + r * M[19];
    M[23] = M[2] + a * M[17] + r * M[20];
  }
  let x = s.upper * 4;
  let S = s.lower * 4;
  let C = s.bone * 4;
  P(27, M, 3, M, 0);
  Fe(27);
  P(30, M, 21, M, 0);
  Fe(30);
  i(N, 0, M, 27, M, 30);
  e(N, 4, N, 0, u, x);
  P(27, M, 6, M, 3);
  Fe(27);
  P(30, M, 24, M, 21);
  Fe(30);
  i(N, 0, M, 27, M, 30);
  e(N, 8, N, 0, u, S);
  if (s.rotationFromEffector) {
    let e = s.effector * 4;
    N[12] = u[e];
    N[13] = u[e + 1];
    N[14] = u[e + 2];
    N[15] = u[e + 3];
  } else if (s.maintainEffectorRelRot) {
    e(N, 12, N, 8, t.rot, C);
    n(M, 33, N, 8, t.pos, p);
    M[24] = M[21] + M[33];
    M[25] = M[22] + M[34];
    M[26] = M[23] + M[35];
  } else {
    N[12] = u[C];
    N[13] = u[C + 1];
    N[14] = u[C + 2];
    N[15] = u[C + 3];
  }
  if (c < 0.99999) {
    o(u, x, u, x, N, 4, c);
    o(u, S, u, S, N, 8, c);
    o(u, C, u, C, N, 12, c);
    for (let e = 0; e < 3; e++) {
      l[f + e] += (M[21 + e] - l[f + e]) * c;
      l[p + e] += (M[24 + e] - l[p + e]) * c;
    }
  } else {
    u[x] = N[4];
    u[x + 1] = N[5];
    u[x + 2] = N[6];
    u[x + 3] = N[7];
    u[S] = N[8];
    u[S + 1] = N[9];
    u[S + 2] = N[10];
    u[S + 3] = N[11];
    u[C] = N[12];
    u[C + 1] = N[13];
    u[C + 2] = N[14];
    u[C + 3] = N[15];
    l[f] = M[21];
    l[f + 1] = M[22];
    l[f + 2] = M[23];
    l[p] = M[24];
    l[p + 1] = M[25];
    l[p + 2] = M[26];
  }
  Ve(t, r, a.parents[s.upper], s.upper);
  Ve(t, r, s.upper, s.lower);
  Ve(t, r, s.lower, s.bone);
}
function Ve(e, t, i, a) {
  let o = a * 4;
  let s = a * 3;
  if (i < 0) {
    e.rot[o] = t.rot[o];
    e.rot[o + 1] = t.rot[o + 1];
    e.rot[o + 2] = t.rot[o + 2];
    e.rot[o + 3] = t.rot[o + 3];
    e.pos[s] = t.pos[s];
    e.pos[s + 1] = t.pos[s + 1];
    e.pos[s + 2] = t.pos[s + 2];
    return;
  }
  let c = i * 4;
  let l = i * 3;
  r(e.rot, o, t.rot, c, t.rot, o);
  M[33] = t.pos[s] - t.pos[l];
  M[34] = t.pos[s + 1] - t.pos[l + 1];
  M[35] = t.pos[s + 2] - t.pos[l + 2];
  N[16] = -t.rot[c];
  N[17] = -t.rot[c + 1];
  N[18] = -t.rot[c + 2];
  N[19] = t.rot[c + 3];
  n(e.pos, s, N, 16, M, 33);
}
var He = new Float64Array(4);
function Ue(e, t, n, r, i, a) {
  let s = e.index.get(`L_Knee`);
  let c = e.index.get(`R_Knee`);
  if (s === undefined || c === undefined || !F(n, s) || !F(n, c)) {
    return;
  }
  let l = t.pos;
  let u = r.alpha === `rightHand` ? 1 : -1;
  let d = Math.min(1, a / 4);
  let f = u * d * Math.max(-1, Math.min(1, (l[c * 3 + 2] - l[s * 3 + 2]) / 0.55));
  let p = r.upper * 3;
  let m = r.effector * 3;
  let h = r.pole * 3;
  let g = 0.24 + f * 0.22;
  let _ = 0.42 - d * 0.09 - f * 0.13;
  l[m] += (u * (0.235 - f * 0.045) - l[m]) * i;
  l[m + 1] += (l[p + 1] - _ - l[m + 1]) * i;
  l[m + 2] += (l[p + 2] - g - l[m + 2]) * i;
  l[h] += (u * 0.39 - l[h]) * i;
  l[h + 1] += (l[p + 1] - 0.68 - l[h + 1]) * i;
  l[h + 2] += (l[p + 2] + 0.48 - l[h + 2]) * i;
  let v = (0.12 + f * 0.42 + (u > 0 ? Math.PI : 0)) / 2;
  He[0] = Math.sin(v);
  He[3] = Math.cos(v);
  let y = r.effector * 4;
  o(t.rot, y, t.rot, y, He, 0, i);
}
var We = [`Index`, `Middle`, `Ring`, `Pinky`].flatMap(e => [1, 2, 3].map(t => [`R_${e === `Index` ? `Middle` : e}${t}`, `L_${e}${t}`, e === `Index` ? `R_Index${t}` : ``]));
function Ge(e, t, n, r) {
  for (let [i, a, s] of We) {
    let c = e.index.get(i);
    if (c === undefined || !F(n, c)) {
      continue;
    }
    let l = e.index.get(a);
    let u = s ? e.index.get(s) : undefined;
    if (l !== undefined && F(n, l)) {
      o(t.rot, l * 4, t.rot, l * 4, t.rot, c * 4, r * 0.78);
    }
    if (u !== undefined && F(n, u)) {
      o(t.rot, u * 4, t.rot, u * 4, t.rot, c * 4, r);
    }
  }
}
function Ke(e, t) {
  if (e < 0.5) {
    return (e * 2) ** t * 0.5;
  } else {
    return 1 - ((1 - e) * 2) ** t * 0.5;
  }
}
var qe = new Float64Array(2);
function Je(e, t) {
  qe[0] = t;
  Ye(e);
  return qe[1];
}
function Ye(e) {
  let t = qe[0];
  let n = t <= 0 ? 0 : t >= 1 ? 1 : t;
  let r;
  switch (e) {
    case `linear`:
      r = n;
      break;
    case `cubic`:
    case `hermiteCubic`:
      r = n * n * (3 - n * 2);
      break;
    case `sinusoidal`:
      r = (Math.sin(n * Math.PI - Math.PI / 2) + 1) / 2;
      break;
    case `quadraticInOut`:
      r = Ke(n, 2);
      break;
    case `cubicInOut`:
      r = Ke(n, 3);
      break;
    case `quarticInOut`:
      r = Ke(n, 4);
      break;
    case `quinticInOut`:
      r = Ke(n, 5);
      break;
    case `circularIn`:
      r = 1 - Math.sqrt(1 - n * n);
      break;
    case `circularOut`:
      r = Math.sqrt(1 - (n - 1) * (n - 1));
      break;
    case `circularInOut`:
      r = n < 0.5 ? (1 - Math.sqrt(1 - n * 4 * n)) * 0.5 : (Math.sqrt(1 - (n * 2 - 2) * (n * 2 - 2)) + 1) * 0.5;
      break;
    case `expIn`:
      r = n === 0 ? 0 : 2 ** ((n - 1) * 10);
      break;
    case `expOut`:
      r = n === 1 ? 1 : 1 - 2 ** (n * -10);
      break;
    case `expInOut`:
      r = n === 0 ? 0 : n === 1 ? 1 : n < 0.5 ? 2 ** (n * 20 - 10) * 0.5 : 1 - 2 ** (n * -20 + 10) * 0.5;
  }
  qe[1] = r <= 0 ? 0 : r >= 1 ? 1 : r;
}
var I = 31;
var Xe = 16;
function Ze(e = 4, t = 16) {
  let n = [];
  for (let t = 0; t < e; t++) {
    n.push({
      def: null,
      position: 0,
      rate: 1,
      section: 0,
      playing: false,
      driven: false,
      stopping: false,
      weight: 0,
      blendBegin: 0,
      blendDesired: 0,
      blendTime: 0,
      blendElapsed: 0,
      blendOption: `linear`,
      stateMask: 0,
      touched: 0,
      moved: false,
      serial: 0,
      root: Float64Array.of(0, 0, 0, 0, 0, 0, 1)
    });
  }
  let r = [];
  for (let e = 0; e < t; e++) {
    r.push({
      def: null,
      notify: -1,
      kind: 0,
      instance: -1
    });
  }
  return {
    instances: n,
    events: r,
    eventCount: 0,
    droppedEvents: 0,
    serial: 0
  };
}
function Qe(e) {
  e.eventCount = 0;
}
function $e(e, t, n, r, i) {
  if (e.eventCount >= e.events.length) {
    e.droppedEvents++;
    return;
  }
  let a = e.events[e.eventCount++];
  a.def = t;
  a.notify = n;
  a.kind = r;
  a.instance = i;
}
function et(e, t) {
  let n = 0;
  for (let r = 1; r < e.sections.length; r++) {
    if (e.sections[r].time <= t) {
      n = r;
    }
  }
  return n;
}
function tt(e, t) {
  if (t + 1 < e.sections.length) {
    return e.sections[t + 1].time;
  } else {
    return e.length;
  }
}
function nt(e, t, n, r) {
  e.blendBegin = e.weight;
  e.blendDesired = t;
  e.blendTime = n > 0 ? n : 0;
  e.blendElapsed = 0;
  e.blendOption = r;
  if (e.blendTime <= 0 || Math.abs(t - e.weight) <= 0.00001) {
    e.weight = t;
  }
}
function rt(e) {
  return e.weight === e.blendDesired || e.blendElapsed >= e.blendTime;
}
function it(e, t) {
  let n = e.instances[t];
  let r = n.def;
  if (!r) {
    return;
  }
  let i = n.stateMask;
  for (let n = 0; i !== 0 && n < r.notifies.length && n < I; n++) {
    if (i & 1 << n) {
      $e(e, r, n, 2, t);
      i &= ~(1 << n);
    }
  }
  n.def = null;
  n.weight = 0;
  n.stateMask = 0;
  n.playing = false;
  n.stopping = false;
  n.driven = false;
}
function at(e, t, n, r) {
  let i = e.instances[t];
  let a = i.def;
  if (!a) {
    return;
  }
  let o = n ?? a.blendOut.time;
  let s = r ?? a.blendOut.option;
  if (i.stopping) {
    if (o < i.blendTime - i.blendElapsed) {
      nt(i, 0, o, s);
    }
    return;
  }
  i.stopping = true;
  nt(i, 0, o, s);
}
function ot(e, t, n = 1, r = 0) {
  for (let n = 0; n < e.instances.length; n++) {
    let r = e.instances[n];
    if (r.def && r.def.group === t.group) {
      at(e, n, t.blendIn.time, t.blendIn.option);
    }
  }
  let i = -1;
  for (let t = 0; t < e.instances.length && i < 0; t++) {
    if (!e.instances[t].def) {
      i = t;
    }
  }
  if (i < 0) {
    let t = -1;
    for (let n = 0; n < e.instances.length; n++) {
      let r = e.instances[n];
      if (r.stopping && (t < 0 || r.weight < e.instances[t].weight)) {
        t = n;
      }
    }
    if (t < 0) {
      for (let n = 0; n < e.instances.length; n++) {
        if (t < 0 || e.instances[n].serial < e.instances[t].serial) {
          t = n;
        }
      }
    }
    it(e, t);
    i = t;
  }
  let a = e.instances[i];
  a.def = t;
  a.position = r <= 0 ? 0 : r >= t.length ? t.length : r;
  a.rate = n;
  a.section = et(t, a.position);
  a.playing = true;
  a.driven = false;
  a.stopping = false;
  a.weight = 0;
  a.stateMask = 0;
  a.touched = 0;
  a.moved = false;
  a.serial = ++e.serial;
  xe(a.root);
  nt(a, 1, t.blendIn.time, t.blendIn.option);
  return i;
}
var L = new Float64Array(4);
function st(e) {
  let t = L[0];
  let n = e.segments;
  if (n.length === 0) {
    return -1;
  }
  let r = -1;
  for (let e = 0; e < n.length; e++) {
    let i = n[e];
    let a = (i.animEnd - i.animStart) * i.loops / i.rate;
    if (t >= i.start && t <= i.start + a) {
      r = e;
      break;
    }
    if (t > i.start + a) {
      r = e;
    }
  }
  if (r < 0) {
    r = 0;
  }
  let i = n[r];
  let a = i.animEnd - i.animStart;
  let o = a * i.loops / i.rate;
  let s = (t < i.start ? 0 : t > i.start + o ? o : t - i.start) * i.rate;
  if (a <= 0) {
    L[1] = i.animStart;
    return r;
  }
  let c = s - Math.min(Math.floor(s / a), Math.max(i.loops - 1, 0)) * a;
  if (c > a) {
    c = a;
  }
  L[1] = i.animStart + c;
  return r;
}
var ct = new Float64Array(7);
function lt(e, t, n, r, i) {
  let a = L[2];
  let o = L[3];
  for (let s = 0; s < t.segments.length; s++) {
    let c = t.segments[s];
    let l = c.animEnd - c.animStart;
    if (l <= 0) {
      continue;
    }
    let u = l * c.loops / c.rate;
    let d = a > c.start ? a : c.start;
    let f = o < c.start + u ? o : c.start + u;
    if (f <= d) {
      continue;
    }
    let p = n[c.clip];
    if (!p.rootMotion) {
      continue;
    }
    let m = (d - c.start) * c.rate;
    let h = (f - c.start) * c.rate;
    for (let t = 0; m < h && t < 64; t++) {
      let t = Math.min(Math.floor(m / l), Math.max(c.loops - 1, 0));
      let n = (t + 1) * l;
      let a = h < n ? h : n;
      ve(ct, p, r, i, c.animStart + (m - t * l), c.animStart + (a - t * l));
      be(e, ct);
      if (a <= m) {
        break;
      }
      m = a;
    }
  }
}
function ut(e, t, n, r, i) {
  let a = L[2];
  let o = L[3];
  let s = e.instances[t];
  let c = s.def;
  let l = c.notifies;
  for (let n = 0; n < l.length; n++) {
    let r = l[n];
    if (r.duration > 0) {
      if (n < I && r.time < o && r.time + r.duration > a) {
        s.touched |= 1 << n;
      }
    } else if (r.time >= a && r.time < o) {
      $e(e, c, n, 0, t);
    }
  }
  if (c.rootMotion && c.tracks.length > 0) {
    lt(s.root, c.tracks[0], n, r, i);
  }
  s.moved = true;
}
function dt(e, t) {
  let n = e.instances[t];
  let r = n.def;
  if (!r || !n.moved) {
    return;
  }
  let i = n.touched;
  let a = n.stateMask & ~i;
  let o = i & ~n.stateMask;
  for (let n = 0; n < r.notifies.length && n < I; n++) {
    if (a & 1 << n) {
      $e(e, r, n, 2, t);
    }
  }
  for (let n = 0; n < r.notifies.length && n < I; n++) {
    if (o & 1 << n) {
      $e(e, r, n, 1, t);
    }
  }
  n.stateMask = i;
}
function ft(e, t, n, r, i, a) {
  let o = e.instances[t];
  let s = o.def;
  let c = o.rate * s.rateScale;
  if (!(c > 0)) {
    return;
  }
  let l = n * c;
  for (let n = 0; l > 0 && n < Xe; n++) {
    let n = tt(s, o.section);
    let u = n - o.position > 0 ? n - o.position : 0;
    let d = l < u ? l : u;
    if (d > 0) {
      L[2] = o.position;
      L[3] = o.position + d;
      ut(e, t, r, i, a);
      o.position += d;
      l -= d;
    }
    if (s.autoBlendOut && !o.stopping && s.sections[o.section].next < 0) {
      let r = (n - o.position) / c;
      let i = s.blendOutTrigger >= 0;
      let a = i ? s.blendOutTrigger : s.blendOut.time;
      if (r <= (a > 0.0001 ? a : 0.0001)) {
        at(e, t, i ? s.blendOut.time : r);
      }
    }
    if (d < u) {
      break;
    }
    let f = s.sections[o.section].next;
    if (f >= 0) {
      o.section = f;
      o.position = s.sections[f].time;
      continue;
    }
    o.position = n;
    o.playing = false;
    if (s.autoBlendOut && !o.stopping) {
      at(e, t);
    }
    break;
  }
}
function pt(e, t, n, r, i) {
  for (let a = 0; a < e.instances.length; a++) {
    let o = e.instances[a];
    if (o.def) {
      xe(o.root);
      o.touched = 0;
      o.moved = false;
      if (o.blendElapsed < o.blendTime) {
        o.blendElapsed += i;
        let e = o.blendElapsed >= o.blendTime ? 1 : o.blendElapsed / o.blendTime;
        o.weight = o.blendBegin + (o.blendDesired - o.blendBegin) * Je(o.blendOption, e);
      } else {
        o.weight = o.blendDesired;
      }
      if (o.playing && !o.driven) {
        ft(e, a, i, t, n, r);
      }
      dt(e, a);
      if (o.stopping && rt(o)) {
        it(e, a);
      }
    }
  }
}
function mt(e, t, n, r, i, a) {
  let o = e.instances[t];
  let s = o.def;
  if (!s) {
    return;
  }
  let c = n <= 0 ? 0 : n >= s.length ? s.length : n;
  o.driven = true;
  o.touched = 0;
  o.moved = false;
  xe(o.root);
  if (c > o.position) {
    L[2] = o.position;
    L[3] = c;
    ut(e, t, r, i, a);
  } else if (c < o.position) {
    for (let e = 0; e < s.notifies.length && e < I; e++) {
      let t = s.notifies[e];
      if (t.duration > 0 && t.time <= c && t.time + t.duration > c) {
        o.touched |= 1 << e;
      }
    }
    for (let n = 0; n < s.notifies.length && n < I; n++) {
      if (o.stateMask & 1 << n) {
        $e(e, s, n, 2, t);
      }
    }
    o.stateMask = 0;
    o.moved = true;
  }
  o.position = c;
  o.section = et(s, c);
  dt(e, t);
}
function ht(e, t) {
  for (let n of e.instances) {
    let e = n.def;
    if (!!e && n.stateMask !== 0) {
      for (let r = 0; r < e.notifies.length && r < I; r++) {
        if (n.stateMask & 1 << r && e.notifies[r].name === t) {
          return true;
        }
      }
    }
  }
  return false;
}
function gt(e, t, n, r, i, a, o, c, l, u) {
  let f = 0;
  let h = 0;
  let g = false;
  for (let e of t.instances) {
    let t = e.def;
    if (!!t && !(e.weight <= 0.00001)) {
      for (let r of t.tracks) {
        if (r.slot !== n) {
          continue;
        }
        if (r.additive !== `none`) {
          g = true;
          continue;
        }
        if (f >= l.length - 1) {
          continue;
        }
        L[0] = e.position;
        let t = st(r);
        if (!(t < 0)) {
          he(l[f], i[r.segments[t].clip], a, o, L[1], c);
          u[f] = e.weight;
          h += e.weight;
          f++;
        }
      }
    }
  }
  if (f === 0 && !g) {
    if (e !== r) {
      s(e, r, c);
    }
    return false;
  }
  if (f === 0) {
    if (e !== r) {
      s(e, r, c);
    }
  } else {
    let t = h < 1 ? 1 - h : 0;
    let n = f;
    if (t > 0.00001) {
      s(l[f], r, c);
      u[f] = t;
      n = f + 1;
    }
    let i = h + (n > f ? t : 0);
    for (let e = 0; e < n; e++) {
      u[e] /= i;
    }
    p(e, l, u, n, c);
  }
  if (g) {
    let r = l[l.length - 1];
    for (let s of t.instances) {
      let t = s.def;
      if (!!t && !(s.weight <= 0.00001)) {
        for (let l of t.tracks) {
          if (l.slot !== n || l.additive === `none`) {
            continue;
          }
          L[0] = s.position;
          let t = st(l);
          if (!(t < 0)) {
            he(r, i[l.segments[t].clip], a, o, L[1], c);
            if (l.additive === `mesh`) {
              d(e, r, s.weight, a, c);
            } else {
              m(e, r, s.weight, c);
            }
          }
        }
      }
    }
  }
  return true;
}
function _t(e, t, n = [], r = 3) {
  let i = {
    stateCount: e,
    current: t,
    prev: -1,
    next: new Int16Array(r),
    alpha: new Float64Array(r),
    elapsed: new Float64Array(r),
    duration: new Float64Array(r),
    option: Array(r).fill(`linear`),
    count: 0,
    timeInState: 0,
    weight: new Float64Array(e),
    entered: new Uint8Array(e),
    alwaysReset: new Uint8Array(e),
    entry: t
  };
  for (let e of n) {
    i.alwaysReset[e] = 1;
  }
  vt(i);
  return i;
}
function vt(e) {
  e.current = e.entry;
  e.prev = -1;
  e.count = 0;
  e.timeInState = 0;
  e.weight.fill(0);
  e.weight[e.entry] = 1;
  e.entered.fill(0);
  e.entered[e.entry] = 1;
}
function yt(e, t) {
  if (e.count === 0) {
    return false;
  }
  if (e.prev === t) {
    return true;
  }
  for (let n = 0; n < e.count; n++) {
    if (e.next[n] === t) {
      return true;
    }
  }
  return false;
}
function bt(e) {
  e.prev = e.next[0];
  for (let t = 1; t < e.count; t++) {
    e.next[t - 1] = e.next[t];
    e.alpha[t - 1] = e.alpha[t];
    e.elapsed[t - 1] = e.elapsed[t];
    e.duration[t - 1] = e.duration[t];
    e.option[t - 1] = e.option[t];
  }
  e.count--;
  if (e.count === 0) {
    e.prev = -1;
  }
}
function R(e, t, n, r) {
  if (t === e.current) {
    return;
  }
  let i = yt(e, t);
  if (n <= 0) {
    e.count = 0;
    e.prev = -1;
  } else {
    if (e.count === 0) {
      e.prev = e.current;
    }
    if (e.count === e.next.length) {
      bt(e);
    }
    if (e.count === 0) {
      e.prev = e.current;
    }
    let i = e.count++;
    e.next[i] = t;
    e.alpha[i] = 0;
    e.elapsed[i] = 0;
    e.duration[i] = n;
    e.option[i] = r;
  }
  e.current = t;
  e.timeInState = 0;
  if (!i || e.alwaysReset[t]) {
    e.entered[t] = 1;
  }
}
function xt(e, t) {
  e.timeInState += t;
  for (let n = 0; n < e.count; n++) {
    e.elapsed[n] += t;
    let r = e.duration[n] > 0 ? e.elapsed[n] / e.duration[n] : 1;
    e.alpha[n] = r >= 1 ? 1 : Je(e.option[n], r);
  }
  if (e.count > 0 && e.alpha[e.count - 1] >= 1) {
    e.count = 0;
    e.prev = -1;
  }
  for (let t = e.count - 1; t >= 0; t--) {
    if (e.alpha[t] >= 1) {
      for (let n = 0; n <= t; n++) {
        bt(e);
      }
      break;
    }
  }
  St(e);
}
function St(e) {
  let t = e.weight;
  t.fill(0);
  if (e.count === 0) {
    t[e.current] = 1;
    return;
  }
  let n = 1;
  for (let r = e.count - 1; r >= 0; r--) {
    t[e.next[r]] += e.alpha[r] * n;
    n *= 1 - e.alpha[r];
  }
  t[e.prev] += n;
}
var Ct = {
  blend: `hermiteCubic`,
  idleToMove: 0.2,
  moveToIdle: 0.075,
  toJump: 0.2,
  landToJump: 0,
  toFall: 0.2,
  jumpToFall: 0.25,
  jumpToLand: 0.2,
  fallToLand: 0.05,
  landToGround: 0.2,
  jumpFallAfter: 0.3,
  turnBlend: 0.1,
  turnSwitchBlend: 0.01,
  stopIn: 0,
  jumpLandIn: 0.05,
  crouchJumpLandIn: 0.2,
  additiveOut: 0.2,
  additiveExitFraction: 0.1,
  stopAlpha: 0.25,
  crouchJumpAddAlpha: 0.3,
  standingBlend: 0.3,
  deathToInAir: 0.1,
  moveSpeed: 0.1,
  standingSpeed: 0.05,
  stopFromSpeed: 3,
  landHold: 0.1,
  turnAtDeg: 60,
  turnRate: 1,
  aimSlotBlend: 0.2
};
function wt() {
  return {
    lookYaw: 0,
    lookPitch: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    crouch: 0,
    grounded: true,
    jumped: false
  };
}
var Tt = 40;
var Et = 12;
function Dt(e, t, n, r, i) {
  let a = n.boneCount;
  let o = () => ({
    time: 0
  });
  let s = e => Ee(e);
  let c = [];
  for (let e = 0; e < Tt; e++) {
    c.push(f(a));
  }
  let l = [];
  for (let e = 0; e < Et; e++) {
    l.push(f(a));
  }
  let u = [];
  for (let e = 0; e < 5; e++) {
    u.push(f(a));
  }
  return {
    assets: e,
    clips: t,
    rig: n,
    variant: r,
    weapon: i,
    meshYaw: 0,
    nav: _t(5, 0, [1]),
    turn: _t(3, 0, [1]),
    additive: _t(4, 0),
    death: _t(3, 0),
    montages: Ze(4, 16),
    forward: 0,
    right: 0,
    up: 0,
    speed2D: 0,
    prevSpeed2D: 0,
    crouch: 0,
    aimYawDeg: 0,
    aimPitchDeg: 0,
    grounded: true,
    jumping: false,
    standingStill: true,
    timeSinceJump: 0,
    standingAlpha: 1,
    crouchAimAlpha: 0,
    footIkAlpha: 1,
    handIkAlpha: 1,
    alive: true,
    deathFaceUp: false,
    deathMontage: -1,
    turnDir: 0,
    turnStartYaw: 0,
    turnAngleDeg: 0,
    hitActive: false,
    hitZone: 0,
    hitVariant: 0,
    hitX: 0,
    hitY: 0,
    hitState: null,
    hitStates: e.hit.map(e => e.map(e => s(e))),
    idleLB: o(),
    crouchIdleLB: o(),
    idleAddUB: o(),
    idlePoseUB: o(),
    crouchPoseUB: o(),
    jumpAddUB: o(),
    crouchJumpLB: o(),
    crouchJumpAddUB: o(),
    fallLB: o(),
    crouchFallLB: o(),
    landLB: o(),
    jumpLandAdd: o(),
    stopAdd: o(),
    deathSplat: o(),
    deathLand: o(),
    navLB: s(e.navLB),
    navAddUB: s(e.navAddUB),
    crouchWalkLB: s(e.crouchWalkLB),
    crouchWalkAddUB: s(e.crouchWalkAddUB),
    turnW: s(e.turnW),
    turnE: s(e.turnE),
    crouchTurnW: s(e.crouchTurnW),
    crouchTurnE: s(e.crouchTurnE),
    jumpLB: s(e.jumpLB),
    aimLB: s(e.aimLB),
    crouchAimLB: s(e.crouchAimLB),
    aimUB: {
      vandal: s(e.weapons.vandal.aimUB),
      phantom: s(e.weapons.phantom.aimUB)
    },
    crouchAimUB: {
      vandal: s(e.weapons.vandal.crouchAimUB),
      phantom: s(e.weapons.phantom.crouchAimUB)
    },
    deathInAirUp: s(e.deathInAirFaceUp),
    deathInAirDown: s(e.deathInAirFaceDown),
    navAddIsAdditive: t[e.navAddUB.samples[0].clip].additive !== `none`,
    crouchWalkAddIsAdditive: t[e.crouchWalkAddUB.samples[0].clip].additive !== `none`,
    pool: c,
    sp: 0,
    bsScratch: l,
    bsWeights: new Float64Array(Et),
    montageScratch: u,
    montageWeights: new Float64Array(5),
    ikComp: f(a),
    rotA: new Float64Array(a * 4),
    rotB: new Float64Array(a * 4)
  };
}
var Ot = 180 / Math.PI;
function kt(e) {
  let t = e;
  while (t > Math.PI) {
    t -= Math.PI * 2;
  }
  while (t < -Math.PI) {
    t += Math.PI * 2;
  }
  return t;
}
function z(e, t, n, r, i = 1) {
  let a = t.length;
  if (!(a > 0)) {
    e.time = 0;
    return;
  }
  let o = e.time + n * i * t.rateScale;
  if (r) {
    o %= a;
    if (o < 0) {
      o += a;
    }
  } else if (o > a) {
    o = a;
  }
  e.time = o;
}
function At(e, t) {
  if (t.length > 0) {
    return 1 - e.time / t.length;
  } else {
    return 0;
  }
}
function B(e) {
  if (e.sp >= e.pool.length) {
    throw Error(`agent graph pose pool exhausted`);
  }
  return e.pool[e.sp++];
}
function V(e, t) {
  e.sp -= t;
}
function jt(e, t, n) {
  let r = Ct;
  Qe(e.montages);
  e.crouch = t.crouch < 0 ? 0 : t.crouch > 1 ? 1 : t.crouch;
  e.prevSpeed2D = e.speed2D;
  e.speed2D = Math.hypot(t.vx, t.vz);
  let i = e.speed2D > r.moveSpeed;
  e.standingStill = e.speed2D < r.standingSpeed;
  let a = e.grounded;
  e.grounded = t.grounded;
  if (e.alive) {
    Mt(e, t, i);
    let n = Math.sin(e.meshYaw);
    let r = Math.cos(e.meshYaw);
    e.forward = t.vx * n - t.vz * r;
    e.right = t.vx * r + t.vz * n;
    e.up = t.vy;
    e.aimYawDeg = kt(t.lookYaw - e.meshYaw) * Ot;
    e.aimPitchDeg = t.lookPitch * Ot;
    Pt(e, t, i, a);
  } else {
    let n = Math.sin(e.meshYaw);
    let r = Math.cos(e.meshYaw);
    e.forward = t.vx * n - t.vz * r;
    e.right = t.vx * r + t.vz * n;
    e.up = t.vy;
    Ft(e);
  }
  xt(e.nav, n);
  xt(e.turn, n);
  xt(e.additive, n);
  xt(e.death, n);
  It(e);
  if (e.alive) {
    Lt(e, n);
  } else {
    Rt(e, n);
  }
  pt(e.montages, e.clips, e.rig, e.variant, n);
  yn(e);
  let o = +!!e.standingStill;
  e.standingAlpha = Nt(e.standingAlpha, o, n / r.standingBlend);
  e.crouchAimAlpha = Nt(e.crouchAimAlpha, +(e.crouch > 0.5), n / r.aimSlotBlend);
  if (e.jumping) {
    e.timeSinceJump += n;
  }
}
function Mt(e, t, n) {
  let r = Ct;
  if (!t.grounded || n || e.nav.current !== 0) {
    if (!t.grounded || n) {
      e.meshYaw = t.lookYaw;
    }
    if (e.turnDir !== 0 || e.turn.current !== 0) {
      R(e.turn, 0, r.turnBlend, r.blend);
    }
    e.turnDir = 0;
    return;
  }
  if (e.turnDir !== 0) {
    let n = e.turnDir > 0 ? e.turnE : e.turnW;
    if (n.time >= 1) {
      e.turnDir = 0;
      e.meshYaw = t.lookYaw;
      R(e.turn, 0, r.turnBlend, r.blend);
      return;
    }
    let i = n.time;
    e.meshYaw = kt(e.turnStartYaw + kt(t.lookYaw - e.turnStartYaw) * (i * i * (3 - i * 2)));
  }
  let i = kt(t.lookYaw - e.meshYaw);
  let a = Math.abs(i) * Ot;
  let o = i > 0 ? 1 : -1;
  if (a > r.turnAtDeg && (e.turnDir === 0 || o !== e.turnDir)) {
    let t = e.turnDir !== 0;
    e.turnDir = o;
    e.turnStartYaw = e.meshYaw;
    e.turnAngleDeg = a > 180 ? 180 : a;
    R(e.turn, o > 0 ? 2 : 1, t ? r.turnSwitchBlend : r.turnBlend, r.blend);
  }
}
function Nt(e, t, n) {
  if (e < t) {
    if (e + n >= t) {
      return t;
    } else {
      return e + n;
    }
  } else if (e > t) {
    if (e - n <= t) {
      return t;
    } else {
      return e - n;
    }
  } else {
    return e;
  }
}
function Pt(e, t, n, r) {
  let i = Ct;
  let a = e.nav;
  let o = t.grounded && !r;
  if (t.jumped) {
    e.jumping = true;
    e.timeSinceJump = 0;
    R(a, 2, a.current === 4 ? i.landToJump : i.toJump, i.blend);
  } else {
    switch (a.current) {
      case 0:
      case 1:
        if (t.grounded) {
          if (a.current === 0 && n) {
            R(a, 1, i.idleToMove, i.blend);
          } else if (a.current === 1 && !n) {
            if (e.prevSpeed2D > i.stopFromSpeed && e.additive.current === 0) {
              R(e.additive, 1, i.stopIn, i.blend);
            }
            R(a, 0, i.moveToIdle, i.blend);
          }
        } else {
          R(a, 3, i.toFall, i.blend);
        }
        break;
      case 2:
        if (t.grounded) {
          R(a, 4, i.jumpToLand, i.blend);
        } else if (a.timeInState >= i.jumpFallAfter) {
          R(a, 3, i.jumpToFall, i.blend);
        }
        break;
      case 3:
        if (t.grounded) {
          R(a, 4, i.fallToLand, i.blend);
        }
        break;
      case 4:
        if (t.grounded) {
          if (a.timeInState >= i.landHold) {
            R(a, +!!n, i.landToGround, i.blend);
          }
        } else {
          R(a, 3, i.toFall, i.blend);
        }
    }
  }
  if (t.grounded && !t.jumped) {
    e.jumping = false;
  }
  if (o) {
    let t = e.crouch > 0.5;
    R(e.additive, t ? 3 : 2, t ? i.crouchJumpLandIn : i.jumpLandIn, i.blend);
  }
  let s = e.additive;
  if (s.current === 1 && At(e.stopAdd, e.clips[e.assets.stopAdd]) <= i.additiveExitFraction) {
    R(s, 0, i.additiveOut, i.blend);
  } else if (s.current === 2 || s.current === 3) {
    let n = e.clips[s.current === 2 ? e.assets.jumpLandAddLB : e.assets.crouchJumpLandAddUB];
    if (At(e.jumpLandAdd, n) <= i.additiveExitFraction || !t.grounded) {
      R(s, 0, i.additiveOut, i.blend);
    }
  }
}
function Ft(e) {
  let t = Ct;
  let n = e.death;
  if (n.current === 0 && !e.grounded && ht(e.montages, `CanInterruptDeathReaction`)) {
    R(n, 1, t.deathToInAir, t.blend);
  } else if (n.current === 1 && e.grounded) {
    R(n, 2, 0, t.blend);
  }
}
function It(e) {
  let t = e.nav.entered;
  if (t[0]) {
    e.idleLB.time = 0;
    e.crouchIdleLB.time = 0;
    e.idleAddUB.time = 0;
    vt(e.turn);
    e.turn.entered.fill(0);
    e.turnDir = 0;
  }
  if (t[1]) {
    k(e.navLB);
    k(e.navAddUB);
    k(e.crouchWalkLB);
    k(e.crouchWalkAddUB);
  }
  if (t[2]) {
    k(e.jumpLB);
    e.jumpAddUB.time = e.timeSinceJump;
    e.crouchJumpLB.time = 0;
    e.crouchJumpAddUB.time = 0;
  }
  if (t[3]) {
    e.fallLB.time = 0;
    e.crouchFallLB.time = 0;
  }
  if (t[4]) {
    e.landLB.time = 0;
  }
  t.fill(0);
  let n = e.turn.entered;
  if (n[1]) {
    k(e.turnW);
    k(e.crouchTurnW);
  }
  if (n[2]) {
    k(e.turnE);
    k(e.crouchTurnE);
  }
  n.fill(0);
  let r = e.additive.entered;
  if (r[1]) {
    e.stopAdd.time = 0;
  }
  if (r[2] || r[3]) {
    e.jumpLandAdd.time = 0;
  }
  r.fill(0);
  let i = e.death.entered;
  if (i[1]) {
    k(e.deathInAirUp);
    k(e.deathInAirDown);
  }
  if (i[2]) {
    e.deathLand.time = 0;
  }
  i.fill(0);
}
var H = 0.00001;
function Lt(e, t) {
  let n = Ct;
  let r = e.assets;
  let i = e.clips;
  let a = e.nav.weight;
  let o = e.crouch;
  let s = o < 0.99999;
  let c = o > H;
  let l = e.right * 100;
  let u = e.forward * 100;
  let d = r.weapons[e.weapon];
  z(e.idlePoseUB, i[d.idlePoseUB], t, true);
  z(e.crouchPoseUB, i[d.crouchPoseUB], t, true);
  if (a[0] > H) {
    let a = e.turn.weight;
    if (a[0] > H) {
      if (s) {
        z(e.idleLB, i[r.idleLB], t, true);
        z(e.idleAddUB, i[r.idleAddUB], t, true);
      }
      if (c) {
        z(e.crouchIdleLB, i[r.crouchIdleLB], t, true);
      }
    }
    for (let r = 1; r <= 2; r++) {
      if (a[r] <= H) {
        continue;
      }
      let o = r === 1 ? e.turnW : e.turnE;
      let s = r === 1 ? e.crouchTurnW : e.crouchTurnE;
      o.inputX = e.turnAngleDeg;
      o.inputY = 0;
      A(o, i, t, n.turnRate, false);
      s.inputX = e.turnAngleDeg;
      s.inputY = 0;
      A(s, i, t, n.turnRate, false);
      s.time = o.time;
    }
  }
  if (a[1] > H) {
    let n = o < 0.5;
    let r = n ? e.navLB : e.crouchWalkLB;
    let a = n ? e.crouchWalkLB : e.navLB;
    r.inputX = l;
    r.inputY = u;
    A(r, i, t, 1, true);
    a.inputX = l;
    a.inputY = u;
    A(a, i, t, 1, true);
    e.navAddUB.inputX = l;
    e.navAddUB.inputY = u;
    A(e.navAddUB, i, t, 1, true);
    e.crouchWalkAddUB.inputX = l;
    e.crouchWalkAddUB.inputY = u;
    A(e.crouchWalkAddUB, i, t, 1, true);
    a.time = r.time;
    e.navAddUB.time = r.time;
    e.crouchWalkAddUB.time = r.time;
  }
  if (a[2] > H) {
    if (s) {
      e.jumpLB.inputX = l;
      e.jumpLB.inputY = u;
      A(e.jumpLB, i, t, 1, false);
      z(e.jumpAddUB, i[r.jumpAddUB], t, false);
    }
    if (c) {
      z(e.crouchJumpLB, i[r.crouchJumpLB], t, false);
      z(e.crouchJumpAddUB, i[r.crouchJumpAddUB], t, false);
    }
  }
  if (a[3] > H) {
    if (s) {
      z(e.fallLB, i[r.fallLB], t, true);
    }
    if (c) {
      z(e.crouchFallLB, i[r.crouchFallLB], t, true);
    }
  }
  if (a[4] > H) {
    z(e.landLB, i[o < 0.5 ? r.idleLB : r.crouchIdleLB], t, false);
  }
  let f = e.additive.weight;
  if (f[1] > H) {
    z(e.stopAdd, i[r.stopAdd], t, false);
  }
  if (f[2] > H || f[3] > H) {
    let n = f[3] > f[2];
    z(e.jumpLandAdd, i[n ? r.crouchJumpLandAddUB : r.jumpLandAddLB], t, false);
  }
  for (let n = 0; n < 4; n++) {
    let r = n === 0 ? e.aimLB : n === 1 ? e.crouchAimLB : n === 2 ? e.aimUB[e.weapon] : e.crouchAimUB[e.weapon];
    r.inputX = e.aimYawDeg;
    r.inputY = e.aimPitchDeg;
    A(r, i, t, 1, true);
  }
  if (e.hitActive && e.hitState) {
    e.hitState.inputX = e.hitX;
    e.hitState.inputY = e.hitY;
    A(e.hitState, i, t, 1, false);
    if (e.hitState.time >= 1) {
      e.hitActive = false;
    }
  }
}
function Rt(e, t) {
  let n = e.assets;
  let r = e.clips;
  let i = e.death.weight;
  if (i[0] > H) {
    z(e.deathSplat, r[n.deathSplat], t, false);
  }
  if (i[1] > H) {
    let n = e.deathFaceUp ? e.deathInAirUp : e.deathInAirDown;
    n.inputX = e.forward * 100;
    n.inputY = e.up * 100;
    A(n, r, t, 1, true);
  }
  if (i[2] > H) {
    z(e.deathLand, r[e.deathFaceUp ? n.deathLandBack : n.deathLandFront], t, false);
  }
}
function zt(e) {
  return ot(e.montages, e.assets.weapons[e.weapon].fire);
}
function Bt(e) {
  return ot(e.montages, e.assets.weapons[e.weapon].reload);
}
function Vt(e, t = e.weapon) {
  e.weapon = t;
  return ot(e.montages, e.assets.weapons[t].equip);
}
function Ht(e) {
  return ot(e.montages, e.assets.plant);
}
function Ut(e) {
  return ot(e.montages, e.assets.defuse);
}
function Wt(e, t) {
  for (let n = 0; n < e.montages.instances.length; n++) {
    if (e.montages.instances[n].def === t && !e.montages.instances[n].stopping) {
      at(e.montages, n);
    }
  }
}
function Gt(e, t, n, r, i) {
  let a = e.hitStates[t < 0 ? 0 : t > 2 ? 2 : t];
  let o = a[(n % a.length + a.length) % a.length];
  k(o);
  e.hitState = o;
  e.hitZone = t;
  e.hitVariant = n;
  e.hitX = r;
  e.hitY = i;
  e.hitActive = true;
}
function Kt(e, t, n) {
  e.alive = false;
  e.deathFaceUp = n;
  e.hitActive = false;
  vt(e.death);
  e.death.entered.fill(0);
  e.deathSplat.time = 0;
  e.deathMontage = t ? ot(e.montages, t) : -1;
}
function U(e, t, n, r, i) {
  he(t, e.clips[n], e.rig, e.variant, r.time, i);
}
function W(e, t, n, r) {
  Ae(t, n, e.clips, e.rig, e.variant, r, e.bsScratch, e.bsWeights);
}
function G(e, t, n, r, i) {
  c(t, n, r, e.assets.layerUpperLower, 1, true, e.rig, i, e.rotA, e.rotB);
}
function K(e, t, n, r, i) {
  let a = e.crouch;
  if (a <= H) {
    r(e, t, n);
    return;
  }
  if (a >= 0.99999) {
    i(e, t, n);
    return;
  }
  let o = B(e);
  r(e, t, n);
  i(e, o, n);
  l(t, t, o, a, n);
  V(e, 1);
}
function qt(e, t, n) {
  U(e, t, e.assets.weapons[e.weapon].idlePoseUB, e.idlePoseUB, n);
}
function Jt(e, t, n) {
  U(e, t, e.assets.weapons[e.weapon].crouchPoseUB, e.crouchPoseUB, n);
}
function Yt(e, t, n, r, i, a) {
  let o = B(e);
  U(e, o, n, r, a);
  m(t, o, i, a);
  V(e, 1);
}
function Xt(e, t, n) {
  let r = B(e);
  let i = B(e);
  U(e, r, e.assets.idleLB, e.idleLB, n);
  qt(e, i, n);
  Yt(e, i, e.assets.idleAddUB, e.idleAddUB, 1, n);
  G(e, t, r, i, n);
  V(e, 2);
}
function Zt(e, t, n) {
  let r = B(e);
  let i = B(e);
  U(e, r, e.assets.crouchIdleLB, e.crouchIdleLB, n);
  Jt(e, i, n);
  G(e, t, r, i, n);
  V(e, 2);
}
function Qt(e, t, n) {
  nn(e, t, e.turnW, false, n);
}
function $t(e, t, n) {
  nn(e, t, e.crouchTurnW, true, n);
}
function en(e, t, n) {
  nn(e, t, e.turnE, false, n);
}
function tn(e, t, n) {
  nn(e, t, e.crouchTurnE, true, n);
}
function nn(e, t, n, r, i) {
  let a = B(e);
  let o = B(e);
  W(e, a, n, i);
  if (r) {
    Jt(e, o, i);
  } else {
    qt(e, o, i);
  }
  G(e, t, a, o, i);
  V(e, 2);
}
function rn(e, t, n, r) {
  if (n === 0) {
    K(e, t, r, Xt, Zt);
  } else if (n === 1) {
    K(e, t, r, Qt, $t);
  } else {
    K(e, t, r, en, tn);
  }
}
function an(e, t, n) {
  let r = B(e);
  let i = B(e);
  W(e, r, e.navLB, n);
  if (e.navAddIsAdditive) {
    qt(e, i, n);
    let t = B(e);
    W(e, t, e.navAddUB, n);
    m(i, t, 1, n);
    V(e, 1);
  } else {
    W(e, i, e.navAddUB, n);
  }
  G(e, t, r, i, n);
  V(e, 2);
}
function on(e, t, n) {
  let r = B(e);
  let i = B(e);
  W(e, r, e.crouchWalkLB, n);
  if (e.crouchWalkAddIsAdditive) {
    Jt(e, i, n);
    let t = B(e);
    W(e, t, e.crouchWalkAddUB, n);
    m(i, t, 1, n);
    V(e, 1);
  } else {
    W(e, i, e.crouchWalkAddUB, n);
  }
  G(e, t, r, i, n);
  V(e, 2);
}
function sn(e, t, n) {
  let r = B(e);
  let i = B(e);
  W(e, r, e.jumpLB, n);
  qt(e, i, n);
  Yt(e, i, e.assets.jumpAddUB, e.jumpAddUB, 1, n);
  G(e, t, r, i, n);
  V(e, 2);
}
function cn(e, t, n) {
  let r = B(e);
  let i = B(e);
  U(e, r, e.assets.crouchJumpLB, e.crouchJumpLB, n);
  Jt(e, i, n);
  Yt(e, i, e.assets.crouchJumpAddUB, e.crouchJumpAddUB, Ct.crouchJumpAddAlpha, n);
  G(e, t, r, i, n);
  V(e, 2);
}
function ln(e, t, n) {
  let r = B(e);
  let i = B(e);
  U(e, r, e.assets.fallLB, e.fallLB, n);
  qt(e, i, n);
  G(e, t, r, i, n);
  V(e, 2);
}
function un(e, t, n) {
  let r = B(e);
  let i = B(e);
  U(e, r, e.assets.crouchFallLB, e.crouchFallLB, n);
  Jt(e, i, n);
  G(e, t, r, i, n);
  V(e, 2);
}
function dn(e, t, n) {
  let r = B(e);
  let i = B(e);
  U(e, r, e.assets.idleLB, e.landLB, n);
  qt(e, i, n);
  G(e, t, r, i, n);
  V(e, 2);
}
function fn(e, t, n) {
  let r = B(e);
  let i = B(e);
  U(e, r, e.assets.crouchIdleLB, e.landLB, n);
  Jt(e, i, n);
  G(e, t, r, i, n);
  V(e, 2);
}
function pn(e, t, n, r) {
  switch (n) {
    case 0:
      mn(e, t, e.turn, rn, r);
      break;
    case 1:
      K(e, t, r, an, on);
      break;
    case 2:
      K(e, t, r, sn, cn);
      break;
    case 3:
      K(e, t, r, ln, un);
      break;
    default:
      K(e, t, r, dn, fn);
  }
}
function mn(e, t, n, r, i) {
  if (n.count === 0) {
    r(e, t, n.current, i);
    return;
  }
  r(e, t, n.prev, i);
  let a = B(e);
  for (let o = 0; o < n.count; o++) {
    r(e, a, n.next[o], i);
    l(t, t, a, n.alpha[o], i);
  }
  V(e, 1);
}
function hn(e, t, n, r) {
  let i = e.assets;
  if (n === 1) {
    let n = B(e);
    U(e, n, i.stopAdd, e.stopAdd, r);
    d(t, n, Ct.stopAlpha, e.rig, r);
    V(e, 1);
  } else if (n === 2) {
    let n = B(e);
    s(n, t, r);
    Yt(e, t, i.jumpLandAddLB, e.jumpLandAdd, 1, r);
    Yt(e, n, i.jumpLandAddUB, e.jumpLandAdd, 1, r);
    let a = B(e);
    s(a, t, r);
    G(e, t, a, n, r);
    V(e, 2);
  } else if (n === 3) {
    let n = B(e);
    s(n, t, r);
    Yt(e, n, i.crouchJumpLandAddUB, e.jumpLandAdd, 1, r);
    let a = B(e);
    s(a, t, r);
    G(e, t, a, n, r);
    V(e, 2);
  }
}
function gn(e, t, n, r) {
  let i = e.additive;
  if (i.count === 0) {
    s(t, n, r);
    hn(e, t, i.current, r);
    return;
  }
  s(t, n, r);
  hn(e, t, i.prev, r);
  let a = B(e);
  for (let o = 0; o < i.count; o++) {
    s(a, n, r);
    hn(e, a, i.next[o], r);
    l(t, t, a, i.alpha[o], r);
  }
  V(e, 1);
}
function _n(e, t, n, r, i, a) {
  let o = e.crouchAimAlpha;
  let c = B(e);
  s(t, n, a);
  if (o < 0.99999) {
    W(e, c, r, a);
    d(t, c, 1, e.rig, a);
  }
  if (o > H) {
    let r = B(e);
    s(r, n, a);
    W(e, c, i, a);
    d(r, c, 1, e.rig, a);
    if (o >= 0.99999) {
      s(t, r, a);
    } else {
      l(t, t, r, o, a);
    }
    V(e, 1);
  }
  V(e, 1);
}
function vn(e, t, n) {
  let r = e.montages;
  let i = B(e);
  mn(e, i, e.nav, pn, n);
  let a = B(e);
  if (!e.jumping && e.standingAlpha > H) {
    gt(a, r, `LowerBody`, i, e.clips, e.rig, e.variant, n, e.montageScratch, e.montageWeights);
    if (e.standingAlpha < 0.99999) {
      l(a, i, a, e.standingAlpha, n);
    }
  } else {
    s(a, i, n);
  }
  let o = B(e);
  gt(o, r, `UpperBody`, i, e.clips, e.rig, e.variant, n, e.montageScratch, e.montageWeights);
  let u = B(e);
  G(e, u, a, o, n);
  gt(u, r, `FullBody`, u, e.clips, e.rig, e.variant, n, e.montageScratch, e.montageWeights);
  gn(e, i, u, n);
  let f = i;
  if (e.hitActive && e.hitState) {
    let t = a;
    s(t, i, n);
    W(e, o, e.hitState, n);
    d(t, o, 1, e.rig, n);
    c(u, i, t, e.assets.layerHitReaction, 1, false, e.rig, n, e.rotA, e.rotB);
    f = u;
  }
  let p = f === i ? a : i;
  _n(e, p, f, e.aimLB, e.crouchAimLB, n);
  _n(e, o, f, e.aimUB[e.weapon], e.crouchAimUB[e.weapon], n);
  G(e, t, p, o, n);
  bn(e, t, n);
  if (e.knifeCarry) {
    Ge(e.rig, t, n, e.knifeCarry);
  }
  gt(t, r, `FullbodyOverRide`, t, e.clips, e.rig, e.variant, n, e.montageScratch, e.montageWeights);
  V(e, 4);
}
function yn(e) {
  e.footIkAlpha = +!e.jumping;
  let t = 0;
  let n = e.assets;
  for (let r of e.montages.instances) {
    if ((r.def === n.plant || r.def === n.defuse) && r.weight > t) {
      t = r.weight;
    }
  }
  e.handIkAlpha = t >= 1 ? 0 : 1 - t;
}
function bn(e, t, n) {
  let r = e.assets.ik;
  let i = false;
  for (let a = 0; a < r.length; a++) {
    let o = r[a];
    let s = o.alpha === `grounded` ? e.footIkAlpha : e.handIkAlpha;
    if (!!(s > 0.00001) && !!Le(o, n)) {
      i ||= (u(e.ikComp, t, e.rig, n), true);
      if (e.knifeCarry && o.alpha !== `grounded`) {
        Ue(e.rig, e.ikComp, n, o, e.knifeCarry, e.speed2D);
      }
      ze(t, e.ikComp, e.rig, o, s);
    }
  }
}
function xn(e, t, n, r) {
  let i = e.assets;
  if (n === 0) {
    let n = B(e);
    U(e, n, i.deathSplat, e.deathSplat, r);
    gt(t, e.montages, `Death`, n, e.clips, e.rig, e.variant, r, e.montageScratch, e.montageWeights);
    V(e, 1);
  } else if (n === 1) {
    W(e, t, e.deathFaceUp ? e.deathInAirUp : e.deathInAirDown, r);
  } else {
    U(e, t, e.deathFaceUp ? i.deathLandBack : i.deathLandFront, e.deathLand, r);
  }
}
function Sn(e, t, n) {
  e.sp = 0;
  if (e.alive) {
    vn(e, t, n);
  } else {
    mn(e, t, e.death, xn, n);
  }
}
function Cn(e, t) {
  if (e === null) {
    return 0;
  } else if (e === t) {
    return 1;
  } else {
    return -1;
  }
}
function wn(e, t) {
  if (t.amount < e.amount) {
    return -1;
  }
  let n = 0;
  for (let r of [Cn(e.animCategory, t.animCategory), Cn(e.direction, t.direction), Cn(e.region, t.region), Cn(e.category, t.category), Cn(e.bodySection, t.bodySection)]) {
    if (r < 0) {
      return -1;
    }
    n += r;
  }
  if (e.bones.length > 0) {
    if (t.bone < 0 || !e.bones.includes(t.bone)) {
      return -1;
    }
    n += 1;
  }
  return n;
}
function Tn(e, t) {
  let n = -1;
  let r = -Infinity;
  let i = -1;
  let a = -Infinity;
  for (let o = 0; o < e.length; o++) {
    let s = e[o];
    let c = wn(s, t);
    if (!(c < 0)) {
      if (s.amount > r || s.amount === r && (c > i || c === i && s.priority > a)) {
        n = o;
        r = s.amount;
        i = c;
        a = s.priority;
      }
    }
  }
  return n;
}
function En(e, t, n) {
  let r = Math.sin(e);
  let i = -Math.cos(e);
  let a = -i;
  let o = r;
  let s = t * r + n * i;
  let c = t * a + n * o;
  if (Math.abs(s) >= Math.abs(c)) {
    if (s >= 0) {
      return `front`;
    } else {
      return `rear`;
    }
  } else if (c >= 0) {
    return `right`;
  } else {
    return `left`;
  }
}
function Dn(e, t, n) {
  let r = Math.atan2(t, -n);
  switch (e) {
    case `front`:
      return r;
    case `rear`:
      return r + Math.PI;
    case `left`:
      return r + Math.PI / 2;
    case `right`:
      return r - Math.PI / 2;
  }
}
function On(e) {
  if (/^(Head|Neck\d*)$/.test(e)) {
    return `head`;
  } else if (/^[LR]_(Knee|Foot)$/.test(e)) {
    return `legs`;
  } else {
    return `body`;
  }
}
function kn(e) {
  if (On(e) === `head`) {
    return `head`;
  } else {
    return null;
  }
}
var An = Math.PI / 180;
var jn = {
  head: 0,
  body: 1,
  legs: 2
};
function Mn(e, t, n = null) {
  let r = e.rig;
  let i = e.data.hitShapes;
  let a = e => {
    let t = r.index.get(e);
    if (t === undefined) {
      throw Error(`clutchAgentAnim: kemik yok ${e}`);
    }
    return t;
  };
  let o = e => {
    let t = r.index.get(e);
    if (t === undefined) {
      return -1;
    } else {
      return i.findIndex(e => e.bone === t);
    }
  };
  let s = i.findIndex(e => e.zone === `head` && e.kind === `sphere`);
  if (s < 0) {
    throw Error(`clutchAgentAnim: kafa kuresi yok`);
  }
  let c = o(`Spine4`);
  let l = o(`Splitter`);
  let u = [{
    kind: `shapeCenter`,
    shape: s
  }, {
    kind: `shapeTop`,
    shape: s
  }, {
    kind: `bone`,
    bone: a(`L_Shoulder`)
  }, {
    kind: `bone`,
    bone: a(`R_Shoulder`)
  }, c >= 0 ? {
    kind: `shapeCenter`,
    shape: c
  } : {
    kind: `bone`,
    bone: a(`Spine4`)
  }, l >= 0 ? {
    kind: `shapeCenter`,
    shape: l
  } : {
    kind: `bone`,
    bone: a(`Splitter`)
  }, {
    kind: `bone`,
    bone: a(`L_Knee`)
  }];
  if (u.length !== 7) {
    throw Error(`clutchAgentAnim: ornek sayisi`);
  }
  let d = i.map(e => e.bone);
  for (let e of u) {
    if (e.kind === `bone`) {
      d.push(e.bone);
    } else if (e.kind === `boneMid`) {
      d.push(e.a, e.b);
    }
  }
  return Object.freeze({
    rig: r,
    clips: e.clips,
    data: e.data,
    assets: t,
    hitMask: Ie(r, d, t.ik),
    samples: Object.freeze(u),
    contentHash: n
  });
}
function Nn(e, t, n, r, i, a) {
  let o = e.rig.boneCount;
  let s = Dt(e.assets, e.clips, e.rig, t, n);
  s.meshYaw = r * An;
  let c = {
    runtime: e,
    graph: s,
    input: wt(),
    local: f(o),
    comp: f(o),
    hit: {
      placed: _(e.data.hitShapes),
      active: true
    },
    rootQ: new Float64Array([0, 0, 0, 1]),
    rootP: new Float64Array(3),
    shotSeq: 0,
    hitSeq: 0,
    action: `none`,
    reloadDef: null,
    reloadIndex: -1,
    equipDef: null,
    equipIndex: -1,
    rng: ue(i, `clutch-anim`, a),
    sampleBuffer: new Float64Array(3),
    corpse: {
      active: false,
      settled: false,
      weaponHidden: false,
      grounded: true,
      vx: 0,
      vy: 0,
      vz: 0,
      row: -1,
      ms: 0,
      startY: 0
    },
    rootStep: new Float64Array(3)
  };
  Sn(s, c.local, e.hitMask);
  u(c.comp, c.local, e.rig, e.hitMask);
  return c;
}
function Pn(e, t, n, r, i) {
  e.rootP[0] = t;
  e.rootP[1] = n;
  e.rootP[2] = r;
  a(e.rootQ, 0, -e.graph.meshYaw);
  v(e.hit.placed, e.comp, e.rootQ, e.rootP);
  let o = e.runtime.samples;
  let s = e.sampleBuffer;
  for (let t = 0; t < o.length; t += 1) {
    g(s, 0, o[t], e.hit.placed, e.comp, e.rootQ, e.rootP);
    let n = i[t];
    n.x = s[0];
    n.y = s[1];
    n.z = s[2];
  }
}
function Fn(e, t, n) {
  if (t === null || n < 0) {
    return false;
  }
  let r = e.graph.montages.instances[n];
  return r.def === t && !r.stopping;
}
function In(e, t) {
  if (t !== null) {
    Wt(e.graph, t);
  }
}
function Ln(e, t, n, r, i) {
  if (!n) {
    e.hit.active = false;
    return;
  }
  let a = e.graph;
  let o = e.runtime;
  let s = e.input;
  s.lookYaw = t.yawDeg * An;
  s.lookPitch = t.pitchDeg * An;
  s.vx = t.vx;
  s.vy = t.vy;
  s.vz = t.vz;
  s.crouch = t.crouch;
  s.grounded = t.grounded;
  s.jumped = t.jumped;
  if (t.shotSeq !== e.shotSeq) {
    e.shotSeq = t.shotSeq;
    zt(a);
  }
  if (t.equipMs > 0) {
    if (!Fn(e, e.equipDef, e.equipIndex)) {
      e.equipIndex = Vt(a, t.weapon);
      e.equipDef = a.assets.weapons[t.weapon].equip;
    }
  } else if (e.equipIndex >= 0) {
    In(e, e.equipDef);
    e.equipIndex = -1;
    e.equipDef = null;
  }
  if (t.reloadMs > 0) {
    if (!Fn(e, e.reloadDef, e.reloadIndex)) {
      e.reloadIndex = Bt(a);
      e.reloadDef = a.assets.weapons[a.weapon].reload;
    }
  } else if (e.reloadIndex >= 0) {
    In(e, e.reloadDef);
    e.reloadIndex = -1;
    e.reloadDef = null;
  }
  if (t.action !== e.action) {
    if (e.action === `plant`) {
      In(e, a.assets.plant);
    } else if (e.action === `defuse`) {
      In(e, a.assets.defuse);
    }
    if (t.action === `plant`) {
      Ht(a);
    } else if (t.action === `defuse`) {
      Ut(a);
    }
    e.action = t.action;
  }
  let c = t.hit;
  if (c.seq !== e.hitSeq) {
    e.hitSeq = c.seq;
    let n = le(e.rng);
    e.rng = n.state;
    let r = a.hitStates[jn[c.zone]];
    let i = Math.min(r.length - 1, Math.floor(n.value * r.length));
    let o = c.fromX - t.x;
    let s = c.fromZ - t.z;
    let l = a.meshYaw;
    let u = Math.sin(l);
    let d = -Math.cos(l);
    let f = Math.atan2(o * -d + s * u, o * u + s * d);
    Gt(a, jn[c.zone], i, Math.sin(f), Math.cos(f));
  }
  jt(a, s, r / 1000);
  if (Fn(e, e.reloadDef, e.reloadIndex) && t.reloadTotalMs > 0) {
    let n = e.reloadDef;
    mt(a.montages, e.reloadIndex, (1 - t.reloadMs / t.reloadTotalMs) * n.length, o.clips, o.rig, a.variant);
  }
  if (Fn(e, e.equipDef, e.equipIndex) && t.equipTotalMs > 0) {
    let n = e.equipDef;
    mt(a.montages, e.equipIndex, (1 - t.equipMs / t.equipTotalMs) * n.length, o.clips, o.rig, a.variant);
  }
  Sn(a, e.local, o.hitMask);
  u(e.comp, e.local, o.rig, o.hitMask);
  Pn(e, t.x, t.feetY, t.z, i);
}
var q = {
  gravityMps2: ie.gravityMps2,
  stepM: ie.stepHeightM,
  wallRadiusM: 0.2,
  wallFromM: 0.3,
  wallToM: 1.2,
  fallDepthM: 50
};
function Rn(e, t) {
  let n = e.graph;
  let r = e.runtime;
  let i = t.fromX - t.x;
  let o = t.fromZ - t.z;
  let s = !t.fall && (i !== 0 || o !== 0);
  let c = s ? En(n.meshYaw, i, o) : `front`;
  let l;
  if (t.fall) {
    l = {
      animCategory: null,
      direction: c,
      region: null,
      category: `fall`,
      bodySection: null,
      bone: -1,
      amount: 0
    };
  } else {
    let e = t.shape >= 0 ? r.data.hitShapes[t.shape] : undefined;
    let n = e ? e.bone : -1;
    let i = n >= 0 ? r.rig.names[n] : null;
    l = {
      animCategory: `normal`,
      direction: c,
      region: i === null ? null : On(i),
      category: null,
      bodySection: i === null ? null : kn(i),
      bone: n,
      amount: t.damage
    };
  }
  let u = r.data.deathRows;
  let d = Tn(u, l);
  let f = d >= 0 ? u[d] : null;
  let p = f ? r.data.montages[f.montage] ?? null : null;
  if (f !== null && f.faceCauser && s) {
    n.meshYaw = Dn(f.direction ?? c, i, o);
  }
  Kt(n, p, c === `front`);
  e.hit.active = false;
  e.rootP[0] = t.x;
  e.rootP[1] = t.feetY;
  e.rootP[2] = t.z;
  a(e.rootQ, 0, -n.meshYaw);
  let m = e.corpse;
  m.active = true;
  m.settled = false;
  m.weaponHidden = false;
  m.grounded = t.grounded;
  m.vx = t.grounded ? 0 : t.vx;
  m.vy = t.grounded ? 0 : t.vy;
  m.vz = t.grounded ? 0 : t.vz;
  m.row = d;
  m.ms = 0;
  m.startY = t.feetY;
}
function zn(r, i, a) {
  let o = r.corpse;
  if (!o.active || o.settled) {
    return;
  }
  let s = r.graph;
  let c = r.rootP;
  let l = a / 1000;
  if (o.grounded) {
    let e = i.groundAt(c[0], c[2], c[1] + q.stepM);
    if (e < c[1] - q.stepM) {
      o.grounded = false;
    } else {
      c[1] = e;
    }
  }
  if (!o.grounded) {
    o.vy -= q.gravityMps2 * l;
    let e = c[0] + o.vx * l;
    let t = c[2] + o.vz * l;
    if (!i.bodyBlocked(e, t, q.wallRadiusM, c[1] + q.wallFromM, c[1] + q.wallToM)) {
      c[0] = e;
      c[2] = t;
    }
    let n = c[1] + o.vy * l;
    let r = i.groundAt(c[0], c[2], c[1]);
    if (n <= r) {
      c[1] = r;
      o.vx = 0;
      o.vy = 0;
      o.vz = 0;
      o.grounded = true;
    } else {
      c[1] = n;
      if (c[1] < o.startY - q.fallDepthM) {
        o.settled = true;
        return;
      }
    }
  }
  let u = r.input;
  u.lookYaw = s.meshYaw;
  u.lookPitch = 0;
  u.vx = o.vx;
  u.vy = o.vy;
  u.vz = o.vz;
  u.crouch = 0;
  u.grounded = o.grounded;
  u.jumped = false;
  jt(s, u, l);
  let d = s.montages;
  for (let e = 0; e < d.eventCount; e += 1) {
    let t = d.events[e];
    if (t.kind !== 1) {
      continue;
    }
    let n = t.def?.notifies[t.notify]?.name;
    if (n === `HideEquippable`) {
      o.weaponHidden = true;
    } else if (n === `OnDeadAndSettled`) {
      o.settled = true;
    }
  }
  let f = r.rootStep;
  for (let a of d.instances) {
    if (!a.def?.rootMotion || !a.moved) {
      continue;
    }
    let o = a.root;
    n(f, 0, r.rootQ, 0, o, 0);
    let s = c[0] + f[0];
    let l = c[2] + f[2];
    if (!i.bodyBlocked(s, l, q.wallRadiusM, c[1] + q.wallFromM, c[1] + q.wallToM)) {
      c[0] = s;
      c[2] = l;
    }
    e(r.rootQ, 0, r.rootQ, 0, o, 3);
    t(r.rootQ, 0);
  }
  o.ms += a;
}
function Bn(e, t) {
  let n = e.input;
  n.vx = 0;
  n.vy = 0;
  n.vz = 0;
  n.jumped = false;
  n.grounded = true;
  jt(e.graph, n, t / 1000);
}
var Vn = {
  schema: 1,
  gameVersion: `13.08`,
  stances: [`walking`, `running`, `jumping`, `crouching`, `onAscender`, `flying`],
  weapons: {
    vandal: {
      fireRate: 9.75,
      error: {
        firing: {
          keys: [[0, 0.25, 0, 0, `cubic`], [1, 0.3, 0.181966, -0.000834, `cubic`], [2, 0.35, 0.181869, 0.181869, `linear`], [5, 1, 0, 0, `linear`]]
        },
        stateMultipliers: [1, 1, 1, 0.85, 1, 1],
        powers: [0.75, 0.52, 0.52, 0.75, 0.52, 0.52],
        movement: {
          walking: {
            keys: [[0, 0, 0, 0, `constant`], [0.275, 3, 0, 0, `constant`], [0.601, 5, 3.6288788, 0, `constant`]]
          },
          running: {
            keys: [[0.601, 6, 3.6288788, 0, `constant`]]
          },
          jumping: {
            keys: [[0, 10, 0, 0, `linear`]]
          },
          crouching: {
            keys: [[0, 0, 0, 0, `cubic`], [0.29, 0, -0.0027382998, -0.0027382998, `linear`], [0.3, 0.8, 3.6288788, 0, `cubic`]]
          }
        },
        landing: {
          keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
        },
        movementDecay: {
          rate: {
            keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
          },
          additional: 4
        }
      },
      recoil: {
        pitch: {
          curve: {
            keys: [[0, 0, 0, 0, `linear`], [1, 0.4, 0, 0, `linear`], [2, 0.9, 0, 0, `linear`], [7, 7.6, 0.967771, 0.967771, `cubic`], [8.773702, 7.455394, 0.138619, 0.138619, `cubic`], [10.48918, 8.083668, 0.019691, 0.019691, `cubic`], [12.802314, 7.534721, 0.018103, 0.018103, `cubic`], [14.871182, 8.162995, 0.049517, 0.049517, `cubic`], [17.608381, 7.772705, 0.040253, 0.040253, `cubic`], [19.819836, 8.362191, 0.034535, 0.034535, `cubic`], [22.202414, 7.93136, 0.089791, 0.089791, `cubic`]]
          },
          stateMultipliers: [1, 1.8, 1, 0.85, 1.5, 1]
        },
        yaw: {
          curve: {
            keys: [[0, 0, 0.009512, 0.009512, `cubic`], [3, 0.15, 0.113663, 0.113663, `cubic`], [12.352562, 2, 0.149601, 0.149601, `cubic`], [14.953112, 1.9382, 0.016825, 0.016825, `cubic`], [17.167585, 2.081012, 0, 0, `cubic`], [19.308876, 1.9382, 0.008243, 0.008243, `cubic`], [21.808086, 2.119264, -0.003875, -0.003875, `cubic`], [24.053804, 1.919812, 0, 0, `linear`]]
          },
          stateMultipliers: [1, 1.5, 1, 0.85, 1.5, 1],
          switch: {
            baseChance: 0.1,
            stateMultipliers: [1, 1.5, 1.5, 0.67, 1.5, 1.5],
            timeS: 0.6,
            protectedShots: 6
          }
        },
        stability: {
          increaseRate: 12,
          additionalDecayRate: 1,
          decayRate: {
            keys: [[0, 2, 0, 0, `linear`]]
          }
        }
      },
      recovery: {
        time: {
          keys: [[0, 0.025, 0.2210704, 0, `linear`], [6, 0.375, 0, 0, `linear`]]
        },
        maxS: 0.375,
        tapEfficiency: 6
      },
      punch: {
        punch: -5,
        height: 0,
        rotationDeg: -1.15,
        adsPunch: -5
      },
      visualization: {
        pitchPop: {
          keys: [[0, 0, 0, 0, `linear`], [0.01, 0.15, -0.059356, -0.059356, `cubic`], [1, 0, -0.2993582, -0.29936376, `cubic`]]
        },
        yawPop: {
          keys: [[0, 0, 0, 0, `linear`], [0.01, 0.15, -0.059356, -0.059356, `cubic`], [1, 0, -0.2993582, -0.29936376, `cubic`]]
        },
        pitchMinPop: 5,
        pitchMaxPop: 7,
        yawMaxPop: 2,
        crosshairAlphaByPitch: {
          keys: [[0, 1, -0.0011315164, -0.0024416363, `cubic`], [7, 0, -0.4436298, -0.4436266, `cubic`]]
        }
      },
      ads: {
        zoom: 1.25,
        fov1P: 55.2,
        zoomIn: {
          keys: [[-0.0002507493, 0.00049364567, 28.929018, 10.56258, `cubic`], [0.15, 1, 0.6764704, 0, `cubic`]]
        },
        zoomOut: {
          keys: [[-0.0002507493, 0.00049364567, 28.929018, 17.132683, `cubic`], [0.1, 1, 2.0017579, 0, `cubic`]]
        },
        fovZoomIn: {
          keys: [[0.6, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
        },
        zoomInS: 0.15,
        cooldownS: 0.1,
        cosmeticTrigger: 0.25,
        fireRateMultiplier: 0.9,
        movementRatio: 0.76,
        error: {
          multipliers: [1.15, 1.15, 1.15, 1.15, 1.15, 1.15],
          addends: [-0.13, -0.13, -0.13, -0.13, -0.13, -0.13]
        },
        recoil: {
          pitchMultipliers: [0.7, 0.7, 0.7, 0.7, 0.7, 0.7],
          yawMultipliers: [0.7, 0.7, 0.7, 0.7, 0.7, 0.7]
        },
        cameraPop: {
          pitch: 0.8,
          yaw: 0.8
        }
      }
    },
    phantom: {
      fireRate: 11,
      error: {
        firing: {
          keys: [[0, 0.2, 0, -0.0020008478, `cubic`], [1, 0.28, 0.12040161, 0, `cubic`], [2, 0.36, 0.221866, 0.056994, `linear`], [4, 0.9, 0.161359, 0.161359, `linear`]]
        },
        stateMultipliers: [1, 1, 1, 0.85, 1, 1],
        powers: [0.75, 0.52, 0.52, 0.75, 0.52, 0.52],
        movement: {
          walking: {
            keys: [[0, 0, 0, 0, `constant`], [0.275, 3, 0, 0, `constant`], [0.601, 5, 3.6288788, 0, `constant`]]
          },
          running: {
            keys: [[0.601, 6, 3.6288788, 0, `constant`]]
          },
          jumping: {
            keys: [[0, 10, 0, 0, `linear`]]
          },
          crouching: {
            keys: [[0, 0, 0, 0, `cubic`], [0.29, 0, -0.0027382998, -0.0027382998, `linear`], [0.3, 0.8, 3.6288788, 0, `cubic`]]
          }
        },
        landing: {
          keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
        },
        movementDecay: {
          rate: {
            keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
          },
          additional: 4
        }
      },
      recoil: {
        pitch: {
          curve: {
            keys: [[0, 0, 0, 0, `linear`], [1, 0.3, 0, 0, `linear`], [2, 0.7, 0, 0, `linear`], [7, 6.4, 1.15, 1.15, `linear`], [9.084079, 6.76651, 0.01393, 0.01393, `cubic`], [12.301169, 6.473848, 0.03172, 0.03172, `cubic`], [15.277642, 6.962973, 0.033739, 0.033739, `cubic`], [18.204483, 6.67302, 0.027519, 0.027519, `cubic`], [21.131323, 7.124058, 0.004921, 0.004921, `cubic`], [24.751362, 6.705236, -0.004753, -0.004753, `cubic`], [27.909271, 7.091841, 0, 0, `cubic`]]
          },
          stateMultipliers: [1, 1.8, 1, 0.85, 1.5, 1]
        },
        yaw: {
          curve: {
            keys: [[0, 0, 0, 0, `cubic`], [3.162547, 0.092009, 0.089954, 0.089954, `cubic`], [13, 1.8, 0.015672, 0.015672, `cubic`], [15.560752, 1.737271, 0.006799, 0.006799, `cubic`], [18.188063, 1.835275, -0.007153, -0.007153, `cubic`], [20.337116, 1.703107, -0.007816, -0.007816, `cubic`], [22.00655, 1.80543, -0.001113, -0.001113, `cubic`], [24.02462, 1.699001, 0.004639, 0.004639, `cubic`], [26.214357, 1.824951, 0.003747, 0.003747, `cubic`], [28.092781, 1.714246, 0, 0, `cubic`]]
          },
          stateMultipliers: [1, 1.5, 1, 0.85, 1.5, 1],
          switch: {
            baseChance: 0.1,
            stateMultipliers: [1, 1.5, 1.5, 0.67, 1.5, 1.5],
            timeS: 0.6,
            protectedShots: 8
          }
        },
        stability: {
          increaseRate: 12,
          additionalDecayRate: 1,
          decayRate: {
            keys: [[0, 2, 0, 0, `linear`]]
          }
        }
      },
      recovery: {
        time: {
          keys: [[0, 0.02, 0.70501876, 0, `linear`], [4, 0.35, 0, 0, `linear`]]
        },
        maxS: 0.35,
        tapEfficiency: 4
      },
      punch: {
        punch: -2.5,
        height: 0,
        rotationDeg: -1.25,
        adsPunch: -2.5
      },
      visualization: {
        pitchPop: {
          keys: [[0, 0, 0, 0, `linear`], [0.01, 0.15, -0.059356, -0.059356, `cubic`], [1, 0, -0.2993582, -0.29936376, `cubic`]]
        },
        yawPop: {
          keys: [[0, 0, 0, 0, `linear`], [0.01, 0.15, -0.059356, -0.059356, `cubic`], [1, 0, -0.2993582, -0.29936376, `cubic`]]
        },
        pitchMinPop: 5,
        pitchMaxPop: 0,
        yawMaxPop: 2,
        crosshairAlphaByPitch: {
          keys: [[0, 1, -0.001132, -0.002442, `cubic`], [5.75, 0, -0.44363, -0.443627, `cubic`]]
        }
      },
      ads: {
        zoom: 1.25,
        fov1P: 55.2,
        zoomIn: {
          keys: [[-0.0002507493, 0.00049364567, 28.929018, 10.56258, `cubic`], [0.15, 1, 0.6764704, 0, `cubic`]]
        },
        zoomOut: {
          keys: [[-0.0002507493, 0.00049364567, 28.929018, 17.132683, `cubic`], [0.1, 1.00002, 2.0017579, 0, `cubic`]]
        },
        fovZoomIn: {
          keys: [[0.6, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
        },
        zoomInS: 0.15,
        cooldownS: 0.1,
        cosmeticTrigger: 0.25,
        fireRateMultiplier: 0.9,
        movementRatio: 0.76,
        error: {
          multipliers: [1.15, 1.15, 1.15, 1.15, 1.15, 1.15],
          addends: [-0.12, -0.12, -0.12, -0.12, -0.12, -0.12]
        },
        recoil: {
          pitchMultipliers: [0.7, 0.7, 0.7, 0.7, 0.7, 0.7],
          yawMultipliers: [0.7, 0.7, 0.7, 0.7, 0.7, 0.7]
        },
        cameraPop: {
          pitch: 0.8,
          yaw: 0.8
        }
      }
    }
  },
  sources: {
    vandal: {
      gun: `ShooterGame/Content/Equippables/Guns/Rifles/AK/AssaultRifle_AK.uasset`,
      chain: [`ShooterGame/Content/Equippables/Guns/Rifles/AK/AssaultRifle_AK.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun_Zoomable.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun.uasset`],
      component: `Stability_GEN_VARIABLE`,
      curves: {
        "error.movement.walking": `ShooterGame/Content/Equippables/Guns/_Core/Curves/FlaggedStability_WalkingMovementError_Rifles.uasset`,
        "error.movement.running": `ShooterGame/Content/Equippables/Guns/_Core/Curves/RunningMovementErrorCurveRifles.uasset`,
        "error.movement.jumping": `ShooterGame/Content/Equippables/Guns/_Core/Curves/JumpMovementErrorCurve_Gun.uasset`,
        "error.movement.crouching": `ShooterGame/Content/Equippables/Guns/_Core/Curves/CrouchingMovementErrorCurveRifle.uasset`,
        "error.landing": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_LandingPenalty_v2.uasset`,
        "error.movementDecay.rate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_ErrorDecayRate.uasset`,
        "recoil.stability.decayRate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_RecoilDecayRate.uasset`,
        "visualization.pitchPop": `ShooterGame/Content/Equippables/Guns/_Core/Curve_StabilityVisualization_Pop15.uasset`,
        "visualization.yawPop": `ShooterGame/Content/Equippables/Guns/_Core/Curve_StabilityVisualization_Pop15.uasset`
      }
    },
    phantom: {
      gun: `ShooterGame/Content/Equippables/Guns/Rifles/Carbine/AssaultRifle_ACR.uasset`,
      chain: [`ShooterGame/Content/Equippables/Guns/Rifles/Carbine/AssaultRifle_ACR.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun_Zoomable.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun.uasset`],
      component: `Stability_GEN_VARIABLE`,
      curves: {
        "error.movement.walking": `ShooterGame/Content/Equippables/Guns/_Core/Curves/FlaggedStability_WalkingMovementError_Rifles.uasset`,
        "error.movement.running": `ShooterGame/Content/Equippables/Guns/_Core/Curves/RunningMovementErrorCurveRifles.uasset`,
        "error.movement.jumping": `ShooterGame/Content/Equippables/Guns/_Core/Curves/JumpMovementErrorCurve_Gun.uasset`,
        "error.movement.crouching": `ShooterGame/Content/Equippables/Guns/_Core/Curves/CrouchingMovementErrorCurveRifle.uasset`,
        "error.landing": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_LandingPenalty_v2.uasset`,
        "error.movementDecay.rate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_ErrorDecayRate.uasset`,
        "recoil.stability.decayRate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_RecoilDecayRate.uasset`,
        "visualization.pitchPop": `ShooterGame/Content/Equippables/Guns/_Core/Curve_StabilityVisualization_Pop15.uasset`,
        "visualization.yawPop": `ShooterGame/Content/Equippables/Guns/_Core/Curve_StabilityVisualization_Pop15.uasset`
      }
    }
  },
  interpretation: [`Durum dizini EAresStabilityType sirasidir (usmap): walking, running, jumping, crouching, onAscender, flying. Durarak ates walking durumudur (hiz orani 0).`, `Stability her atista +1 artar; tetik basiliyken (son atistan bir atis araligi gecmeden) toparlanma yok. Toparlanma basladigi andaki stability icin RecoveryTimeCurve suresince dogrusal 0a iner (Recovery Linear).`, `Mermi hatasi = FiringCurve(atistan onceki stability) x durum carpani + hareket egrisi(hiz orani) + inis cezasi; hareket egrisi ExternalCurve (FRuntimeFloatCurve kurali).`, `Hata dagilimi: yaricap = hata x u^ErrorPowers[durum] (u duzgun), aci duzgun; 0,5 duzgun disktir, 0,75 merkeze yigilir.`, `Kamera tepmesi kontrol bakisina yazilir (RecoilRecoveryComponent ShootingStartPitch/RemainingRecoveryAmount). Tepme stability degeri stabilityyi IncreaseRate (stability/sn) ile kovalar; kamera PitchRecoil(Sp) artimlarini alir, k. mermi P(k) ofsetinde cikar.`, `Toparlanmada kamera ofseti stability ile ayni oranda dogrusal 0a iner; oyuncunun asagi cekerek karsiladigi kisim geri verilmez (RecoilCompensation).`, `Yatay tepme = yon x YawRecoil(Sp); yon seri basinda +1 (saga). Korumali mermilerden sonra her atista birikmis sans BaseYawSwitchChance x durum carpani kadar artar (AccruedSwitchChance), zar tutarsa yon TimeToSwitchYaw saniyede dogrusal doner ve birikim sifirlanir; donus surerken zar atilmaz.`, `Durum carpanlari tepme artimlarina uygulanir (kosu x1,8 kabarma payiyla, comelme x0,85 comelme oraniyla karisir): spreyin ortasinda durus degisimi kamerayi sicratmaz.`, `LandingPenaltyCurve inisten sonraki saniyelere gore hataya eklenen derecedir; yalniz 5 cmden yuksek dususlerde.`, `Hareket hatasi sonumu (MovementDecayRate) uygulanmaz: isabetli hiza inince hareket hatasi aninda 0 (ters tus). Egri manifestte durur.`, `Stability tepme sonumu (DecayRateAtStability + AdditionalDecayRate), TapEfficiency ve StabilityVisualization (CameraPop, nisangah saydamligi) okunur ama uygulanmaz.`, `AnimPunchTuning 1P silah vurusudur: Punch cm geri, Rotation derece; sonum suresi yorumdur.`, `ADS (ads blogu, docs/ADS.md): yakinlastirma tamamlaninca (IsCurrentlyZoomed) atis hizi x fireRateMultiplier, atis hatasinin FiringCurve parcasi x error.multipliers + error.addends (0 alti kirpilir; hareket ve inis hatasi aynen), tepme artimlari x recoil.*Multipliers, kamera popu x cameraPop; hareket hizi yakinlastirma miktariyla 1 -> movementRatio. Dunya FOV yatay aci / zoom, FOV ilerlemesi giris egrisinin fovZoomIn ile ertelenmis halidir; cikista dogrudan cikis egrisi.`, `Error.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `Error.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `Error.StabilityStateMultipliers[onAscender] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `Error.StabilityStateMultipliers[running] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `Error.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `PitchRecoil.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `PitchRecoil.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `PitchRecoil.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawDirectionManipulator.YawSwitchStabilityMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawRecoil.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawRecoil.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawRecoil.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`]
};
var Hn = [`walking`, `running`, `jumping`, `crouching`, `onAscender`, `flying`];
var Un = Hn.length;
var J = (e, t, n) => typeof e == `number` && Number.isFinite(e) && e >= t && e <= n;
function Y(e, t, n, r) {
  return de(e, t) && e.keys.every(e => e[1] >= n && e[1] <= r);
}
function Wn(e, t, n, r) {
  return Y(e, t, n, r);
}
function X(e, t, n) {
  return Array.isArray(e) && e.length === Un && e.every(e => J(e, t, n));
}
function Gn(e) {
  let t = e;
  if (!t || typeof t != `object` || !J(t.fireRate, 0.1, 30)) {
    return false;
  }
  let n = t.error;
  if (!n || !Y(n.firing, 1, 0, 20) || !X(n.stateMultipliers, 0, 10) || !X(n.powers, 0.05, 4)) {
    return false;
  }
  let r = n.movement;
  if (!r || !Y(r.walking, 0, 0, 45) || !Y(r.running, 0, 0, 45) || !Y(r.jumping, 0, 0, 45) || !Y(r.crouching, 0, 0, 45) || !Y(n.landing, 0, 0, 45) || !n.movementDecay || !Y(n.movementDecay.rate, 0, -100000, 100000) || !J(n.movementDecay.additional, 0, 100000)) {
    return false;
  }
  let i = t.recoil;
  if (!i || !i.pitch || !Y(i.pitch.curve, 1, -45, 45) || !X(i.pitch.stateMultipliers, 0, 10)) {
    return false;
  }
  let a = i.yaw;
  if (!a || !Y(a.curve, 1, -45, 45) || !X(a.stateMultipliers, 0, 10)) {
    return false;
  }
  let o = a.switch;
  if (!o || !J(o.baseChance, 0, 1) || !X(o.stateMultipliers, 0, 10) || !J(o.timeS, 0.001, 10) || !J(o.protectedShots, 0, 100)) {
    return false;
  }
  let s = i.stability;
  if (!s || !J(s.increaseRate, 0.01, 1000) || !J(s.additionalDecayRate, 0, 1000) || !Y(s.decayRate, 0, -100000, 100000)) {
    return false;
  }
  let c = t.recovery;
  if (!c || !Y(c.time, 1, 0, 10) || !J(c.maxS, 0, 10) || !J(c.tapEfficiency, 0, 100)) {
    return false;
  }
  let l = t.punch;
  if (!l || !J(l.punch, -100, 100) || !J(l.height, -100, 100) || !J(l.rotationDeg, -45, 45) || !J(l.adsPunch, -100, 100)) {
    return false;
  }
  let u = t.visualization;
  if (!u || !Y(u.pitchPop, 0, -100, 100) || !Y(u.yawPop, 0, -100, 100) || !Y(u.crosshairAlphaByPitch, 0, -10, 10) || !J(u.pitchMinPop, -100, 100) || !J(u.pitchMaxPop, -100, 100) || !J(u.yawMaxPop, -100, 100)) {
    return false;
  } else {
    return t.ads === undefined || Kn(t.ads);
  }
}
function Kn(e) {
  let t = e;
  if (!t || typeof t != `object` || !J(t.zoom, 1, 10) || t.fov1P !== null && !J(t.fov1P, 10, 120) || !Y(t.zoomIn, 2, -0.01, 1.01) || !Y(t.zoomOut, 2, -0.01, 1.01) || !Y(t.fovZoomIn, 0, 0, 1) || !J(t.zoomInS, 0.01, 2) || !J(t.cooldownS, 0, 2) || !J(t.cosmeticTrigger, 0, 1) || !J(t.fireRateMultiplier, 0.1, 2) || !J(t.movementRatio, 0.1, 1.5)) {
    return false;
  }
  let n = t.error;
  let r = t.recoil;
  let i = t.cameraPop;
  if (!n || !X(n.multipliers, 0, 10) || !X(n.addends, -10, 10) || !r || !X(r.pitchMultipliers, 0, 10) || !X(r.yawMultipliers, 0, 10)) {
    return false;
  } else {
    return !!i && J(i.pitch, 0, 2) && J(i.yaw, 0, 2);
  }
}
function qn(e) {
  let t = e;
  if (!t || typeof t != `object` || t.schema !== 1 || !Array.isArray(t.stances) || t.stances.length !== Un || !t.stances.every((e, t) => e === Hn[t])) {
    return null;
  }
  let n = t.weapons;
  if (!n || typeof n != `object` || !Gn(n.vandal) || !Gn(n.phantom)) {
    return null;
  } else {
    return {
      vandal: n.vandal,
      phantom: n.phantom
    };
  }
}
function Jn(e, t) {
  let n = e => [e, e, e, e, e, e];
  return {
    zoom: 1.25,
    fov1P: 55.2,
    zoomIn: {
      keys: [[-0.0002507493, 0.00049364567, 28.929018, 10.56258, `cubic`], [0.15, 1, 0.6764704, 0, `cubic`]]
    },
    zoomOut: {
      keys: [[-0.0002507493, 0.00049364567, 28.929018, 17.132683, `cubic`], [0.1, t, 2.0017579, 0, `cubic`]]
    },
    fovZoomIn: {
      keys: [[0.6, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
    },
    zoomInS: 0.15,
    cooldownS: 0.1,
    cosmeticTrigger: 0.25,
    fireRateMultiplier: 0.9,
    movementRatio: 0.76,
    error: {
      multipliers: n(1.15),
      addends: n(e)
    },
    recoil: {
      pitchMultipliers: n(0.7),
      yawMultipliers: n(0.7)
    },
    cameraPop: {
      pitch: 0.8,
      yaw: 0.8
    }
  };
}
var Yn = {
  vandal: {
    fireRate: 9.75,
    error: {
      firing: {
        keys: [[0, 0.25, 0, 0, `cubic`], [1, 0.3, 0.181966, -0.000834, `cubic`], [2, 0.35, 0.181869, 0.181869, `linear`], [5, 1, 0, 0, `linear`]]
      },
      stateMultipliers: [1, 1, 1, 0.85, 1, 1],
      powers: [0.75, 0.52, 0.52, 0.75, 0.52, 0.52],
      movement: {
        walking: {
          keys: [[0, 0, 0, 0, `constant`], [0.275, 3, 0, 0, `constant`], [0.601, 5, 3.6288788, 0, `constant`]]
        },
        running: {
          keys: [[0.601, 6, 3.6288788, 0, `constant`]]
        },
        jumping: {
          keys: [[0, 10, 0, 0, `linear`]]
        },
        crouching: {
          keys: [[0, 0, 0, 0, `cubic`], [0.29, 0, -0.0027382998, -0.0027382998, `linear`], [0.3, 0.8, 3.6288788, 0, `cubic`]]
        }
      },
      landing: {
        keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
      },
      movementDecay: {
        rate: {
          keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
        },
        additional: 4
      }
    },
    recoil: {
      pitch: {
        curve: {
          keys: [[0, 0, 0, 0, `linear`], [1, 0.4, 0, 0, `linear`], [2, 0.9, 0, 0, `linear`], [7, 7.6, 0.967771, 0.967771, `cubic`], [8.773702, 7.455394, 0.138619, 0.138619, `cubic`], [10.48918, 8.083668, 0.019691, 0.019691, `cubic`], [12.802314, 7.534721, 0.018103, 0.018103, `cubic`], [14.871182, 8.162995, 0.049517, 0.049517, `cubic`], [17.608381, 7.772705, 0.040253, 0.040253, `cubic`], [19.819836, 8.362191, 0.034535, 0.034535, `cubic`], [22.202414, 7.93136, 0.089791, 0.089791, `cubic`]]
        },
        stateMultipliers: [1, 1.8, 1, 0.85, 1.5, 1]
      },
      yaw: {
        curve: {
          keys: [[0, 0, 0.009512, 0.009512, `cubic`], [3, 0.15, 0.113663, 0.113663, `cubic`], [12.352562, 2, 0.149601, 0.149601, `cubic`], [14.953112, 1.9382, 0.016825, 0.016825, `cubic`], [17.167585, 2.081012, 0, 0, `cubic`], [19.308876, 1.9382, 0.008243, 0.008243, `cubic`], [21.808086, 2.119264, -0.003875, -0.003875, `cubic`], [24.053804, 1.919812, 0, 0, `linear`]]
        },
        stateMultipliers: [1, 1.5, 1, 0.85, 1.5, 1],
        switch: {
          baseChance: 0.1,
          stateMultipliers: [1, 1.5, 1.5, 0.67, 1.5, 1.5],
          timeS: 0.6,
          protectedShots: 6
        }
      },
      stability: {
        increaseRate: 12,
        additionalDecayRate: 1,
        decayRate: {
          keys: [[0, 2, 0, 0, `linear`]]
        }
      }
    },
    recovery: {
      time: {
        keys: [[0, 0.025, 0.2210704, 0, `linear`], [6, 0.375, 0, 0, `linear`]]
      },
      maxS: 0.375,
      tapEfficiency: 6
    },
    punch: {
      punch: -5,
      height: 0,
      rotationDeg: -1.15,
      adsPunch: -5
    },
    visualization: {
      pitchPop: {
        keys: [[0, 0, 0, 0, `linear`], [0.01, 0.15, -0.059356, -0.059356, `cubic`], [1, 0, -0.2993582, -0.29936376, `cubic`]]
      },
      yawPop: {
        keys: [[0, 0, 0, 0, `linear`], [0.01, 0.15, -0.059356, -0.059356, `cubic`], [1, 0, -0.2993582, -0.29936376, `cubic`]]
      },
      pitchMinPop: 5,
      pitchMaxPop: 7,
      yawMaxPop: 2,
      crosshairAlphaByPitch: {
        keys: [[0, 1, -0.0011315164, -0.0024416363, `cubic`], [7, 0, -0.4436298, -0.4436266, `cubic`]]
      }
    },
    ads: Jn(-0.13, 1)
  },
  phantom: {
    fireRate: 11,
    error: {
      firing: {
        keys: [[0, 0.2, 0, -0.0020008478, `cubic`], [1, 0.28, 0.12040161, 0, `cubic`], [2, 0.36, 0.221866, 0.056994, `linear`], [4, 0.9, 0.161359, 0.161359, `linear`]]
      },
      stateMultipliers: [1, 1, 1, 0.85, 1, 1],
      powers: [0.75, 0.52, 0.52, 0.75, 0.52, 0.52],
      movement: {
        walking: {
          keys: [[0, 0, 0, 0, `constant`], [0.275, 3, 0, 0, `constant`], [0.601, 5, 3.6288788, 0, `constant`]]
        },
        running: {
          keys: [[0.601, 6, 3.6288788, 0, `constant`]]
        },
        jumping: {
          keys: [[0, 10, 0, 0, `linear`]]
        },
        crouching: {
          keys: [[0, 0, 0, 0, `cubic`], [0.29, 0, -0.0027382998, -0.0027382998, `linear`], [0.3, 0.8, 3.6288788, 0, `cubic`]]
        }
      },
      landing: {
        keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
      },
      movementDecay: {
        rate: {
          keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
        },
        additional: 4
      }
    },
    recoil: {
      pitch: {
        curve: {
          keys: [[0, 0, 0, 0, `linear`], [1, 0.3, 0, 0, `linear`], [2, 0.7, 0, 0, `linear`], [7, 6.4, 1.15, 1.15, `linear`], [9.084079, 6.76651, 0.01393, 0.01393, `cubic`], [12.301169, 6.473848, 0.03172, 0.03172, `cubic`], [15.277642, 6.962973, 0.033739, 0.033739, `cubic`], [18.204483, 6.67302, 0.027519, 0.027519, `cubic`], [21.131323, 7.124058, 0.004921, 0.004921, `cubic`], [24.751362, 6.705236, -0.004753, -0.004753, `cubic`], [27.909271, 7.091841, 0, 0, `cubic`]]
        },
        stateMultipliers: [1, 1.8, 1, 0.85, 1.5, 1]
      },
      yaw: {
        curve: {
          keys: [[0, 0, 0, 0, `cubic`], [3.162547, 0.092009, 0.089954, 0.089954, `cubic`], [13, 1.8, 0.015672, 0.015672, `cubic`], [15.560752, 1.737271, 0.006799, 0.006799, `cubic`], [18.188063, 1.835275, -0.007153, -0.007153, `cubic`], [20.337116, 1.703107, -0.007816, -0.007816, `cubic`], [22.00655, 1.80543, -0.001113, -0.001113, `cubic`], [24.02462, 1.699001, 0.004639, 0.004639, `cubic`], [26.214357, 1.824951, 0.003747, 0.003747, `cubic`], [28.092781, 1.714246, 0, 0, `cubic`]]
        },
        stateMultipliers: [1, 1.5, 1, 0.85, 1.5, 1],
        switch: {
          baseChance: 0.1,
          stateMultipliers: [1, 1.5, 1.5, 0.67, 1.5, 1.5],
          timeS: 0.6,
          protectedShots: 8
        }
      },
      stability: {
        increaseRate: 12,
        additionalDecayRate: 1,
        decayRate: {
          keys: [[0, 2, 0, 0, `linear`]]
        }
      }
    },
    recovery: {
      time: {
        keys: [[0, 0.02, 0.70501876, 0, `linear`], [4, 0.35, 0, 0, `linear`]]
      },
      maxS: 0.35,
      tapEfficiency: 4
    },
    punch: {
      punch: -2.5,
      height: 0,
      rotationDeg: -1.25,
      adsPunch: -2.5
    },
    visualization: {
      pitchPop: {
        keys: [[0, 0, 0, 0, `linear`], [0.01, 0.15, -0.059356, -0.059356, `cubic`], [1, 0, -0.2993582, -0.29936376, `cubic`]]
      },
      yawPop: {
        keys: [[0, 0, 0, 0, `linear`], [0.01, 0.15, -0.059356, -0.059356, `cubic`], [1, 0, -0.2993582, -0.29936376, `cubic`]]
      },
      pitchMinPop: 5,
      pitchMaxPop: 0,
      yawMaxPop: 2,
      crosshairAlphaByPitch: {
        keys: [[0, 1, -0.001132, -0.002442, `cubic`], [5.75, 0, -0.44363, -0.443627, `cubic`]]
      }
    },
    ads: Jn(-0.12, 1.00002)
  }
};
function Xn(e, t) {
  let n = e => Math.max(1, e.keys[e.keys.length - 1][0] * 1000);
  return {
    zoom: e.zoom,
    zoomIn: w(e.zoomIn),
    zoomOut: w(e.zoomOut),
    fovZoomIn: w(e.fovZoomIn),
    zoomInMs: n(e.zoomIn),
    zoomOutMs: n(e.zoomOut),
    cooldownMs: e.cooldownS * 1000,
    fireRateMultiplier: e.fireRateMultiplier,
    movementRatio: e.movementRatio,
    errorMult: Float64Array.from(e.error.multipliers),
    errorAdd: Float64Array.from(e.error.addends),
    pitchMult: Float64Array.from(e.recoil.pitchMultipliers),
    yawMult: Float64Array.from(e.recoil.yawMultipliers),
    popPitch: e.cameraPop.pitch,
    popYaw: e.cameraPop.yaw,
    punchCm: t,
    levels: [e.zoom],
    successiveMs: 0,
    fovSuccessiveZoomIn: null,
    breakZoomOnFire: false
  };
}
function Zn(e) {
  return {
    fireRate: e.fireRate,
    firingError: w(e.error.firing),
    errorMult: Float64Array.from(e.error.stateMultipliers),
    powers: Float64Array.from(e.error.powers),
    moveWalking: w(e.error.movement.walking),
    moveRunning: w(e.error.movement.running),
    moveJumping: w(e.error.movement.jumping),
    moveCrouching: w(e.error.movement.crouching),
    landing: w(e.error.landing),
    pitch: w(e.recoil.pitch.curve),
    pitchMult: Float64Array.from(e.recoil.pitch.stateMultipliers),
    yaw: w(e.recoil.yaw.curve),
    yawMult: Float64Array.from(e.recoil.yaw.stateMultipliers),
    yawSwitchChance: e.recoil.yaw.switch.baseChance,
    yawSwitchMult: Float64Array.from(e.recoil.yaw.switch.stateMultipliers),
    yawSwitchS: e.recoil.yaw.switch.timeS,
    protectedShots: e.recoil.yaw.switch.protectedShots,
    increaseRate: e.recoil.stability.increaseRate,
    recoveryTime: w(e.recovery.time),
    punchCm: e.punch.punch,
    punchRotationDeg: e.punch.rotationDeg,
    popPitch: w(e.visualization.pitchPop),
    popYaw: w(e.visualization.yawPop),
    pitchMinPop: e.visualization.pitchMinPop,
    pitchMaxPop: Math.max(e.visualization.pitchMinPop, e.visualization.pitchMaxPop),
    yawMaxPop: Math.max(0, e.visualization.yawMaxPop),
    ads: e.ads ? Xn(e.ads, e.punch.adsPunch) : null
  };
}
var Qn = Object.freeze({
  recoilScale: 1,
  yawScale: 1,
  errorScale: 1,
  movementErrorScale: 1,
  recoveryScale: 1,
  increaseRate: null,
  yawStart: `right`,
  yawSwitchScale: 1,
  air: true,
  landing: true
});
var $n = Object.freeze({
  viewTracking: 1,
  punchScale: 1
});
var er = qn(Vn);
var tr = er ?? Yn;
var nr = Object.freeze({
  source: er ? `manifest` : `defaults`,
  params: Object.freeze({
    vandal: Zn(tr.vandal),
    phantom: Zn(tr.phantom)
  }),
  tuning: Qn
});
function rr() {
  return {
    stability: 0,
    recoilStability: 0,
    yawDir: 1,
    yawTarget: 1,
    accruedSwitch: 0,
    pitchApplied: 0,
    yawApplied: 0,
    recovering: false,
    recoverTotalMs: 0,
    recoverElapsedMs: 0,
    airMs: 0,
    airJumped: false,
    sinceLandMs: Infinity,
    camPitchDeg: 0,
    camYawDeg: 0,
    popPitchDeg: 0,
    popYawDeg: 0,
    popMs: Infinity,
    playerView: false,
    startViewPitchDeg: 0,
    startViewYawDeg: 0,
    viewShiftPitchDeg: 0,
    viewShiftYawDeg: 0
  };
}
var ir = 0.01;
var ar = e => e.cameraPitchShare ?? 0.5;
var or = e => e.cameraYawShare ?? 0.5;
function sr(e, t) {
  if (e.popDurationMs !== undefined) {
    return e.popDurationMs;
  }
  let n = t.increaseRate ?? e.increaseRate;
  if (n > 0) {
    return 1000 / n;
  } else {
    return 0;
  }
}
function cr(e, t) {
  let n = e.ads;
  if (n !== undefined && n.phase === `zoomed`) {
    return t.ads;
  } else {
    return null;
  }
}
function lr(e, t, n) {
  let r = e.weapon.firing;
  let i = n > 0 ? n : 0;
  if (!e.move.grounded) {
    if (r.airMs === 0) {
      r.airJumped = t !== null && t.jumped;
    }
    r.airMs += i;
    return;
  }
  if (t !== null && t.landed && r.airMs > 0 && t.fallHeightM >= 0.05) {
    r.sinceLandMs = 0;
  } else {
    r.sinceLandMs += i;
  }
  r.airMs = 0;
  r.airJumped = false;
}
function ur(e, t) {
  return t.air && e.airMs > 0 && (e.airJumped || e.airMs >= 60);
}
var dr = {
  air: false,
  run: 0,
  crouch: 0
};
function fr(e, t) {
  dr.air = ur(e.weapon.firing, t);
  let n = e.move.crouch;
  dr.crouch = n > 0 ? n < 1 ? n : 1 : 0;
  let r = e.moveError;
  dr.run = e.movementState === `running` && r > 0 ? r < 1 ? r : 1 : 0;
  return dr;
}
function Z(e, t) {
  if (t.air) {
    return e[2];
  }
  let n = e[0] + (e[3] - e[0]) * t.crouch;
  return n + (e[1] - n) * t.run;
}
function pr() {
  return {
    firing: 0,
    firingRest: 0,
    movement: 0,
    power: 0.5
  };
}
function mr(e, t, n, r) {
  let i = e.weapon.firing;
  let a = fr(e, n);
  let o = Z(t.errorMult, a) * n.errorScale;
  r.firing = T(t.firingError, i.stability) * o;
  r.firingRest = T(t.firingError, 0) * o;
  let s = cr(e, t);
  if (s !== null) {
    let e = Z(s.errorMult, a);
    let t = Z(s.errorAdd, a);
    let n = r.firing * e + t;
    let i = r.firingRest * e + t;
    r.firing = n > 0 ? n : 0;
    r.firingRest = i > 0 ? i : 0;
  }
  let c = e.runSpeed > 0 ? e.runSpeed : 1;
  let l = Math.sqrt(e.move.vx * e.move.vx + e.move.vz * e.move.vz) / c;
  let u = 0;
  if (a.air) {
    u = T(t.moveJumping, l);
  } else {
    let n = e.moveError > 0 ? e.moveError < 1 ? e.moveError : 1 : 0;
    switch (e.movementState) {
      case `accurate`:
        u = 0;
        break;
      case `walking`:
        u = T(t.moveWalking, l) * n;
        break;
      case `crouching`:
        u = T(t.moveCrouching, l) * n;
        break;
      case `running`:
        u = T(t.moveRunning, l) * n;
    }
  }
  if (n.landing && i.sinceLandMs < 1000000000) {
    u += T(t.landing, i.sinceLandMs / 1000);
  }
  r.movement = u * n.movementErrorScale;
  r.power = Z(t.powers, a);
  return r;
}
var hr = pr();
function gr(e, t, n) {
  let r = mr(e, t, n, hr);
  return r.firing + r.movement;
}
function _r(e, t, n, r) {
  let i = mr(e, t, n, hr);
  return i.firing * r + i.movement;
}
function vr() {
  return hr.power;
}
function yr(e, t, n, r, i) {
  let a = e * (n > 0 ? n < 1 ? n : 1 : 0) ** +t;
  let o = Math.PI * 2 * r;
  i.dYawDeg = a * Math.cos(o);
  i.dPitchDeg = a * Math.sin(o);
}
function br(e) {
  return Math.floor(e.stability);
}
function xr(e) {
  return e.stability === 0;
}
function Sr(e, t, n) {
  let r = e.weapon;
  let i = r.firing;
  let a = i.stability;
  if (a < 1) {
    let e = 1;
    if (n.yawStart === `random`) {
      let t = le(r.recoilRng);
      r.recoilRng = t.state;
      e = t.value < 0.5 ? -1 : 1;
    }
    i.yawDir = e;
    i.yawTarget = e;
    i.accruedSwitch = 0;
    i.yawApplied = e * T(t.yaw, i.recoilStability);
  } else if (a >= t.protectedShots && i.yawDir === i.yawTarget) {
    i.accruedSwitch += t.yawSwitchChance * Z(t.yawSwitchMult, fr(e, n)) * n.yawSwitchScale;
    let a = le(r.recoilRng);
    r.recoilRng = a.state;
    if (a.value < i.accruedSwitch) {
      i.yawTarget = -i.yawTarget;
      i.accruedSwitch = 0;
    }
  }
  if (a < 1 && i.playerView) {
    i.startViewPitchDeg = e.move.pitchDeg + i.camPitchDeg;
    i.startViewYawDeg = e.move.yawDeg + i.camYawDeg;
  }
  i.stability = a + 1;
  i.recovering = false;
  i.recoverElapsedMs = 0;
  let o = T(t.pitch, i.stability);
  i.popPitchDeg = Math.min(t.pitchMaxPop, Math.max(t.pitchMinPop, o)) * n.recoilScale;
  let s = i.yawDir * T(t.yaw, i.stability);
  i.popYawDeg = (s > t.yawMaxPop ? t.yawMaxPop : s < -t.yawMaxPop ? -t.yawMaxPop : s) * n.yawScale;
  let c = cr(e, t);
  if (c !== null) {
    i.popPitchDeg *= c.popPitch;
    i.popYawDeg *= c.popYaw;
  }
  i.popMs = 0;
}
function Cr(e, t, n, r) {
  if (t < n) {
    return T(e, r + (1 - r) * (t / n));
  } else {
    return 0;
  }
}
function wr(e, t, n, r) {
  let i = e.weapon.firing;
  let a = e.weapon.recoil;
  let o = sr(t, n);
  let s = t.popPeakU ?? ir;
  let c = i.popPitchDeg * Cr(t.popPitch, i.popMs, o, s);
  let l = i.popYawDeg * Cr(t.popYaw, i.popMs, o, s);
  if (i.popMs < o) {
    i.popMs += r;
  }
  i.camPitchDeg = ar(t) * a.pitchDeg + c;
  i.camYawDeg = or(t) * a.yawDeg + l;
}
function Tr(e, t, n, r, i) {
  let a = e.weapon.recoil;
  let o = r - ar(t) * a.pitchDeg;
  if (o !== 0) {
    let t = e.move.pitchDeg + r;
    let i = t - o;
    let a = o > 0 ? Math.min(t, n.startViewPitchDeg) : Math.max(t, n.startViewPitchDeg);
    let s = o > 0 ? i < a ? a - i : 0 : i > a ? a - i : 0;
    if (s !== 0) {
      e.move.pitchDeg += s;
      n.viewShiftPitchDeg += s;
    }
  }
  let s = i - or(t) * a.yawDeg;
  if (s !== 0) {
    let t = e.move.yawDeg + i;
    let r = t - s;
    let a = s > 0 ? Math.min(t, n.startViewYawDeg) : Math.max(t, n.startViewYawDeg);
    let o = s > 0 ? r < a ? a - r : 0 : r > a ? a - r : 0;
    if (o !== 0) {
      e.move.yawDeg += o;
      n.viewShiftYawDeg += o;
    }
  }
}
function Er(e, t, n, r, i, a) {
  let o = e.weapon.firing;
  let s = e.weapon.recoil;
  let c = e.weapon.rt.msSinceShot;
  let l = a > 0 ? a : 0;
  s.msSinceShot = c;
  o.viewShiftPitchDeg = 0;
  o.viewShiftYawDeg = 0;
  if (r || c < i) {
    o.recovering = false;
    let r = n.increaseRate ?? t.increaseRate;
    let i = o.recoilStability + r * l / 1000;
    if (i > o.stability) {
      i = o.stability;
    }
    o.recoilStability = i;
    if (o.yawDir !== o.yawTarget) {
      let e = l * 2 / (t.yawSwitchS * 1000);
      o.yawDir = o.yawTarget > o.yawDir ? o.yawDir + e < o.yawTarget ? o.yawDir + e : o.yawTarget : o.yawDir - e > o.yawTarget ? o.yawDir - e : o.yawTarget;
    }
    let a = T(t.pitch, i);
    let c = o.yawDir * T(t.yaw, i);
    let u = fr(e, n);
    let d = cr(e, t);
    let f = d === null ? 1 : Z(d.pitchMult, u);
    let p = d === null ? 1 : Z(d.yawMult, u);
    let m = (a - o.pitchApplied) * Z(t.pitchMult, u) * n.recoilScale * f;
    let h = (c - o.yawApplied) * Z(t.yawMult, u) * n.yawScale * p;
    if (m !== 0) {
      s.pitchDeg += m;
    }
    if (h !== 0) {
      s.yawDeg += h;
    }
    o.pitchApplied = a;
    o.yawApplied = c;
    wr(e, t, n, l);
    return;
  }
  if (o.stability <= 0 && s.pitchDeg === 0 && s.yawDeg === 0) {
    o.stability = 0;
    o.recovering = false;
    wr(e, t, n, l);
    return;
  }
  if (!o.recovering) {
    let e = T(t.recoveryTime, o.stability) * 1000 * n.recoveryScale;
    o.recovering = true;
    o.recoverTotalMs = e > 1 ? e : 1;
    o.recoverElapsedMs = 0;
  }
  let u = o.recoverTotalMs - o.recoverElapsedMs;
  let d = u > l ? (u - l) / u : 0;
  o.recoverElapsedMs += l;
  let f = ar(t) * s.pitchDeg;
  let p = or(t) * s.yawDeg;
  if (d === 0) {
    o.stability = 0;
    o.recoilStability = 0;
    o.recovering = false;
    o.accruedSwitch = 0;
    o.yawDir = o.yawTarget;
    o.pitchApplied = 0;
    o.yawApplied = 0;
    s.pitchDeg = 0;
    s.yawDeg = 0;
  } else {
    o.stability *= d;
    s.pitchDeg *= d;
    s.yawDeg *= d;
    if (o.recoilStability > o.stability) {
      o.recoilStability = o.stability;
    }
    o.pitchApplied = T(t.pitch, o.recoilStability);
    o.yawApplied = o.yawDir * T(t.yaw, o.recoilStability);
  }
  if (o.playerView) {
    Tr(e, t, o, f, p);
  }
  wr(e, t, n, l);
}
function Dr() {
  return {
    pitchDeg: 0,
    yawDeg: 0,
    msSinceShot: 0
  };
}
function Or(e) {
  e.pitchDeg = 0;
  e.yawDeg = 0;
  e.msSinceShot = 0;
  return e;
}
function kr(e) {
  let t = Object.hasOwn(C, e) ? C[e] : undefined;
  if (!t) {
    throw Error(`skirmishRecoil: bilinmeyen silah sinifi '${String(e)}'`);
  }
  return t;
}
function Ar(e) {
  return kr(e).patternPitchDeg.length;
}
function jr(e, t) {
  return e.fireMode === `auto` && t >= Ar(e.classId);
}
function Mr(e) {
  let {
    intervals: t,
    ms: n
  } = kr(e.classId).recoveryDelay;
  return t * e.fireIntervalMs + n;
}
function Nr(e, t) {
  if (t < e.startIndex) {
    return 0;
  }
  let n = t - e.startIndex + 1;
  if (n <= e.rampShots) {
    return e.levelDeg * n / e.rampShots;
  }
  let r = e.holdShots + e.swingShots;
  let i = (n - e.rampShots - 1) % (r * 2);
  let a = e.levelDeg;
  if (i < e.holdShots) {
    return a;
  } else if (i < r) {
    return a * (1 - (i - e.holdShots + 1) * 2 / e.swingShots);
  } else if (i < r + e.holdShots) {
    return -a;
  } else {
    return a * (-1 + (i - r - e.holdShots + 1) * 2 / e.swingShots);
  }
}
function Pr(e, t, n, r, i = `accurate`, a = 1) {
  let o = kr(t.classId);
  let s = i === `running` && t.classId !== `ghost` ? 1 + (ee - 1) * a : 1;
  let c = Math.max(e.pitchDeg, o.pitchCeilingDeg * s);
  let l = n > 0 ? Math.floor(n) : 0;
  let u = r;
  if (l < o.patternPitchDeg.length) {
    e.pitchDeg += o.patternPitchDeg[l] * s;
  } else {
    e.pitchDeg += o.tailPitchDeg * s;
    let t = le(r);
    u = t.state;
    if (!o.yawWave) {
      let n = (t.value * 2 - 1) * o.tailYawDeg - o.yawCenterPull * e.yawDeg;
      let r = e.yawDeg + n;
      e.yawDeg = r > o.yawBoundDeg ? o.yawBoundDeg : r < -o.yawBoundDeg ? -o.yawBoundDeg : r;
    }
  }
  let d = o.yawWave;
  if (d) {
    e.yawDeg += Nr(d, l) - Nr(d, l - 1);
  }
  if (e.pitchDeg > c) {
    e.pitchDeg = c;
  }
  e.msSinceShot = 0;
  return u;
}
function Fr(e, t, n) {
  if (!(n > 0) || !Number.isFinite(n)) {
    return;
  }
  let r = e.msSinceShot;
  let i = r + n;
  e.msSinceShot = i;
  if (e.pitchDeg === 0 && e.yawDeg === 0) {
    return;
  }
  let a = Mr(t);
  let o = i - (r > a ? r : a);
  if (o <= 0) {
    return;
  }
  let s = Math.exp(-o / kr(t.classId).recoveryTauMs);
  e.pitchDeg = Ir(e.pitchDeg, s);
  e.yawDeg = Ir(e.yawDeg, s);
}
function Ir(e, t) {
  if (e === 0) {
    return 0;
  }
  let n = S;
  let r = (Math.abs(e) + n) * t - n;
  if (r > 0) {
    if (e > 0) {
      return r;
    } else {
      return -r;
    }
  } else {
    return 0;
  }
}
function Lr(e, t, n, r) {
  let i = t;
  if (e.yawDeg > 0 && i < 0) {
    let t = e.yawDeg < -i ? e.yawDeg : -i;
    e.yawDeg -= t;
    i += t;
  } else if (e.yawDeg < 0 && i > 0) {
    let t = -e.yawDeg < i ? -e.yawDeg : i;
    e.yawDeg += t;
    i -= t;
  }
  let a = n;
  if (e.pitchDeg > 0 && a < 0) {
    let t = e.pitchDeg < -a ? e.pitchDeg : -a;
    e.pitchDeg -= t;
    a += t;
  } else if (e.pitchDeg < 0 && a > 0) {
    let t = -e.pitchDeg < a ? -e.pitchDeg : a;
    e.pitchDeg += t;
    a -= t;
  }
  r.dYawDeg = i;
  r.dPitchDeg = a;
  return r;
}
function Rr(e, t, n, r, i = 1) {
  r.yawDeg = ((e + n.yawDeg * i + 180) % 360 + 360) % 360 - 180;
  let a = t + n.pitchDeg * i;
  r.pitchDeg = a > 89 ? 89 : a < -89 ? -89 : a;
  return r;
}
function zr(e, t, n, r) {
  let i = n <= 0 ? 0 : n >= 1 ? 1 : n;
  r.pitchDeg = e.pitchDeg + (t.pitchDeg - e.pitchDeg) * i;
  r.yawDeg = e.yawDeg + (t.yawDeg - e.yawDeg) * i;
  return r;
}
function Br(e, t) {
  t.pitchDeg = e.pitchDeg;
  t.yawDeg = e.yawDeg;
  t.msSinceShot = e.msSinceShot;
  return t;
}
var Vr = {
  schema: 2,
  gameVersion: `13.09`,
  stances: [`walking`, `running`, `jumping`, `crouching`, `onAscender`, `flying`],
  guns: {
    sheriff: {
      slot: `secondary`,
      fireMode: `semi`,
      autoRefireDelayS: 0.46,
      magazine: 6,
      reserve: 24,
      reload: {
        loadS: 1.25,
        animationS: 2.25
      },
      equip: {
        normalS: 1,
        fastS: 0.6,
        instantS: 0.2
      },
      movementRatio: 0.8,
      damage: [{
        startM: 0,
        endM: 30,
        head: 159.5,
        body: 55,
        legs: 46.75
      }, {
        startM: 30,
        endM: null,
        head: 145,
        body: 50,
        legs: 42.5
      }],
      wallPenetration: {
        stoppingDistanceMultiplier: 1.5,
        powerMultiplier: 1.2
      },
      tracers: {
        firstPerson: `Tracer_1P`,
        thirdPerson: `Tracer_3P`
      },
      camera: {
        pitchFollow: 0.8,
        yawFollow: 0.8
      },
      firing: {
        fireRate: 4,
        error: {
          firing: {
            keys: [[0, 0.25, 0, 0, `cubic`], [1, 1.1, 0.1043778, 0.10437854, `cubic`], [2, 2.75, 0, 0, `constant`]]
          },
          stateMultipliers: [1, 1, 1, 0.75, 1, 1],
          powers: [0.75, 0.52, 0.52, 0.75, 0.52, 0.52],
          movement: {
            walking: {
              keys: [[0, 0, 0, 0, `constant`], [0.275, 1.2, 0, 0, `constant`], [0.62, 3, 3.6288788, 0, `constant`]]
            },
            running: {
              keys: [[0.601, 3, 3.6288788, 0, `constant`]]
            },
            jumping: {
              keys: [[0, 7, 0, 0, `linear`]]
            },
            crouching: {
              keys: [[0, 0, 0, 0, `cubic`], [0.25, 0, -0.0027382998, 0, `constant`], [0.3, 0.5, 3.6288788, 0, `cubic`]]
            }
          },
          landing: {
            keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
          },
          movementDecay: {
            rate: {
              keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
            },
            additional: 4
          }
        },
        recoil: {
          pitch: {
            curve: {
              keys: [[0, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`], [2, 2, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1.5, 1, 1, 1.5, 1]
          },
          yaw: {
            curve: {
              keys: [[0, 0, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1.5, 1, 1, 1.5, 1],
            switch: {
              baseChance: 0,
              stateMultipliers: [1, 1, 1, 1, 1, 1],
              timeS: 0.225,
              protectedShots: 0
            }
          },
          stability: {
            increaseRate: 12,
            additionalDecayRate: 0.5,
            decayRate: {
              keys: [[0, 2, 0, 0, `linear`]]
            }
          }
        },
        recovery: {
          time: {
            keys: [[0, 0.025, 0.05988054, 0, `linear`], [2, 0.25, 0.6412872, 0.6412862, `linear`], [3, 0.5, 0, 0, `linear`]]
          },
          maxS: 0.5,
          tapEfficiency: 2
        },
        punch: {
          punch: -5,
          height: -0.25,
          rotationDeg: -2,
          adsPunch: -5
        },
        visualization: {
          pitchPop: {
            keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.5, -0.037077, -0.037076, `linear`], [1, 0, -0.172203, -0.172203, `linear`]]
          },
          yawPop: {
            keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.25, -0.037077, -0.037076, `linear`], [1, 0, -0.172203, -0.172203, `linear`]]
          },
          pitchMinPop: 8,
          pitchMaxPop: 0,
          yawMaxPop: 0,
          crosshairAlphaByPitch: {
            keys: [[0, 1, 0.0054213763, 0, `linear`], [3, 0, -0.52790296, -0.5278984, `cubic`]]
          }
        }
      }
    },
    operator: {
      slot: `primary`,
      fireMode: `semi`,
      autoRefireDelayS: null,
      magazine: 5,
      reserve: 10,
      reload: {
        loadS: 2,
        animationS: 3.7
      },
      equip: {
        normalS: 1.5,
        fastS: 0.9,
        instantS: 0.5
      },
      movementRatio: 0.76,
      damage: [{
        startM: 0,
        endM: null,
        head: 255,
        body: 150,
        legs: 120
      }],
      wallPenetration: {
        stoppingDistanceMultiplier: 1.5,
        powerMultiplier: 1.2
      },
      tracers: {
        firstPerson: `SniperTracerTrailBolt`,
        thirdPerson: `SniperTracerTrailBolt_3P`
      },
      camera: null,
      firing: {
        fireRate: 0.6,
        error: {
          firing: {
            keys: [[0, 5, 0, 0, `linear`], [0.35, 5.25, 0, 0, `linear`]]
          },
          stateMultipliers: [1, 1, 1, 0.9, 1, 1],
          powers: [0.75, 0.52, 0.52, 0.75, 0.52, 0.52],
          movement: {
            walking: {
              keys: [[0, 0, 0, 0, `constant`], [0.15, 10, 0, 0, `constant`], [0.62, 15, 3.628879, 0, `constant`]]
            },
            running: {
              keys: [[0.62, 15, 3.628879, 0, `constant`]]
            },
            jumping: {
              keys: [[0, 15, 0, 0, `linear`]]
            },
            crouching: {
              keys: [[0, 0, 0, 0, `constant`], [0.15, 3.75, 0, 0, `constant`], [0.3, 7.5, 0, 0, `constant`]]
            }
          },
          landing: {
            keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
          },
          movementDecay: {
            rate: {
              keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
            },
            additional: 4
          }
        },
        recoil: {
          pitch: {
            curve: {
              keys: [[0, 0, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1.5, 1, 1, 1.5, 1]
          },
          yaw: {
            curve: {
              keys: [[0, 0, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1.5, 1, 1, 1.5, 1],
            switch: {
              baseChance: 0,
              stateMultipliers: [1, 1, 1, 1, 1, 1],
              timeS: 0.225,
              protectedShots: 0
            }
          },
          stability: {
            increaseRate: 12,
            additionalDecayRate: 0.5,
            decayRate: {
              keys: [[0, 2, 0, 0, `linear`]]
            }
          }
        },
        recovery: {
          time: {
            keys: [[0, 0, 0, 0, `linear`]]
          },
          maxS: 0,
          tapEfficiency: 0
        },
        punch: {
          punch: 0,
          height: 0,
          rotationDeg: 0,
          adsPunch: 0
        },
        visualization: {
          pitchPop: {
            keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 1.25, -0.7311652, -0.73116446, `linear`], [1, 0, 0.17380105, 0.1738018, `linear`]]
          },
          yawPop: {
            keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.75, -0.731165, -0.731164, `linear`], [1, 0, 0.173801, 0.173802, `linear`]]
          },
          pitchMinPop: 3,
          pitchMaxPop: 0,
          yawMaxPop: 0,
          crosshairAlphaByPitch: {
            keys: [[0, 1, 0.0054213763, 0, `linear`], [3, 0, -0.52790296, -0.5278984, `cubic`]]
          }
        }
      },
      ads: {
        multiplierType: `Sniper`,
        levels: [{
          zoom: 2.5,
          fov1P: 5
        }, {
          zoom: 5,
          fov1P: 5
        }],
        zoomIn: {
          keys: [[-0.0002507493, 0.00049364567, 28.929018, 1.8253149, `cubic`], [0.2, 1, 1.6407379, 0, `cubic`]]
        },
        zoomOut: null,
        fovZoomIn: {
          keys: [[0.85, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
        },
        fovSuccessiveZoomIn: {
          keys: [[0, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
        },
        zoomInS: 0.2,
        successiveS: 0,
        zoomOutS: 0,
        cooldownS: 0.225,
        cosmeticTrigger: 0.85,
        cycle: {
          onTriggerInput: true,
          triggerActions: [`WentDown`, `IsDown`],
          holdCyclingDelayS: 0.01
        },
        afterFiring: `BreakZoom`,
        fireRateMultiplier: null,
        flaggedZoomSettings: {
          disabled: true,
          durationMultiplier: 0.5
        },
        movementRatio: 0.72,
        canFireWhileZooming: null,
        autoRefireDelayS: null,
        crouchingOrInZoomModifier: {
          error: {
            keys: [[0.15, 0, 0, 0, `linear`], [0.25, 1, 0, 0, `linear`]]
          },
          pitch: {
            keys: [[0.15, 0, 0, 0, `linear`], [0.25, 1, 0, 0, `linear`]]
          },
          yaw: {
            keys: [[0.15, 0, 0, 0, `linear`], [0.25, 1, 0, 0, `linear`]]
          }
        },
        firing: {
          fireRate: 0.6,
          error: {
            firing: {
              keys: [[0, 0, 0, 0, `linear`], [0.25, 1, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1, 1, 1, 1, 1],
            powers: [0.75, 0.75, 0.75, 0.75, 0.75, 0.75],
            movement: {
              walking: {
                keys: [[0, 0, 0, 0, `constant`], [0.15, 10, 0, 0, `constant`], [0.62, 15, 3.628879, 0, `constant`]]
              },
              running: {
                keys: [[0.62, 15, 3.628879, 0, `constant`]]
              },
              jumping: {
                keys: [[0, 20, 0, 0, `linear`]]
              },
              crouching: {
                keys: [[0, 0, 0, 0, `constant`], [0.15, 3.75, 0, 0, `constant`], [0.3, 7.5, 0, 0, `constant`]]
              }
            },
            landing: {
              keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
            },
            movementDecay: {
              rate: {
                keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
              },
              additional: 4
            }
          },
          recoil: {
            pitch: {
              curve: {
                keys: [[0, 0, 0, 0, `linear`]]
              },
              stateMultipliers: [1, 1.5, 1, 1, 1.5, 1]
            },
            yaw: {
              curve: {
                keys: [[0, 0, 0, 0, `linear`]]
              },
              stateMultipliers: [1, 1.5, 1, 1, 1.5, 1],
              switch: {
                baseChance: 0,
                stateMultipliers: [1, 1, 1, 1, 1, 1],
                timeS: 0.225,
                protectedShots: 0
              }
            },
            stability: {
              increaseRate: 12,
              additionalDecayRate: 0.5,
              decayRate: {
                keys: [[0, 2, 0, 0, `linear`]]
              }
            }
          },
          recovery: {
            time: {
              keys: [[0, 0, 0, 0, `linear`]]
            },
            maxS: 0,
            tapEfficiency: 0
          },
          punch: {
            punch: 0,
            height: 0,
            rotationDeg: 0,
            adsPunch: 0
          },
          visualization: {
            pitchPop: {
              keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 1.25, -0.7311652, -0.73116446, `linear`], [1, 0, 0.17380105, 0.1738018, `linear`]]
            },
            yawPop: {
              keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.75, -0.731165, -0.731164, `linear`], [1, 0, 0.173801, 0.173802, `linear`]]
            },
            pitchMinPop: 3,
            pitchMaxPop: 0,
            yawMaxPop: 0,
            crosshairAlphaByPitch: {
              keys: [[0, 1, 0.0054213763, 0, `linear`], [3, 0, -0.52790296, -0.5278984, `cubic`]]
            }
          }
        }
      }
    }
  },
  sources: {
    sheriff: {
      gun: `ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/RevolverPistol.uasset`,
      chain: [`ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/RevolverPistol.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun.uasset`],
      projectile: `ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/Projectile_Revolver.uasset`,
      projectileChain: [`ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/Projectile_Revolver.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Projectile_Gun.uasset`],
      component: `Stability_GEN_VARIABLE`,
      curves: {
        "error.movement.walking": `ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/FlaggedStability_WalkingMovementError_RevolverPistol.uasset`,
        "error.movement.running": `ShooterGame/Content/Equippables/Guns/Sidearms/Revolver/FlaggedStability_RunningMovementError_RevolverPistol.uasset`,
        "error.movement.jumping": `ShooterGame/Content/Equippables/Guns/_Core/Curves/JumpMovementErrorCurvePistol.uasset`,
        "error.movement.crouching": `ShooterGame/Content/Equippables/Guns/_Core/Curves/CrouchingMovementErrorCurvePistol.uasset`,
        "error.landing": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_LandingPenalty_v2.uasset`,
        "error.movementDecay.rate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_ErrorDecayRate.uasset`,
        "recoil.stability.decayRate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_RecoilDecayRate.uasset`,
        "visualization.crosshairAlphaByPitch": `ShooterGame/Content/UI/InGame/HUD/Crosshairs/PitchCrosshairAlpha.uasset`
      }
    },
    operator: {
      gun: `ShooterGame/Content/Equippables/Guns/SniperRifles/Boltsniper/BoltSniper.uasset`,
      chain: [`ShooterGame/Content/Equippables/Guns/SniperRifles/Boltsniper/BoltSniper.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun_Sniper.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun_Zoomable.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Gun.uasset`],
      projectile: `ShooterGame/Content/Equippables/Guns/SniperRifles/Boltsniper/Projectile_BoltSniperRifle.uasset`,
      projectileChain: [`ShooterGame/Content/Equippables/Guns/SniperRifles/Boltsniper/Projectile_BoltSniperRifle.uasset`, `ShooterGame/Content/Equippables/Guns/_Core/Projectile_Gun.uasset`],
      component: `Stability_GEN_VARIABLE`,
      curves: {
        "error.movement.walking": `ShooterGame/Content/Equippables/Guns/_Core/Curves/WalkingMovementErrorCurveBoltSniper.uasset`,
        "error.movement.running": `ShooterGame/Content/Equippables/Guns/_Core/Curves/RunningMovementErrorCurveSniperRifles.uasset`,
        "error.movement.crouching": `ShooterGame/Content/Equippables/Guns/_Core/Curves/CrouchingMovementErrorCurveBoltSniper.uasset`,
        "error.landing": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_LandingPenalty_v2.uasset`,
        "error.movementDecay.rate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_ErrorDecayRate.uasset`,
        "recoil.stability.decayRate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_RecoilDecayRate.uasset`,
        "visualization.crosshairAlphaByPitch": `ShooterGame/Content/UI/InGame/HUD/Crosshairs/PitchCrosshairAlpha.uasset`,
        "ads.firing.error.movement.walking": `ShooterGame/Content/Equippables/Guns/_Core/Curves/WalkingMovementErrorCurveBoltSniper.uasset`,
        "ads.firing.error.movement.running": `ShooterGame/Content/Equippables/Guns/_Core/Curves/RunningMovementErrorCurveSniperRifles.uasset`,
        "ads.firing.error.movement.jumping": `ShooterGame/Content/Equippables/Guns/_Core/Curves/JumpingMovementErrorCurve_SniperRifles.uasset`,
        "ads.firing.error.movement.crouching": `ShooterGame/Content/Equippables/Guns/_Core/Curves/CrouchingMovementErrorCurveBoltSniper.uasset`,
        "ads.firing.error.landing": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_LandingPenalty_v2.uasset`,
        "ads.firing.error.movementDecay.rate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_ErrorDecayRate.uasset`,
        "ads.firing.recoil.stability.decayRate": `ShooterGame/Content/Equippables/Guns/_Core/Curve_Gun_RecoilDecayRate.uasset`,
        "ads.firing.visualization.crosshairAlphaByPitch": `ShooterGame/Content/UI/InGame/HUD/Crosshairs/PitchCrosshairAlpha.uasset`
      }
    }
  },
  interpretation: [`Atis modeli tufeklerle aynidir (clutchWeaponFiring.generated.json interpretation, docs/CLUTCH_WEAPON_FIRING.md); firing blogu ayni okuyucuyla (lib/weaponFiringRead.mjs) yazilir.`, `fireMode: FiringTriggerInputs yalniz WentDown ise semi (basis basina bir mermi), IsDown da varsa auto.`, `autoRefireDelayS (Gun AutoPrimaryRefireDelay) [yorum]: semi silahta tetik basili kalirsa son atistan bu kadar saniye sonra yeni mermi cikar; birakip basmak 1 / fireRate araligina iner. Deger silahin kendi sinif varsayilaninda yazar, ama Gun Blueprint bayt kodunda onu okuyan tek islev GetMobileAutoPrimaryRefireDelay adini tasir; PC istemcisinin ayni degeri kullandigi paketlerden dogrulanamadi.`, `reload: sarjor LoadTime aninda dolar, silah AnimationTime sonunda atese hazirdir (doldurma durumunun toplam suresi).`, `equip: ReadyingTimes[0] olagan cekme; [1] hizli, [2] aninda cekme oyunda ayri kosullara baglidir, okunur ama kullanilmaz.`, `damage: govde hasari DistanceToDamageCurve (sabit basamaklar), bas ve bacak DistanceToRegionalDamageMultiplierCurve[1] / [2] carpani; dizin sirasi referans tufegin mermisi valorant-api tablosuyla karsilastirilarak dogrulanir. Son araligin ucu acik (endM null): azami menzil bu paketlerde yok.`, `movementRatio: Gun AlwaysMovementRatio, silah eldeyken kosu hizi carpani.`, `tracers: merminin TracerProjectileEffectComponent.TracerEffects sablonlari (0 = aticinin kendi gorusu, 1 = digerleri); calisma ani bunlari clutchWeaponFx setlerine esler.`, `camera (VAL-812): StabilityVisualization.CameraTuning.CameraFollowTuning Pitch/YawRecoilFollowPercent, kameranin tepmeden aldigi pay. Tufekler bu alani yazmaz; olculen paylari 0,5 (CLUTCH_CAMERA_RECOIL_SHARE) native varsayilan kabul edilir [cikarim]. null = zincir yazmiyor.`, `Comp_Gun_FlaggedStability (GameRule PrototypeStability) acik oldugunda oyun FlaggedStability_GEN_VARIABLE setine gecer; oyun kurali bu paketlerde degil sunucudadir. DefaultStability etiketli canli set okunur (tufeklerle ayni karar).`, `Error.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `Error.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `Error.StabilityStateMultipliers[onAscender] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `Error.StabilityStateMultipliers[running] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `Error.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `PitchRecoil.StabilityStateMultipliers[crouching] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `PitchRecoil.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `PitchRecoil.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `PitchRecoil.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `PitchRecoilStabilityDecayRate.IncreaseRate pakette yok (native varsayilan bilinmiyor): 12 kabul edildi [yorum].`, `YawDirectionManipulator.ProtectedBulletCount pakette yok ve BaseYawSwitchChance 0 (yon hic donmez): 0 kabul edildi.`, `YawDirectionManipulator.YawSwitchStabilityMultipliers[crouching] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawDirectionManipulator.YawSwitchStabilityMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawDirectionManipulator.YawSwitchStabilityMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawDirectionManipulator.YawSwitchStabilityMultipliers[onAscender] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawDirectionManipulator.YawSwitchStabilityMultipliers[running] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawDirectionManipulator.YawSwitchStabilityMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawRecoil.StabilityStateMultipliers[crouching] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawRecoil.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawRecoil.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `YawRecoil.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: EquippableSlot zincirde yok (birincil tufekler AK / ACR de yazmaz; yalniz tabanca Secondary yazar): primary kabul edildi [yorum].`, `operator: Error.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: Error.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: Error.StabilityStateMultipliers[onAscender] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: Error.StabilityStateMultipliers[running] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: Error.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: GunRecoveryTimeInSeconds pakette yok ve RecoveryTimeCurve her yerde 0 (toparlanma aninda): 0 kabul edildi.`, `operator: IncreaseRate (12, kabul) kamera pop'u olan bu silahta etkisiz degil: kendi pop suresi verilmezse pop suresi 1000 / IncreaseRate = 83.333333 ms olur (clutchFiringModel firingPopDurationMs); oynanis kartinda karar verilecek [yorum].`, `operator: PitchRecoil.StabilityStateMultipliers[crouching] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: PitchRecoil.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: PitchRecoil.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: PitchRecoil.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: PitchRecoilStabilityDecayRate.IncreaseRate pakette yok (native varsayilan bilinmiyor): 12 kabul edildi [yorum].`, `operator: YawDirectionManipulator.BaseYawSwitchChance pakette yok ve yatay tepme egrisi her yerde 0 (yon donmesi gorunmez): 0 kabul edildi.`, `operator: YawDirectionManipulator.ProtectedBulletCount pakette yok ve BaseYawSwitchChance 0 (yon hic donmez): 0 kabul edildi.`, `operator: YawDirectionManipulator.YawSwitchStabilityMultipliers[crouching] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawDirectionManipulator.YawSwitchStabilityMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawDirectionManipulator.YawSwitchStabilityMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawDirectionManipulator.YawSwitchStabilityMultipliers[onAscender] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawDirectionManipulator.YawSwitchStabilityMultipliers[running] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawDirectionManipulator.YawSwitchStabilityMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawRecoil.StabilityStateMultipliers[crouching] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawRecoil.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawRecoil.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: YawRecoil.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.canFireWhileZooming: FiringStateComponent.bCanFireWhileZooming zincirde yok (native varsayilan bilinmiyor): null [yorum].`, `operator: ads.fireRateMultiplier: zincirde Comp_Gun_ZoomFiringRateModifier bileseni yok; dürbünlü atis hizi ZoomedFiringState.FiringRate (null = carpan yok).`, `operator: ads.firing (ZoomedStability): Error.StabilityStateMultipliers[crouching] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): Error.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): Error.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): Error.StabilityStateMultipliers[onAscender] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): Error.StabilityStateMultipliers[running] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): Error.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): GunRecoveryTimeInSeconds pakette yok ve RecoveryTimeCurve her yerde 0 (toparlanma aninda): 0 kabul edildi.`, `operator: ads.firing (ZoomedStability): PitchRecoil.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): PitchRecoil.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): PitchRecoil.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): PitchRecoilStabilityDecayRate.IncreaseRate pakette yok (native varsayilan bilinmiyor): 12 kabul edildi [yorum].`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.BaseYawSwitchChance pakette yok ve yatay tepme egrisi her yerde 0 (yon donmesi gorunmez): 0 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.ProtectedBulletCount pakette yok ve BaseYawSwitchChance 0 (yon hic donmez): 0 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.TimeToSwitchYaw pakette yok ve yon hic donmez (okunmaz): canli setin 0.225 sn degeri yazildi.`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.YawSwitchStabilityMultipliers[crouching] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.YawSwitchStabilityMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.YawSwitchStabilityMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.YawSwitchStabilityMultipliers[onAscender] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.YawSwitchStabilityMultipliers[running] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawDirectionManipulator.YawSwitchStabilityMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawRecoil.StabilityStateMultipliers[flying] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawRecoil.StabilityStateMultipliers[jumping] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.firing (ZoomedStability): YawRecoil.StabilityStateMultipliers[walking] pakette yok (native StabilityComponent varsayilani): 1 kabul edildi.`, `operator: ads.zoomOut: egrinin 2 anahtari ayni anda (t = 0); gecis anlik, egri null.`]
};
var Hr = {
  headhunter: {
    slot: `ability`,
    fireMode: `semi`,
    autoRefireDelayS: 0.46,
    magazine: 8,
    reserve: 0,
    reload: null,
    equip: {
      normalS: 0.3,
      fastS: 0.3,
      instantS: 0.3
    },
    movementRatio: 0.8,
    damage: [{
      startM: 0,
      endM: null,
      head: 159.5,
      body: 55,
      legs: 46.75
    }],
    wallPenetration: {
      stoppingDistanceMultiplier: 1.5,
      powerMultiplier: 1.2
    },
    tracers: {
      firstPerson: `Tracer_1P`,
      thirdPerson: `Tracer_3P`
    },
    camera: null,
    firing: {
      fireRate: 4,
      error: {
        firing: {
          keys: [[0, 0.25, 0, 0, `cubic`], [0.075, 1.5, 10.764265, 10.764264, `cubic`], [0.1, 3, 0, 0, `constant`]]
        },
        stateMultipliers: [1, 1, 1, 0.75, 1, 1],
        powers: [0.75, 0.52, 0.52, 0.75, 0.52, 0.52],
        movement: {
          walking: {
            keys: [[0, 0, 0, 0, `constant`], [0.275, 1.2, 0, 0, `constant`], [0.62, 3, 3.6288788, 0, `constant`]]
          },
          running: {
            keys: [[0.601, 3, 3.6288788, 0, `constant`]]
          },
          jumping: {
            keys: [[0, 7, 0, 0, `linear`]]
          },
          crouching: {
            keys: [[0, 0, 0, 0, `cubic`], [0.25, 0, -0.0027382998, 0, `constant`], [0.3, 0.5, 3.6288788, 0, `cubic`]]
          }
        },
        landing: {
          keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
        },
        movementDecay: {
          rate: {
            keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
          },
          additional: 4
        }
      },
      recoil: {
        pitch: {
          curve: {
            keys: [[0, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`], [2, 2, 0, 0, `linear`]]
          },
          stateMultipliers: [1, 1.5, 1, 1, 1.5, 1]
        },
        yaw: {
          curve: {
            keys: [[0, 0, 0, 0, `linear`]]
          },
          stateMultipliers: [1, 1.5, 1, 1, 1.5, 1],
          switch: {
            baseChance: 0,
            stateMultipliers: [1, 1, 1, 1, 1, 1],
            timeS: 0.225,
            protectedShots: 0
          }
        },
        stability: {
          increaseRate: 12,
          additionalDecayRate: 0.5,
          decayRate: {
            keys: [[0, 2, 0, 0, `linear`]]
          }
        }
      },
      recovery: {
        time: {
          keys: [[0, 0.025, 0.059881, 0, `linear`], [2, 0.25, 0.641287, 0.641286, `linear`], [3, 0.5, 0, 0, `linear`]]
        },
        maxS: 0.5,
        tapEfficiency: 2.25
      },
      punch: {
        punch: -5,
        height: -0.25,
        rotationDeg: -2,
        adsPunch: -5
      },
      visualization: {
        pitchPop: {
          keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.5, -0.037077, -0.037076, `linear`], [1, 0, -0.172203, -0.172203, `linear`]]
        },
        yawPop: {
          keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.25, -0.037077, -0.037076, `linear`], [1, 0, -0.172203, -0.172203, `linear`]]
        },
        pitchMinPop: 8,
        pitchMaxPop: 0,
        yawMaxPop: 0,
        crosshairAlphaByPitch: {
          keys: [[0, 1, 0.0054213763, 0, `linear`], [3, 0, -0.52790296, -0.5278984, `cubic`]]
        }
      }
    },
    ads: {
      multiplierType: null,
      levels: [{
        zoom: 1.5,
        fov1P: 25
      }],
      zoomIn: {
        keys: [[-0.0002507493, 0.00049364567, 28.929018, 3.3514767, `cubic`], [0.15, 1, 0.0039488515, 0, `cubic`]]
      },
      zoomOut: {
        keys: [[-0.0002507493, 0.00049364567, 28.929018, -0.3345463, `cubic`], [0.1, 1.00002, 2.0017579, 0, `cubic`]]
      },
      fovZoomIn: {
        keys: [[0.6, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
      },
      fovSuccessiveZoomIn: {
        keys: [[0, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
      },
      zoomInS: 0.15,
      successiveS: 0,
      zoomOutS: null,
      cooldownS: 0.1,
      cosmeticTrigger: 0.25,
      cycle: {
        onTriggerInput: true,
        triggerActions: [`WentDown`],
        holdCyclingDelayS: null
      },
      afterFiring: null,
      fireRateMultiplier: 0.9,
      flaggedZoomSettings: {
        disabled: false,
        durationMultiplier: 0.5
      },
      movementRatio: 0.76,
      canFireWhileZooming: null,
      autoRefireDelayS: null,
      crouchingOrInZoomModifier: {
        error: null,
        pitch: null,
        yaw: null
      },
      firing: {
        fireRate: 4,
        error: {
          firing: {
            keys: [[0, 0, 0, 0, `cubic`], [1, 1.1, 0.104378, 0.104379, `cubic`], [2, 2.75, 0, 0, `constant`]]
          },
          stateMultipliers: [1, 1, 1, 0.75, 1, 1],
          powers: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
          movement: {
            walking: {
              keys: [[0, 0, 0, 0, `constant`], [0.275, 1.2, 0, 0, `constant`], [0.62, 3, 3.6288788, 0, `constant`]]
            },
            running: {
              keys: [[0.601, 3, 3.6288788, 0, `constant`]]
            },
            jumping: {
              keys: [[0, 7, 0, 0, `linear`]]
            },
            crouching: {
              keys: [[0, 0, 0, 0, `cubic`], [0.25, 0, -0.0027382998, 0, `constant`], [0.3, 0.5, 3.6288788, 0, `cubic`]]
            }
          },
          landing: {
            keys: [[0, 0.5, -3, -3, `cubic`], [0.2, 0, -0.78404486, -0.78404427, `cubic`]]
          },
          movementDecay: {
            rate: {
              keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
            },
            additional: 4
          }
        },
        recoil: {
          pitch: {
            curve: {
              keys: [[0, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`], [2, 2, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1.5, 1, 1, 1.5, 1]
          },
          yaw: {
            curve: {
              keys: [[0, 0, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1.5, 1, 1, 1.5, 1],
            switch: {
              baseChance: 0,
              stateMultipliers: [1, 1, 1, 1, 1, 1],
              timeS: 0.225,
              protectedShots: 0
            }
          },
          stability: {
            increaseRate: 12,
            additionalDecayRate: 0.5,
            decayRate: {
              keys: [[0, 2, 0, 0, `linear`]]
            }
          }
        },
        recovery: {
          time: {
            keys: [[0, 0.025, 0.059881, 0, `linear`], [2, 0.25, 0.641287, 0.641286, `linear`], [3, 0.5, 0, 0, `linear`]]
          },
          maxS: 0.5,
          tapEfficiency: 10
        },
        punch: {
          punch: -5,
          height: -0.25,
          rotationDeg: -2,
          adsPunch: -5
        },
        visualization: {
          pitchPop: {
            keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.5, -0.037077, -0.037076, `linear`], [1, 0, -0.172203, -0.172203, `linear`]]
          },
          yawPop: {
            keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.25, -0.037077, -0.037076, `linear`], [1, 0, -0.172203, -0.172203, `linear`]]
          },
          pitchMinPop: 8,
          pitchMaxPop: 0,
          yawMaxPop: 0,
          crosshairAlphaByPitch: {
            keys: [[0, 1, 0.0054213763, 0, `linear`], [3, 0, -0.52790296, -0.5278984, `cubic`]]
          }
        }
      }
    }
  },
  tourdeforce: {
    slot: `ability`,
    fireMode: `semi`,
    autoRefireDelayS: null,
    magazine: 5,
    reserve: 0,
    reload: null,
    equip: {
      normalS: 2.3,
      fastS: 0.6,
      instantS: 0.5
    },
    movementRatio: 0.76,
    damage: [{
      startM: 0,
      endM: null,
      head: 255,
      body: 150,
      legs: 127.5
    }],
    wallPenetration: {
      stoppingDistanceMultiplier: 1.5,
      powerMultiplier: 1.2
    },
    tracers: {
      firstPerson: `Tracer_1P`,
      thirdPerson: `Tracer_3P`
    },
    camera: null,
    firing: {
      fireRate: 0.9,
      error: {
        firing: {
          keys: [[0, 5, 0, 0, `linear`], [0.35, 5.25, 0, 0, `linear`]]
        },
        stateMultipliers: [1, 1, 1, 0.9, 1, 1],
        powers: [0.75, 0.52, 0.52, 0.75, 0.52, 0.52],
        movement: {
          walking: {
            keys: [[0, 0, 0, 0, `constant`], [0.15, 10, 0, 0, `constant`], [0.62, 15, 3.628879, 0, `constant`]]
          },
          running: {
            keys: [[0.62, 15, 3.628879, 0, `constant`]]
          },
          jumping: {
            keys: [[0, 15, 0, 0, `linear`]]
          },
          crouching: {
            keys: [[0, 0, 0, 0, `constant`], [0.15, 3.75, 0, 0, `constant`], [0.3, 7.5, 0, 0, `constant`]]
          }
        },
        landing: {
          keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
        },
        movementDecay: {
          rate: {
            keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
          },
          additional: 4
        }
      },
      recoil: {
        pitch: {
          curve: {
            keys: [[0, 0, 0, 0, `linear`]]
          },
          stateMultipliers: [1, 1.5, 1, 1, 1.5, 1]
        },
        yaw: {
          curve: {
            keys: [[0, 0, 0, 0, `linear`]]
          },
          stateMultipliers: [1, 1.5, 1, 1, 1.5, 1],
          switch: {
            baseChance: 0,
            stateMultipliers: [1, 1, 1, 1, 1, 1],
            timeS: 0.225,
            protectedShots: 0
          }
        },
        stability: {
          increaseRate: 12,
          additionalDecayRate: 0.5,
          decayRate: {
            keys: [[0, 2, 0, 0, `linear`]]
          }
        }
      },
      recovery: {
        time: {
          keys: [[0, 0, 0, 0, `linear`]]
        },
        maxS: 0,
        tapEfficiency: 0
      },
      punch: {
        punch: 0,
        height: 0,
        rotationDeg: 0,
        adsPunch: 0
      },
      visualization: {
        pitchPop: {
          keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 1.25, -2.0417926, -2.0417929, `cubic`], [1, 0, 0, -1.2262087, `cubic`]]
        },
        yawPop: {
          keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.75, -1.4683836, -1.4683836, `cubic`], [1, 0, 0.173801, 0.173802, `linear`]]
        },
        pitchMinPop: 3,
        pitchMaxPop: 0,
        yawMaxPop: 0,
        crosshairAlphaByPitch: {
          keys: [[0, 1, 0.0054213763, 0, `linear`], [3, 0, -0.52790296, -0.5278984, `cubic`]]
        }
      }
    },
    ads: {
      multiplierType: `Sniper`,
      levels: [{
        zoom: 2.5,
        fov1P: 5
      }, {
        zoom: 5,
        fov1P: 5
      }],
      zoomIn: {
        keys: [[-0.0002507493, 0.00049364567, 28.929018, 15.492213, `cubic`], [0.1, 1.0000001, 0, 9.471314, `cubic`]]
      },
      zoomOut: null,
      fovZoomIn: {
        keys: [[0.85, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
      },
      fovSuccessiveZoomIn: {
        keys: [[0, 0, 0, 0, `linear`], [1, 1, 0, 0, `linear`]]
      },
      zoomInS: 0.2,
      successiveS: 0,
      zoomOutS: 0,
      cooldownS: 0.225,
      cosmeticTrigger: 0.85,
      cycle: {
        onTriggerInput: true,
        triggerActions: [`WentDown`, `IsDown`],
        holdCyclingDelayS: 0.01
      },
      afterFiring: `BreakZoom`,
      fireRateMultiplier: null,
      flaggedZoomSettings: {
        disabled: false,
        durationMultiplier: 0.5
      },
      movementRatio: 0.72,
      canFireWhileZooming: null,
      autoRefireDelayS: null,
      crouchingOrInZoomModifier: {
        error: null,
        pitch: null,
        yaw: null
      },
      firing: {
        fireRate: 0.9,
        error: {
          firing: {
            keys: [[0, 0, 0, 0, `linear`], [0.25, 1, 0, 0, `linear`]]
          },
          stateMultipliers: [1, 1, 1, 1, 1, 1],
          powers: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
          movement: {
            walking: {
              keys: [[0, 0, 0, 0, `constant`], [0.15, 10, 0, 0, `constant`], [0.62, 15, 3.628879, 0, `constant`]]
            },
            running: {
              keys: [[0.62, 15, 3.628879, 0, `constant`]]
            },
            jumping: {
              keys: [[0, 20, 0, 0, `linear`]]
            },
            crouching: {
              keys: [[0, 0, 0, 0, `constant`], [0.15, 3.75, 0, 0, `constant`], [0.3, 7.5, 0, 0, `constant`]]
            }
          },
          landing: {
            keys: [[0, 0.7, -3, 0, `constant`], [0.225, 0, 0, 0, `cubic`]]
          },
          movementDecay: {
            rate: {
              keys: [[1.25, 100, -206.33188, -206.34274, `cubic`], [2.5, 3, 0, 0, `cubic`]]
            },
            additional: 4
          }
        },
        recoil: {
          pitch: {
            curve: {
              keys: [[0, 0, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1.5, 1, 1, 1.5, 1]
          },
          yaw: {
            curve: {
              keys: [[0, 0, 0, 0, `linear`]]
            },
            stateMultipliers: [1, 1.5, 1, 1, 1.5, 1],
            switch: {
              baseChance: 0,
              stateMultipliers: [1, 1, 1, 1, 1, 1],
              timeS: 0.225,
              protectedShots: 0
            }
          },
          stability: {
            increaseRate: 12,
            additionalDecayRate: 0.5,
            decayRate: {
              keys: [[0, 2, 0, 0, `linear`]]
            }
          }
        },
        recovery: {
          time: {
            keys: [[0, 0, 0, 0, `linear`]]
          },
          maxS: 0,
          tapEfficiency: 0
        },
        punch: {
          punch: 0,
          height: 0,
          rotationDeg: 0,
          adsPunch: 0
        },
        visualization: {
          pitchPop: {
            keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 1.25, -2.0417926, -2.0417929, `cubic`], [1, 0, 0, -1.2262087, `cubic`]]
          },
          yawPop: {
            keys: [[0, 0, 7.689672, 0, `linear`], [0.025, 0.75, -1.4683836, -1.4683836, `cubic`], [1, 0, 0.173801, 0.173802, `linear`]]
          },
          pitchMinPop: 3,
          pitchMaxPop: 0,
          yawMaxPop: 0,
          crosshairAlphaByPitch: {
            keys: [[0, 1, 0.0054213763, 0, `linear`], [3, 0, -0.52790296, -0.5278984, `cubic`]]
          }
        }
      }
    }
  }
};
var Ur = [`retake`, `postPlant`];
var Wr = [`vandal`, `phantom`];
var Gr = [`easy`, `normal`, `hard`, `expert`, `extreme`];
var Kr = [1, 2, 3, 4, 5];
var qr = [`sheriff`];
var Jr = `operator`;
var Yr = [Jr];
var Xr = [`headhunter`, `tourdeforce`];
var Zr = [...qr, ...Yr];
var Qr = [...Wr, ...qr];
function $r(e) {
  return typeof e == `string` && qr.includes(e);
}
function ei(e) {
  return typeof e == `string` && Yr.includes(e);
}
function ti(e) {
  return typeof e == `string` && Xr.includes(e);
}
function ni(e) {
  return $r(e) || ei(e) || ti(e);
}
function ri(e) {
  return typeof e == `string` && Wr.includes(e);
}
function ii(e) {
  return ri(e) || $r(e);
}
function ai(e) {
  if ($r(e)) {
    return `secondary`;
  } else {
    return `primary`;
  }
}
function oi(e, t = `vandal`) {
  if (ri(e)) {
    return e;
  } else {
    return t;
  }
}
var si = [];
var ci = null;
var li = [`ui.png`, `thumb.webp`, `click.mp3`, `hit_1.mp3`, `hit_2.mp3`, `hit_3.mp3`, `hit_4.mp3`, `hit_5.mp3`];
var ui = [`hit_1.mp3`, `hit_2.mp3`, `hit_3.mp3`, `hit_4.mp3`, `hit_5.mp3`];
var di = `kuronami`;
function fi(e, t) {
  let n = t === `ui.png` ? `image` : t === `thumb.webp` ? `thumbnail` : t === `click.mp3` ? `fire` : `kill${t.charAt(4)}`;
  return _i(e)?.assets?.[n]?.url ?? ``;
}
function pi(e, t) {
  return fi(e, ui[Math.min(ui.length, Math.max(1, Math.trunc(t))) - 1]);
}
var mi = si;
var hi = si.map(e => e.id);
var gi = new Map(si.map(e => [e.id, e]));
function _i(e) {
  return (ci ?? gi).get(e) ?? null;
}
function vi(e) {
  si.splice(0, si.length, ...e);
  hi.splice(0, hi.length, ...e.map(e => e.id));
  gi.clear();
  for (let t of e) {
    gi.set(t.id, t);
  }
}
function yi() {
  ci = new Map(gi);
}
function bi() {
  ci = null;
}
function xi(e) {
  return gi.get(e) ?? null;
}
var Si = e => e.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``).toLowerCase();
function Ci(e) {
  let t = Si(e.trim());
  if (t.length === 0) {
    return si;
  } else {
    return si.filter(e => Si(e.displayName).includes(t) || Si(e.id).includes(t));
  }
}
var wi = {
  vandal: {
    uuid: `9c82e19d-4575-0200-1a81-3eacf00cf872`,
    displayName: `Vandal`,
    fireRate: 9.75,
    runSpeedMultiplier: 0.8,
    firstBulletAccuracyDeg: 0.25,
    fireMode: `auto`,
    magazineSize: 25,
    reloadTimeSeconds: 2.5,
    equipTimeSeconds: 1,
    wallPenetration: `medium`,
    silenced: false,
    damageRanges: [{
      startM: 0,
      endM: 50,
      head: 160,
      body: 40,
      legs: 34
    }]
  },
  phantom: {
    uuid: `ee8e8d15-496b-07ac-e5f6-8fae5d4c7b1a`,
    displayName: `Phantom`,
    fireRate: 11,
    runSpeedMultiplier: 0.8,
    firstBulletAccuracyDeg: 0.2,
    fireMode: `auto`,
    magazineSize: 30,
    reloadTimeSeconds: 2.5,
    equipTimeSeconds: 1,
    wallPenetration: `medium`,
    silenced: true,
    damageRanges: [{
      startM: 0,
      endM: 20,
      head: 156,
      body: 39,
      legs: 33.15
    }, {
      startM: 20,
      endM: 50,
      head: 140,
      body: 35,
      legs: 29.75
    }]
  },
  ghost: {
    uuid: `1baa85b4-4c70-1284-64bb-6481dfc3bb4e`,
    displayName: `Ghost`,
    fireRate: 6.75,
    runSpeedMultiplier: 0.85,
    firstBulletAccuracyDeg: 0.3,
    fireMode: `semi`,
    magazineSize: 13,
    reloadTimeSeconds: 1.5,
    equipTimeSeconds: 0.75,
    wallPenetration: `medium`,
    silenced: true,
    damageRanges: [{
      startM: 0,
      endM: 30,
      head: 105,
      body: 30,
      legs: 25.5
    }, {
      startM: 30,
      endM: 50,
      head: 87.5,
      body: 25,
      legs: 21.25
    }]
  }
};
function Ti(e) {
  let t = wi[e];
  return Object.freeze({
    classId: e,
    fireRate: t.fireRate,
    fireIntervalMs: 1000 / t.fireRate,
    runSpeed: te * t.runSpeedMultiplier,
    firstShotDeg: t.firstBulletAccuracyDeg,
    fireMode: t.fireMode,
    magazineSize: t.magazineSize,
    reloadMs: t.reloadTimeSeconds * 1000,
    equipMs: t.equipTimeSeconds * 1000,
    silenced: t.silenced,
    damageRanges: t.damageRanges,
    tuning: re[e]
  });
}
var Ei = Object.freeze({
  vandal: Ti(`vandal`),
  phantom: Ti(`phantom`),
  ghost: Ti(`ghost`)
});
function Di(e) {
  let t = Object.hasOwn(Ei, e) ? Ei[e] : undefined;
  if (!t) {
    throw Error(`skirmishWeapons: bilinmeyen silah sinifi '${String(e)}'`);
  }
  return t;
}
function Oi(e, t, n) {
  let r = e.damageRanges;
  let i = r[r.length - 1];
  for (let e = 0; e < r.length; e += 1) {
    if (n < r[e].endM) {
      i = r[e];
      break;
    }
  }
  if (t === `head`) {
    return i.head;
  } else if (t === `body`) {
    return i.body;
  } else {
    return i.legs;
  }
}
var ki = e => e <= 0 ? 0 : e >= 1 ? 1 : e;
function Ai(e, t) {
  return fe(t, e.runSpeed, ji) === `accurate`;
}
var ji = {
  walk: false,
  crouch: false
};
function Mi(e, t, n) {
  let r = e.tuning;
  let i = Math.floor(t) - r.bloomStartIndex;
  if (i <= 0 || n >= r.recoveryMs) {
    return 0;
  }
  let a = Math.min(r.bloomMaxDeg, i * r.bloomPerShotDeg);
  if (n <= e.fireIntervalMs) {
    return a;
  } else {
    return a * (r.recoveryMs - n) / (r.recoveryMs - e.fireIntervalMs);
  }
}
function Ni(e, t) {
  switch (t) {
    case `accurate`:
      return 0;
    case `walking`:
      return e.tuning.walkMoveDeg;
    case `crouching`:
      return e.tuning.crouchMoveDeg;
    case `running`:
      return e.tuning.moveMaxDeg;
  }
}
function Pi(e, t) {
  let n = 1 + (e.tuning.crouchMult - 1) * ki(t.crouch);
  return (e.firstShotDeg + Mi(e, t.burstIndex, t.msSinceShot)) * n + Ni(e, t.movementState) * (t.moveError ?? 1);
}
function Fi(e, t, n, r) {
  let i = e * Math.sqrt(ki(t));
  let a = Math.PI * 2 * n;
  r.dYawDeg = i * Math.cos(a);
  r.dPitchDeg = i * Math.sin(a);
}
function Ii(e) {
  return {
    classId: e,
    cooldownMs: 0,
    burstIndex: 0,
    msSinceShot: Di(e).tuning.recoveryMs,
    semiArmed: true
  };
}
function Li(e) {
  if (e.msSinceShot >= Di(e.classId).tuning.recoveryMs) {
    return 0;
  } else {
    return e.burstIndex;
  }
}
function Ri(e, t, n, r) {
  let i = r > 0 ? r : 0;
  let a = t.tuning.recoveryMs;
  let o = e.msSinceShot >= a ? 0 : e.burstIndex;
  let s = e.cooldownMs <= 0;
  e.cooldownMs -= i;
  e.msSinceShot += i;
  if (!n) {
    e.semiArmed = true;
  }
  if (n && e.cooldownMs <= 0 && (t.fireMode === `auto` || e.semiArmed)) {
    let n = s ? 0 : Math.max(e.cooldownMs, -t.fireIntervalMs);
    e.cooldownMs = t.fireIntervalMs + n;
    e.burstIndex = o + 1;
    e.msSinceShot = 0;
    e.semiArmed = false;
    return true;
  }
  if (e.cooldownMs < 0) {
    e.cooldownMs = 0;
  }
  if (e.msSinceShot >= a) {
    e.burstIndex = 0;
  }
  return false;
}
Object.freeze({
  rgx: `vandal`,
  champion2021: `vandal`,
  primordium: `vandal`,
  chaos: `vandal`,
  kuronami: `vandal`,
  gaias: `vandal`,
  aemondir: `vandal`,
  aeris: `vandal`,
  ayakashi: `ghost`,
  blackthorn: `vandal`,
  champion2024: `phantom`,
  champions2023: `vandal`,
  chronovoid: `vandal`,
  cryostasis: `vandal`,
  cyrax: `vandal`,
  default: `vandal`,
  divergence: `vandal`,
  dolmirs_revenge: `vandal`,
  elder: `vandal`,
  evori_dreamwings: `vandal`,
  forsakenll: `vandal`,
  glitc: `vandal`,
  holo_meridian: `vandal`,
  imperium: `vandal`,
  ion: `vandal`,
  mystbloom: `vandal`,
  neo_frontier: `vandal`,
  oni: `vandal`,
  origin: `vandal`,
  primevandalllll: `vandal`,
  radiantentertainment: `phantom`,
  reaver: `vandal`,
  recon: `phantom`,
  rogue: `vandal`,
  ruination: `ghost`,
  solarstride: `vandal`,
  valianthero: `vandal`,
  something: null
});
function zi(e) {
  let t = _i(e)?.weapon;
  if (t === `vandal` || t === `phantom` || t === `ghost`) {
    return t;
  } else {
    return null;
  }
}
function Bi(e, t = false) {
  return hi.filter(n => zi(n) === e && (t || _i(n)?.rendering !== `3d`));
}
var Q = (e, t, n) => typeof e == `number` && Number.isFinite(e) && e >= t && e <= n;
function Vi(e) {
  if (!Array.isArray(e) || e.length === 0) {
    return false;
  } else {
    return e.every((t, n) => {
      if (!t || typeof t != `object`) {
        return false;
      }
      let r = n === e.length - 1;
      let i = n === 0 ? t.startM === 0 : t.startM === e[n - 1].endM;
      let a = r ? t.endM === null : Q(t.endM, (t.startM ?? 0) + 0.001, 1000);
      return i && a && Q(t.head, 1, 1000) && Q(t.body, 1, 1000) && Q(t.legs, 1, 1000);
    });
  }
}
var $ = (e, t, n) => e === null || Q(e, t, n);
var Hi = e => e === null || Wn(e, 1, -10, 10);
function Ui(e) {
  let t = e;
  if (!t || typeof t != `object` || t.multiplierType !== null && typeof t.multiplierType != `string` || !Array.isArray(t.levels) || t.levels.length === 0 || !t.levels.every(e => !!e && Q(e.zoom, 1, 20) && $(e.fov1P, 1, 120)) || !Wn(t.zoomIn, 2, -0.01, 1.01) || t.zoomOut !== null && !Wn(t.zoomOut, 2, -0.01, 1.01) || !Wn(t.fovZoomIn, 1, 0, 1) || !Wn(t.fovSuccessiveZoomIn, 1, 0, 1) || !Q(t.zoomInS, 0.01, 2) || !$(t.successiveS, 0, 2) || !$(t.zoomOutS, 0, 2) || !$(t.cooldownS, 0, 2) || !$(t.cosmeticTrigger, 0, 1)) {
    return false;
  }
  let n = t.cycle;
  if (!n || n.onTriggerInput !== null && typeof n.onTriggerInput != `boolean` || !Array.isArray(n.triggerActions) || !n.triggerActions.every(e => typeof e == `string`) || !$(n.holdCyclingDelayS, 0, 2) || t.afterFiring !== null && typeof t.afterFiring != `string` || !$(t.fireRateMultiplier, 0.1, 2)) {
    return false;
  }
  let r = t.flaggedZoomSettings;
  if (!r || typeof r.disabled != `boolean` || !$(r.durationMultiplier, 0, 2) || !Q(t.movementRatio, 0.1, 1.5) || t.canFireWhileZooming !== null && typeof t.canFireWhileZooming != `boolean` || !$(t.autoRefireDelayS, 0.01, 10)) {
    return false;
  }
  let i = t.crouchingOrInZoomModifier;
  if (!i || !Hi(i.error) || !Hi(i.pitch) || !Hi(i.yaw)) {
    return false;
  } else {
    return Gn(t.firing) && t.firing.ads === undefined;
  }
}
function Wi(e) {
  let t = e;
  if (!t || typeof t != `object` || t.slot !== `primary` && t.slot !== `secondary` && t.slot !== `ability` || t.fireMode !== `auto` && t.fireMode !== `semi` || t.autoRefireDelayS !== null && !Q(t.autoRefireDelayS, 0.01, 10) || !Number.isInteger(t.magazine) || !Q(t.magazine, 1, 500) || !Number.isInteger(t.reserve) || !Q(t.reserve, 0, 5000)) {
    return false;
  }
  let n = t.reload;
  if (n === null ? t.slot !== `ability` : !n || !Q(n.loadS, 0.01, 20) || !Q(n.animationS, n.loadS, 20)) {
    return false;
  }
  let r = t.equip;
  if (!r || !Q(r.normalS, 0.01, 10) || !Q(r.fastS, 0.01, 10) || !Q(r.instantS, 0.01, 10) || !Q(t.movementRatio, 0.1, 2) || !Vi(t.damage)) {
    return false;
  }
  let i = t.wallPenetration;
  if (!i || !Q(i.stoppingDistanceMultiplier, 0, 100) || !Q(i.powerMultiplier, 0, 100)) {
    return false;
  }
  let a = t.tracers;
  if (!a || a.firstPerson !== null && typeof a.firstPerson != `string` || a.thirdPerson !== null && typeof a.thirdPerson != `string`) {
    return false;
  }
  let o = t.camera;
  if (o != null && (typeof o != `object` || !Q(o.pitchFollow, 0, 2) || !Q(o.yawFollow, 0, 2)) || t.ads !== undefined && !Ui(t.ads)) {
    return false;
  } else {
    return Gn(t.firing) && t.firing.ads === undefined;
  }
}
var Gi = [1, 2];
function Ki(e) {
  let t = e;
  if (!t || typeof t != `object` || !Gi.includes(t.schema) || !Array.isArray(t.stances) || t.stances.length !== Hn.length || !t.stances.every((e, t) => e === Hn[t])) {
    return null;
  }
  let n = t.guns;
  if (!n || typeof n != `object`) {
    return null;
  }
  let r = {};
  for (let e of Zr) {
    let t = n[e];
    if (Wi(t)) {
      r[e] = t;
    }
  }
  return r;
}
var qi = 0.4;
function Ji(e) {
  let t = e.visualization.pitchPop.keys;
  if (t.length > 1 && t[1][0] > 0 && t[1][0] < 1) {
    return t[1][0];
  } else {
    return undefined;
  }
}
function Yi(e, t, n) {
  let r = Zn(t);
  let i = Ji(t);
  return {
    ...r,
    ...(e.camera ? {
      cameraPitchShare: e.camera.pitchFollow,
      cameraYawShare: e.camera.yawFollow
    } : {}),
    ...(i === undefined ? {} : {
      popPeakU: i
    }),
    ads: n
  };
}
function Xi(e, t) {
  let n = e => Math.max(1, e.keys[e.keys.length - 1][0] * 1000);
  let r = e => Float64Array.from([e, e, e, e, e, e]);
  let i = e.zoomOut === null ? Math.max(0, (e.zoomOutS ?? 0) * 1000) : n(e.zoomOut);
  return {
    zoom: e.levels[0].zoom,
    levels: e.levels.map(e => e.zoom),
    zoomIn: w(e.zoomIn),
    zoomOut: w(e.zoomOut ?? {
      keys: [[0, 1, 0, 0, `constant`]]
    }),
    fovZoomIn: w(e.fovZoomIn),
    zoomInMs: n(e.zoomIn),
    zoomOutMs: i,
    cooldownMs: (e.cooldownS ?? 0) * 1000,
    fireRateMultiplier: e.fireRateMultiplier ?? 1,
    movementRatio: e.movementRatio,
    errorMult: r(1),
    errorAdd: r(0),
    pitchMult: r(1),
    yawMult: r(1),
    popPitch: 1,
    popYaw: 1,
    punchCm: t,
    successiveMs: Math.max(0, (e.successiveS ?? 0) * 1000),
    fovSuccessiveZoomIn: w(e.fovSuccessiveZoomIn),
    breakZoomOnFire: e.afterFiring === `BreakZoom`
  };
}
function Zi(e) {
  if (e.slot !== `secondary`) {
    return Yi(e, e.firing, e.ads ? Xi(e.ads, e.firing.punch.adsPunch) : null);
  }
  let t = Zn(e.firing);
  let n = qi;
  let r = Ji(e.firing);
  return {
    ...t,
    pitchMinPop: t.pitchMinPop * n,
    pitchMaxPop: t.pitchMaxPop * n,
    yawMaxPop: t.yawMaxPop * n,
    ...(e.camera ? {
      cameraPitchShare: e.camera.pitchFollow,
      cameraYawShare: e.camera.yawFollow
    } : {}),
    ...(r === undefined ? {} : {
      popPeakU: r
    }),
    popDurationMs: 1000 / e.firing.fireRate
  };
}
var Qi = new Set([`headhunter`]);
function $i(e, t, n) {
  let r = Yi(t, n, t.ads ? Xi(t.ads, n.punch.adsPunch) : null);
  if (!Qi.has(e)) {
    return r;
  }
  let i = qi;
  return {
    ...r,
    pitchMinPop: r.pitchMinPop * i,
    pitchMaxPop: r.pitchMaxPop * i,
    yawMaxPop: r.yawMaxPop * i,
    popDurationMs: 1000 / t.firing.fireRate
  };
}
function ea(e, t) {
  if (t.ads) {
    if (t.slot === `ability`) {
      return $i(e, t, t.ads.firing);
    } else {
      return Yi(t, t.ads.firing, null);
    }
  } else {
    return null;
  }
}
function ta(e) {
  return Object.freeze({
    moveMaxDeg: 0,
    walkMoveDeg: 0,
    crouchMoveDeg: 0,
    bloomPerShotDeg: 0,
    bloomStartIndex: 0,
    bloomMaxDeg: 0,
    recoveryMs: e.firing.recovery.maxS * 1000,
    crouchMult: 1,
    fireMode: e.fireMode
  });
}
function na(e, t) {
  let n = 1000 / t.firing.fireRate;
  let r = Object.freeze(t.damage.map(e => Object.freeze({
    startM: e.startM,
    endM: e.endM ?? Infinity,
    head: e.head,
    body: e.body,
    legs: e.legs
  })));
  let i = Object.freeze({
    classId: e,
    fireRate: t.firing.fireRate,
    fireIntervalMs: n,
    runSpeed: te * t.movementRatio,
    firstShotDeg: t.firing.error.firing.keys[0][1],
    fireMode: t.fireMode,
    magazineSize: t.magazine,
    reloadMs: (t.reload?.animationS ?? 0) * 1000,
    equipMs: t.equip.normalS * 1000,
    silenced: false,
    damageRanges: r,
    tuning: ta(t)
  });
  return Object.freeze({
    id: e,
    json: t,
    params: t.slot === `ability` ? $i(e, t, t.firing) : Zi(t),
    profile: i,
    magazine: t.magazine,
    reloadMs: (t.reload?.animationS ?? 0) * 1000,
    reloadLoadMs: (t.reload?.loadS ?? 0) * 1000,
    equipMs: t.equip.normalS * 1000,
    fireIntervalMs: n,
    heldFireIntervalMs: t.fireMode === `semi` && t.autoRefireDelayS !== null ? t.autoRefireDelayS * 1000 : null,
    zoomedParams: ea(e, t)
  });
}
var ra = Ki(Vr);
var ia = Object.freeze(ra ? Object.fromEntries(Zr.flatMap(e => ra[e] ? [[e, na(e, ra[e])]] : [])) : {});
var aa = Hr;
var oa = Object.freeze(Object.fromEntries(Xr.flatMap(e => Wi(aa[e]) ? [[e, na(e, aa[e])]] : [])));
Object.freeze(Object.fromEntries(qr.flatMap(e => ia[e] ? [[e, ia[e]]] : [])));
if (typeof Vr.gameVersion == `string`) {
  Vr.gameVersion;
}
function sa(e) {
  return ia[e] ?? oa[e] ?? null;
}
function ca(e) {
  return sa(e);
}
function la(e) {
  return !ni(e) || sa(e) !== null;
}
function ua(e) {
  let t = sa(e);
  if (!t) {
    throw Error(`playerGuns: '${e}' verisi yok (clutchPlayerGuns.generated.json gecersiz)`);
  }
  return t;
}
function da(e) {
  if (ni(e)) {
    return ua(e).profile;
  } else {
    return Di(e);
  }
}
function fa(e, t) {
  if (ni(t)) {
    return ua(t).params;
  } else {
    return e.params[t];
  }
}
function pa(e, t, n) {
  if (n === undefined || n.phase !== `zoomed` || !ni(t)) {
    return fa(e, t);
  }
  let r = ua(t);
  return r.zoomedParams ?? r.params;
}
function ma(e) {
  if (ni(e)) {
    return {
      classId: e,
      cooldownMs: 0,
      burstIndex: 0,
      msSinceShot: ua(e).profile.tuning.recoveryMs,
      semiArmed: true
    };
  } else {
    return Ii(e);
  }
}
var ha = Object.freeze({
  Tracer_1P: `tracer1P`,
  Tracer_3P: `tracer3P`,
  TracerSilent_1P: `tracerSilent1P`
});
function ga(e, t) {
  if (!ni(t)) {
    return e[t]?.firstPerson ?? null;
  }
  let n = sa(t)?.json.tracers.firstPerson ?? null;
  if (n === null) {
    return null;
  } else {
    return ha[n] ?? null;
  }
}
function _a(e, t = 0, n = 0, r = false) {
  let i = rr();
  i.playerView = r;
  return {
    classId: e,
    rt: ma(e),
    ammo: ba(e),
    reloadMs: 0,
    equipMs: 0,
    recoil: Dr(),
    recoilRng: ue(t, `clutch-recoil`, n),
    firing: i,
    spreadRng: ue(t, `clutch-spread`, n)
  };
}
var va = 1000;
function ya(e, t, n) {
  return _a(e, t, va + n, true);
}
function ba(e) {
  return da(e).magazineSize;
}
function xa(e) {
  let t = {
    x: e.spawn.x,
    y: e.spawn.y,
    z: e.spawn.z,
    facingX: 0,
    facingZ: -1,
    crouch: 0,
    lean: 0,
    gunRaise: 1,
    dying: 0,
    kind: `standard`,
    gait: 0,
    gaitPhase: 0,
    strideX: 0,
    strideZ: 0,
    hidden: false
  };
  let n = [];
  for (let e = 0; e < 7; e += 1) {
    n.push({
      x: 0,
      y: 0,
      z: 0
    });
  }
  let r = e.profile ?? ae;
  let i = e.agent ? Nn(e.agent.runtime, e.agent.variant, oi(e.weapon), e.spawn.yawDeg, e.seed ?? 0, e.id) : null;
  let a = {
    id: e.id,
    side: e.side,
    isPlayer: e.isPlayer,
    move: b(e.spawn, r),
    hp: y.hp,
    shield: y.shield,
    alive: true,
    diedAtMs: -1,
    weapon: _a(e.weapon, e.seed ?? 0, e.id, e.isPlayer),
    loadout: pe(),
    action: `none`,
    gunRaise: 1,
    dying: 0,
    runSpeed: da(e.weapon).runSpeed,
    movementState: `accurate`,
    moveError: 0,
    pose: t,
    parts: se(),
    samples: n,
    profile: r,
    agent: i,
    hitShapes: i ? i.hit : null,
    shotSeq: 0,
    lastHit: {
      seq: 0,
      zone: `body`,
      fromX: 0,
      fromZ: 0,
      shape: -1,
      damage: 0
    },
    agentDrive: i ? wa(oi(e.weapon)) : null,
    agentDeath: i ? {
      x: 0,
      feetY: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      grounded: true,
      fromX: 0,
      fromZ: 0,
      shape: -1,
      damage: 0,
      fall: false
    } : null
  };
  ka(a);
  return a;
}
function Sa(e, t) {
  let n = e.agentDeath;
  if (n === null) {
    return;
  }
  let r = e.move;
  n.x = r.x;
  n.feetY = r.feetY;
  n.z = r.z;
  n.vx = r.vx;
  n.vy = r.vy;
  n.vz = r.vz;
  n.grounded = r.grounded;
  n.fromX = e.lastHit.fromX;
  n.fromZ = e.lastHit.fromZ;
  n.shape = e.lastHit.shape;
  n.damage = e.lastHit.damage;
  n.fall = t;
}
function Ca(e, t, n, r) {
  let i = e.agent;
  if (i !== null) {
    if (e.alive) {
      if (n) {
        Bn(i, r);
      }
      return;
    }
    if (!i.corpse.active && e.agentDeath !== null) {
      Rn(i, e.agentDeath);
    }
    zn(i, t, r);
  }
}
function wa(e) {
  return {
    x: 0,
    feetY: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    yawDeg: 0,
    pitchDeg: 0,
    crouch: 0,
    grounded: true,
    jumped: false,
    shotSeq: 0,
    hit: {
      seq: 0,
      zone: `body`,
      fromX: 0,
      fromZ: 0
    },
    reloadMs: 0,
    reloadTotalMs: 0,
    equipMs: 0,
    equipTotalMs: 0,
    weapon: e,
    action: `none`
  };
}
function Ta(e, t, n, r = false) {
  let i = e.agent;
  let a = e.agentDrive;
  if (i === null || a === null) {
    ka(e);
    return;
  }
  Aa(e);
  let o = e.move;
  a.x = o.x;
  a.feetY = o.feetY;
  a.z = o.z;
  a.vx = o.vx;
  a.vy = o.vy;
  a.vz = o.vz;
  a.yawDeg = o.yawDeg;
  a.pitchDeg = o.pitchDeg;
  a.crouch = o.crouch;
  a.grounded = o.grounded;
  a.jumped = t;
  a.shotSeq = e.shotSeq;
  a.hit.seq = e.lastHit.seq;
  a.hit.zone = e.lastHit.zone;
  a.hit.fromX = e.lastHit.fromX;
  a.hit.fromZ = e.lastHit.fromZ;
  let s = da(e.weapon.classId);
  a.reloadMs = e.weapon.reloadMs;
  a.reloadTotalMs = s.reloadMs;
  a.equipMs = e.weapon.equipMs;
  a.equipTotalMs = s.equipMs;
  if (r && !e.isPlayer && e.loadout.slot === `melee` && e.action === `none`) {
    i.graph.knifeCarry = 1;
  } else {
    i.graph.knifeCarry &&= Math.max(0, i.graph.knifeCarry - n / 140);
  }
  a.weapon = oi(e.weapon.classId);
  a.action = e.action;
  Ln(i, a, e.alive, n, e.samples);
}
function Ea(e, t) {
  t.x = e.move.x;
  t.y = x(e.move);
  t.z = e.move.z;
  return t;
}
function Da(e) {
  return Math.sqrt(e.move.vx * e.move.vx + e.move.vz * e.move.vz);
}
var Oa = 5;
function ka(e) {
  Aa(e);
  let t = e.agent;
  if (t !== null) {
    if (e.alive) {
      Pn(t, e.move.x, e.move.feetY, e.move.z, e.samples);
    } else {
      t.hit.active = false;
    }
  }
}
function Aa(e) {
  let t = e.move;
  let n = e.pose;
  let r = t.yawDeg * Math.PI / 180;
  let i = Math.sin(r);
  let a = Math.cos(r);
  n.x = t.x;
  n.y = t.feetY;
  n.z = t.z;
  n.facingX = i;
  n.facingZ = -a;
  n.crouch = e.action === `none` ? t.crouch : 1;
  let o = (t.vx * a + t.vz * i) / Oa;
  n.lean = o > 1 ? 1 : o < -1 ? -1 : o;
  n.gunRaise = e.gunRaise;
  n.dying = e.alive ? 0 : e.dying > 0 ? e.dying : 0.001;
  let s = Da(e);
  let c = ja(e.runSpeed);
  let l = s / ne.fullGaitMps;
  n.gait = l > 1 ? 1 : l > 0 ? l : 0;
  let u = t.gaitM / (c * 2);
  n.gaitPhase = u - Math.floor(u);
  if (s > 0.000001) {
    n.strideX = t.vx / s * c;
    n.strideZ = t.vz / s * c;
  } else {
    n.strideX = 0;
    n.strideZ = 0;
  }
  ce(n, e.parts);
  oe(n, e.samples);
}
function ja(e) {
  let t = ne;
  let n = t.strideBaseM + t.stridePerMps * e;
  if (n < t.strideMaxM) {
    return n;
  } else {
    return t.strideMaxM;
  }
}
function Ma(e, t) {
  let n = t.radiusM * 2;
  let r = 0;
  for (let i = 0; i < e.length; i += 1) {
    let a = e[i];
    if (a.alive) {
      for (let o = i + 1; o < e.length; o += 1) {
        let i = e[o];
        if (!i.alive) {
          continue;
        }
        let s = a.move;
        let c = i.move;
        let l = s.feetY + t.bodyHeight(s.crouch);
        let u = c.feetY + t.bodyHeight(c.crouch);
        if (s.feetY >= u || c.feetY >= l) {
          continue;
        }
        let d = c.x - s.x;
        let f = c.z - s.z;
        let p = Math.sqrt(d * d + f * f);
        if (p >= n) {
          continue;
        }
        r += 1;
        let m = p < 0.000001 ? 1 : d / p;
        let h = p < 0.000001 ? 0 : f / p;
        let g = n - p;
        let _ = g / 2;
        let v = t.canShift(s, -m * _, -h * _);
        let y = t.canShift(c, m * _, h * _);
        if (v && y) {
          Na(s, -m * _, -h * _);
          Na(c, m * _, h * _);
        } else if (v && t.canShift(s, -m * g, -h * g)) {
          Na(s, -m * g, -h * g);
        } else if (y && t.canShift(c, m * g, h * g)) {
          Na(c, m * g, h * g);
        }
        let b = s.vx * m + s.vz * h;
        if (b > 0) {
          s.vx -= b * m;
          s.vz -= b * h;
        }
        let x = c.vx * m + c.vz * h;
        if (x < 0) {
          c.vx -= x * m;
          c.vz -= x * h;
        }
      }
    }
  }
  return r;
}
function Na(e, t, n) {
  e.x += t;
  e.z += n;
}
export { ai as $, wi as A, Rn as At, Ci as B, je as Bt, Ni as C, Er as Ct, Ri as D, Nn as Dt, Pi as E, nr as Et, hi as F, Sn as Ft, Qr as G, pi as H, xi as I, Ut as It, ti as J, oi as K, _i as L, Gt as Lt, di as M, zn as Mt, li as N, wt as Nt, zi as O, Mn as Ot, ui as P, Dt as Pt, $r as Q, yi as R, jt as Rt, Ai as S, br as St, Bi as T, $n as Tt, bi as U, fi as V, k as Vt, Jr as W, ni as X, ii as Y, ei as Z, sa as _, mr as _t, _a as a, Br as at, Ii as b, Sr as bt, Ma as c, Pr as ct, ka as d, Fr as dt, Gr as et, fa as f, Or as ft, la as g, _r as gt, pa as h, gr as ht, ya as i, Lr as it, mi as j, Ln as jt, Di as k, Pn as kt, Ta as l, zr as lt, da as m, rr as mt, Da as n, Ur as nt, ba as o, Dr as ot, ga as p, pr as pt, ri as q, xa as r, Wr as rt, Sa as s, jr as st, Ea as t, Kr as tt, Ca as u, Rr as ut, ca as v, xr as vt, Fi as w, lr as wt, Oi as x, yr as xt, Li as y, vr as yt, vi as z, vt as zt };