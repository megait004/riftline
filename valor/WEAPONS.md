# SÚNG · ĐỘ GIẬT · VIEW — dịch ngược valofy.win

Dữ liệu lấy từ 630 chunk JS của `app.valofy.win` (kéo qua Reqable proxy `127.0.0.1:9000`,
deobfuscate bằng webcrack), phần tuning nằm trong engine `clutchBody` / `skirmishConstants`.
Bản JSON đầy đủ ở `derived/`, code đã đọc được ở `cracked/`.

| khái niệm | file nguồn | biến / hàm | dòng trong bản deobfuscated |
| --- | --- | --- | --- |
| Bảng súng đầy đủ (spec Valorant) | `clutchBody-3MNdlRaQ.js` | `Vr` | 4019 |
| Súng ability (Chamber) | `clutchBody-3MNdlRaQ.js` | `Hr` | 4456 |
| Bảng súng rút gọn + UUID + damage | `clutchBody-3MNdlRaQ.js` | `wi` | 5039 |
| Pattern giật mỗi class | `skirmishConstants-BvEkFxBP.js` | internal `E` (export `V`) | — |
| Áp giật / hồi giật / bloom | `clutchBody-3MNdlRaQ.js` | `Pr`,`Fr`,`Ir`,`Nr`,`Mi`,`Pi`,`Fi` | 3892–5201 |
| Viewmodel skin + adsFraming | `weaponViewmodels-jSz2x8BN.js`, `runtime-tI6RAaWv.js` | `skins[]`, `guns.*.adsFraming` | — |
| Rig viewmodel (pose, kick, punch) | `clutchWeaponViewmodel-CDb93EI5.js` | `sync()`, `u.position.set` | 14795, 15053 |

## 1. Súng

### 1.1 Bảng tổng hợp

`fireIntervalMs = 1000 / fireRate` · `runSpeed = 6.75 * movementRatio` (m/s) · fireRate là **phát/giây**.

| class | tên | slot | mode | fireRate (p/s) | interval (ms) | RPM | mag | reserve | reload load/an (s) | equip normal/fast (s) | movementRatio | run (m/s) | wallPen | camera pitch/yaw |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sheriff` | sheriff | secondary | semi | 4 | 250 | 240 | 6 | 24 | 1.25/2.25 | 1/0.6 | 0.8 | 5.4 | 1.2× (stop 1.5×) | 0.8/0.8 |
| `operator` | operator | primary | semi | 0.6 | 1666.667 | 36 | 5 | 10 | 2/3.7 | 1.5/0.9 | 0.76 | 5.13 | 1.2× (stop 1.5×) | —/— |
| `headhunter` | headhunter | ability | semi | 4 | 250 | 240 | 8 | 0 | —/— | 0.3/0.3 | 0.8 | 5.4 | 1.2× (stop 1.5×) | —/— |
| `tourdeforce` | tourdeforce | ability | semi | 0.9 | 1111.111 | 54 | 5 | 0 | —/— | 2.3/0.6 | 0.76 | 5.13 | 1.2× (stop 1.5×) | —/— |
| `vandal` | Vandal | — | auto | 9.75 | 102.564 | 585 | 25 | — | 2.5/— | 1/— | 0.8 | 5.4 | medium | — |
| `phantom` | Phantom | — | auto | 11 | 90.909 | 660 | 30 | — | 2.5/— | 1/— | 0.8 | 5.4 | medium | — |
| `ghost` | Ghost | — | semi | 6.75 | 148.148 | 405 | 13 | — | 1.5/— | 0.75/— | 0.85 | 5.74 | medium | — |

Shot đầu tiên lệch bao nhiêu độ (`firstShotDeg`, lấy từ `firing.error.firing.keys[0][1]`):

| class | firstShotDeg | silenced |
| --- | --- | --- |
| `sheriff` | 0.25 | không |
| `operator` | 5 | không |
| `headhunter` | 0.25 | không |
| `tourdeforce` | 5 | không |
| `vandal` | 0.25 | không |
| `phantom` | 0.2 | có |
| `ghost` | 0.3 | có |

### 1.2 Sát thương theo khoảng cách (head / body / legs)

| class | khoảng (m) | head | body | legs |
| --- | --- | --- | --- | --- |
| `sheriff` | 0–30 | 159.5 | 55 | 46.75 |
| `sheriff` | 30–∞ | 145 | 50 | 42.5 |
| `operator` | 0–∞ | 255 | 150 | 120 |
| `headhunter` | 0–∞ | 159.5 | 55 | 46.75 |
| `tourdeforce` | 0–∞ | 255 | 150 | 127.5 |
| `vandal` | 0–50 | 160 | 40 | 34 |
| `phantom` | 0–20 | 156 | 39 | 33.15 |
| `phantom` | 20–50 | 140 | 35 | 29.75 |
| `ghost` | 0–30 | 105 | 30 | 25.5 |
| `ghost` | 30–50 | 87.5 | 25 | 21.25 |

### 1.3 Mô hình spread / error (dùng chung cho mọi súng)

`firing.error` là RichCurve của UE (mỗi key là `[time, value, arriveTangent, leaveTangent, interp]`):

- `error.firing.keys` — độ lệch (deg) theo thời gian giữ cò; key `[0]` = phát đầu.
- `stateMultipliers` theo 6 stance (`walking, running, jumping, crouching, onAscender, flying`).
- `powers` — số mũ phân bố lỗi: `r = error * u^power` (u đều), 0.5 = đĩa đều, 0.75 = dồn về tâm.
- `error.movement.*` — cộng thêm lệch khi đi/chạy/nhảy/ngồi.
- `error.movementDecay.rate` + `additional` — tốc độ tản lỗi khi đứng yên.

Công thức lấy mẫu lỗi (deobfuscated `clutchBody`, dòng 5167–5201):

```js
// độ lệch do bloom khi bắn liên tiếp
function Mi(gun, burstIndex, msSinceShot) {
  const t = gun.tuning;
  const i = Math.floor(burstIndex) - t.bloomStartIndex;
  if (i <= 0 || msSinceShot >= t.recoveryMs) return 0;
  const a = Math.min(t.bloomMaxDeg, i * t.bloomPerShotDeg);
  return msSinceShot <= gun.fireIntervalMs
    ? a
    : a * (t.recoveryMs - msSinceShot) / (t.recoveryMs - gun.fireIntervalMs);
}
// độ lệch khi di chuyển
function Ni(gun, state) {
  return { accurate: 0, walking: gun.tuning.walkMoveDeg,
           crouching: gun.tuning.crouchMoveDeg, running: gun.tuning.moveMaxDeg }[state];
}
// tổng lỗi 1 phát
function Pi(gun, rt) {
  const crouch = 1 + (gun.tuning.crouchMult - 1) * clamp01(rt.crouch);
  return (gun.firstShotDeg + Mi(gun, rt.burstIndex, rt.msSinceShot)) * crouch
       + Ni(gun, rt.movementState) * (rt.moveError ?? 1);
}
// rải lỗi ra hướng ngẫu nhiên trong mặt phẳng ngắm
function Fi(errorDeg, u, angle01, out) {
  const r = errorDeg * Math.sqrt(clamp01(u));
  const a = Math.PI * 2 * angle01;
  out.dYawDeg = r * Math.cos(a);
  out.dPitchDeg = r * Math.sin(a);
}
```

## 2. Độ giật

Server chỉ chấm điểm; **toàn bộ giật được mô phỏng ở client** bằng bảng pattern theo class súng.

### 2.1 Pattern giật từng phát

| class | patternPitchDeg (deg/phát, theo thứ tự đạn) | tailPitchDeg | pitchCeilingDeg | tailYawDeg | yawBoundDeg | yawCenterPull | recoveryDelay | recoveryTauMs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `vandal` | [0.6, 0.22, 0.4, 0.65, 0.65, 0.78, 0.74, 0.45] | 0.02 | 4.6 | 0.55 | 2.2 | 0.25 | 1×interval + 0ms | 100 |
| `phantom` | [0.12, 0.18, 0.28, 0.38, 0.44, 0.44, 0.42, 0.38] | 0.1 | 3.2 | 0.45 | 1.8 | 0.25 | 1×interval + 0ms | 100 |
| `ghost` | [0.55] | 0.55 | 2.2 | 0.2 | 0.6 | 0.25 | 0×interval + 50ms | 80 |

Súng có dao động ngang (`yawWave`) — giật ngang hình sin sau khi hết pattern:

| class | startIndex | rampShots | levelDeg | holdShots | swingShots |
| --- | --- | --- | --- | --- | --- |
| `vandal` | 5 | 7 | 1.6 | 4 | 3 |

Hằng số recoil (import từ `skirmishConstants`):

| hằng | giá trị | ý nghĩa |
| --- | --- | --- |
| `S` (internal `D`) | 0.05 | epsilon hồi giật (deg) — dưới ngưỡng này coi như hết giật |
| `ee` (internal `T`) | 1.8 | hệ số nhân giật khi **đang chạy** (trừ `ghost`) |
| `recoveryTauMs` | 80–100 | hằng số thời gian hồi giật theo cấp số nhân |
| `tapEfficiency` | 0–2 | (sheriff 2) hiệu quả bắn tap — dùng cho điểm |

### 2.2 Thuật toán (deobfuscated `clutchBody`, dòng 3892–3975)

```js
// 1) mỗi phát bắn: cộng pattern hoặc tail, cộng yaw wave, chặn trần
function Pr(rt, gun, burstIndex, rngState, movementState = `accurate`, runScale = 1) {
  const o = recoilOf(gun.classId);
  const s = movementState === `running` && gun.classId !== `ghost`
    ? 1 + (1.8 - 1) * runScale : 1;                  // đang chạy -> giật mạnh hơn
  const ceiling = Math.max(rt.pitchDeg, o.pitchCeilingDeg * s);
  const shot = burstIndex > 0 ? Math.floor(burstIndex) : 0;
  let state = rngState;
  if (shot < o.patternPitchDeg.length) {
    rt.pitchDeg += o.patternPitchDeg[shot] * s;      // pattern cố định
  } else {
    rt.pitchDeg += o.tailPitchDeg * s;                // phần đuôi
    state = rngStep(rngState);
    if (!o.yawWave) {
      const d = (state.value * 2 - 1) * o.tailYawDeg - o.yawCenterPull * rt.yawDeg;
      rt.yawDeg = clamp(rt.yawDeg + d, -o.yawBoundDeg, o.yawBoundDeg);
    }
  }
  if (o.yawWave) rt.yawDeg += wave(o.yawWave, shot) - wave(o.yawWave, shot - 1);
  if (rt.pitchDeg > ceiling) rt.pitchDeg = ceiling;   // trần giật
  rt.msSinceShot = 0;
  return state;
}

// 2) hồi giật: sau recoveryDelay mới bắt đầu, giảm theo exp(-dt / tau)
function Fr(rt, gun, dtMs) {
  rt.msSinceShot += dtMs;
  if (rt.pitchDeg === 0 && rt.yawDeg === 0) return;
  const delay = recoveryDelayMs(gun);                 // intervals * fireIntervalMs + ms
  const over = rt.msSinceShot - Math.max(prevMs, delay);
  if (over <= 0) return;
  const k = Math.exp(-over / recoilOf(gun.classId).recoveryTauMs);
  rt.pitchDeg = soften(rt.pitchDeg, k);
  rt.yawDeg = soften(rt.yawDeg, k);
}

// 3) soften: giữ lại epsilon 0.05 deg để không bao giờ kẹt ở 0 quá sớm
function soften(v, k) {
  if (v === 0) return 0;
  const r = (Math.abs(v) + 0.05) * k - 0.05;
  return r > 0 ? Math.sign(v) * r : 0;
}
```

Ghi chú từ chính bundle (`clutchBody` có cả block `interpretation` tiếng Thổ):
giật dọc/ngang ghi vào **kamera** (RecoilRecoveryComponent `ShootingStartPitch`/`RemainingRecoveryAmount`),
phần người chơi tự kéo bù thì **không được hoàn lại** (`RecoilCompensation`).

## 3. View (viewmodel)

### 3.1 adsFraming — khung ngắm khi ADS

Mỗi rig súng khai báo một `adsFraming` để đặt viewmodel vào đúng tâm ngắm:

```js
adsFraming: { x, y, z, pitchDeg, fovDeg, sightDistanceM }
```

| súng | x | y | z | pitchDeg | fovDeg | sightDistanceM |
| --- | --- | --- | --- | --- | --- | --- |
| headhunter (Chamber) | 0 | 0.033 | 0 | 0 | 43 | 0.3182 |
| tourdeforce (Chamber ult) | 0.0001 | -0.0012 | 0 | 0 | 5 | 0.3207 |

Súng thường (vandal/phantom/sheriff/operator) lấy `adsFraming` từ spec của rig được load kèm GLB;
code đọc `e.spec.adsFraming` ở `clutchWeaponViewmodel` (dòng 14795) và `C.abilityRig.spec.adsFraming.fovDeg` (15053).

### 3.2 Cách viewmodel được đặt mỗi frame

```js
// clutchWeaponViewmodel: sync() -> kick + punch + adsFraming
const fr = spec.adsFraming;                       // {x,y,z,pitchDeg,fovDeg}
const kick = reducedMotion ? 0 : (state.kick ?? 0);
const w = 1 - tu * adsAmount;                     // giảm sway khi ADS
u.position.set(
  (reducedMotion ? 0 : bob.x * state.x * w) + fr.x * ads,   // ngang
  (reducedMotion ? 0 : state.y * w)         + fr.y * ads,   // dọc
  kick * (state.punchM ?? 0)                + fr.z * ads    // lùi theo trục z
);
u.rotation.set(
  (kick * (state.punchRotationDeg ?? 0) + fr.pitchDeg * ads) * Math.PI / 180,
  0,
  reducedMotion ? 0 : bob.rollDeg
);
// FOV khi ADS: nội suy từ FOV gốc sang fr.fovDeg theo lượng ADS
const zoomFov = ads > 0 ? (fr.fovDeg !== undefined
  ? baseFov + (fr.fovDeg - baseFov) * ads
  : lerpBaseToAds(baseFov, ads)) : null;
```

### 3.3 Kho viewmodel (skin 3D)

Tổng **277 rig**: vandal 151 · phantom 85 · operator 16 · sheriff 25.

File serve dạng `valorant-viewmodels/<id>/<sha256 đầu 12>/viewmodel.glb`, mỗi entry có:

| trường | ví dụ |
| --- | --- |
| id | `prime-vandal-3d` |
| weapon | `vandal` |
| displayName | Prime Vandal |
| sha256 | `51a2e45cc9ac52fd…` |
| bytes | 4193736 |
| triangles | 26338 |
| drawCalls | 7 |
| leftHandErrorM | 0.0000033841284859372278 |
| file | `prime-vandal-3d/51a2e45cc9ac/viewmodel.glb` |

10 rig nhẹ nhất / nặng nhất (bytes) — để biết skin nào nên test perf:

| id | weapon | triangles | bytes | drawCalls | file |
| --- | --- | --- | --- | --- | --- |
| `spectrum-phantom-3d` | phantom | 23240 | 3550460 | 9 | `spectrum-phantom-3d/b3a30dfa45ec/viewmodel.glb` |
| `spectrum-phantom-purple-pink-3d` | phantom | 23240 | 3567472 | 9 | `spectrum-phantom-purple-pink-3d/3a6aafe0faf4/viewmodel.glb` |
| `spectrum-phantom-red-3d` | phantom | 23240 | 3655852 | 9 | `spectrum-phantom-red-3d/7cf9544f1280/viewmodel.glb` |
| `spectrum-phantom-black-3d` | phantom | 23240 | 3681472 | 9 | `spectrum-phantom-black-3d/4f6cb2ce578a/viewmodel.glb` |
| `singularity-sheriff-3d` | sheriff | 19831 | 3692056 | 5 | `singularity-sheriff-3d/8555739e1ac0/viewmodel.glb` |
| `arcane-vandal-3d` | vandal | 33040 | 6145256 | 12 | `arcane-vandal-3d/5e6d4e9a4c4f/viewmodel.glb` |
| `ion-operator-orange-3d` | operator | 32580 | 6338232 | 12 | `ion-operator-orange-3d/144a60a6f6d3/viewmodel.glb` |
| `ion-operator-green-3d` | operator | 32580 | 6357896 | 12 | `ion-operator-green-3d/e372b9229bf2/viewmodel.glb` |
| `ion-operator-pink-3d` | operator | 32580 | 6504212 | 12 | `ion-operator-pink-3d/7445ddf3d61e/viewmodel.glb` |
| `ion-operator-3d` | operator | 32580 | 6518680 | 12 | `ion-operator-3d/78811ddcdd79/viewmodel.glb` |

### 3.4 Bảng alias skin-family → weapon class

```json
{
 "rgx": "vandal",
 "champion2021": "vandal",
 "primordium": "vandal",
 "chaos": "vandal",
 "kuronami": "vandal",
 "gaias": "vandal",
 "aemondir": "vandal",
 "aeris": "vandal",
 "ayakashi": "ghost",
 "blackthorn": "vandal",
 "champion2024": "phantom",
 "champions2023": "vandal",
 "chronovoid": "vandal",
 "cryostasis": "vandal",
 "cyrax": "vandal",
 "default": "vandal",
 "divergence": "vandal",
 "dolmirs_revenge": "vandal",
 "elder": "vandal",
 "evori_dreamwings": "vandal",
 "forsakenll": "vandal",
 "glitc": "vandal",
 "holo_meridian": "vandal",
 "imperium": "vandal",
 "ion": "vandal",
 "mystbloom": "vandal",
 "neo_frontier": "vandal",
 "oni": "vandal",
 "origin": "vandal",
 "primevandalllll": "vandal",
 "radiantentertainment": "phantom",
 "reaver": "vandal",
 "recon": "phantom",
 "rogue": "vandal",
 "ruination": "ghost",
 "solarstride": "vandal",
 "valianthero": "vandal",
 "something": null
}
```

## 4. Tái lập

```bash
# 1. danh sách chunk JS từ capture Reqable (cột url của requests.csv, lọc app.valofy.win/assets/*.js)
bun -e "const fs=require('fs');const rows=fs.readFileSync('valor/requests.csv','utf8').split('\n');
  const u=new Set(rows.map(l=>l.split(',')[3]).filter(x=>x.startsWith('https://app.valofy.win/assets/')&&x.endsWith('.js')));
  fs.writeFileSync('valor/js-urls.txt',[...u].join('\n'))"
# 2. kéo chunk qua proxy
cat valor/js-urls.txt | xargs -P 10 -I{} sh -c 'curl -sS --ssl-no-revoke -x http://127.0.0.1:9000 -o valor/js/all/$(basename {}) {}'
# 3. deobfuscate
./node_modules/.bin/webcrack valor/js/all/clutchBody-3MNdlRaQ.js -o valor/cracked/clutchBody -f
# 4. bóc bảng dữ liệu ra JSON
cd valor && bun getvar.cjs js/all/clutchBody-3MNdlRaQ.js Vr derived/gun-spec-table.js
bun tojson.cjs derived/gun-spec-table.js derived/gun-spec.json
```

## 5. Tóm tắt nhanh

- Pattern giật **vandal**: 0.6 → 0.22 → 0.4 → 0.65 → 0.65 → 0.78 → 0.74 → 0.45 deg cho 8 phát đầu, sau đó tail 0.02 deg/phát, trần 4.6 deg.
- **phantom**: 0.12 → 0.18 → 0.28 → 0.38 → 0.44 → 0.44 → 0.42 → 0.38 deg (8 phát), trần 3.2 deg.
- **ghost**: 0.55 deg, trần 2.2 deg.
- Hồi giật theo exp với tau 80–100 ms, cộng epsilon 0.05 deg nên giật luôn tắt dứt khoát.
- Chạy thì giật ×1.8 (trừ ghost) — đúng kiểu Valorant "không bắn khi đang chạy".
- Viewmodel ADS: đặt theo `adsFraming` (x, y, z, pitchDeg, fovDeg) + kick/punch; `sightDistanceM ≈ 0.318–0.321`.
