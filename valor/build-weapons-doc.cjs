const fs = require("fs");
const dir = "C:/Users/giaphue/Documents/ChatGPT/New project/valor";
const read = (f) => JSON.parse(fs.readFileSync(dir + "/derived/" + f, "utf8"));

const spec = read("gun-spec.json");         // Vr  (clutchWeaponFiring.generated)
const extra = read("gun-extra.json");       // Hr  (ability guns)
const light = read("valorant-weapons.json");// wi  (vandal/phantom/ghost + uuid)
const recoil = read("recoil.json");         // skirmishConstants export V (internal E)
const skins = read("viewmodel-skins.json"); // weaponViewmodels
const aliases = read("skin-aliases.json");  // clutchBody skin family -> class

const BASE_SPEED = 6.75;
const ms = (rate) => +(1000 / rate).toFixed(3);
const rpm = (rate) => +(rate * 60).toFixed(1);
const n = (v, d = 2) => (v === null || v === undefined ? "—" : typeof v === "number" ? String(+v.toFixed(d)) : String(v));

const lines = [];
const w = (s = "") => lines.push(s);

w("# SÚNG · ĐỘ GIẬT · VIEW — dịch ngược valofy.win");
w();
w("Dữ liệu lấy từ 630 chunk JS của `app.valofy.win` (kéo qua Reqable proxy `127.0.0.1:9000`,");
w("deobfuscate bằng webcrack), phần tuning nằm trong engine `clutchBody` / `skirmishConstants`.");
w("Bản JSON đầy đủ ở `derived/`, code đã đọc được ở `cracked/`.");
w();
w("| khái niệm | file nguồn | biến / hàm | dòng trong bản deobfuscated |");
w("| --- | --- | --- | --- |");
w("| Bảng súng đầy đủ (spec Valorant) | `clutchBody-3MNdlRaQ.js` | `Vr` | 4019 |");
w("| Súng ability (Chamber) | `clutchBody-3MNdlRaQ.js` | `Hr` | 4456 |");
w("| Bảng súng rút gọn + UUID + damage | `clutchBody-3MNdlRaQ.js` | `wi` | 5039 |");
w("| Pattern giật mỗi class | `skirmishConstants-BvEkFxBP.js` | internal `E` (export `V`) | — |");
w("| Áp giật / hồi giật / bloom | `clutchBody-3MNdlRaQ.js` | `Pr`,`Fr`,`Ir`,`Nr`,`Mi`,`Pi`,`Fi` | 3892–5201 |");
w("| Viewmodel skin + adsFraming | `weaponViewmodels-jSz2x8BN.js`, `runtime-tI6RAaWv.js` | `skins[]`, `guns.*.adsFraming` | — |");
w("| Rig viewmodel (pose, kick, punch) | `clutchWeaponViewmodel-CDb93EI5.js` | `sync()`, `u.position.set` | 14795, 15053 |");
w();

// ------------------------------------------------------------------ SÚNG
w("## 1. Súng");
w();
w("### 1.1 Bảng tổng hợp");
w();
w("`fireIntervalMs = 1000 / fireRate` · `runSpeed = 6.75 * movementRatio` (m/s) · fireRate là **phát/giây**.");
w();
w("| class | tên | slot | mode | fireRate (p/s) | interval (ms) | RPM | mag | reserve | reload load/an (s) | equip normal/fast (s) | movementRatio | run (m/s) | wallPen | camera pitch/yaw |");
w("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
const fullRows = [];
for (const table of [spec.guns, extra.guns ?? extra]) {
  for (const [id, g] of Object.entries(table)) fullRows.push([id, g]);
}
for (const [id, g] of fullRows) {
  const f = g.firing;
  w(`| \`${id}\` | ${g.displayName ?? id} | ${g.slot} | ${g.fireMode} | ${n(f.fireRate)} | ${ms(f.fireRate)} | ${rpm(f.fireRate)} | ${g.magazine} | ${n(g.reserve, 0)} | ${n(g.reload?.loadS)}/${n(g.reload?.animationS)} | ${n(g.equip?.normalS)}/${n(g.equip?.fastS)} | ${n(g.movementRatio)} | ${n(BASE_SPEED * g.movementRatio)} | ${n(g.wallPenetration?.powerMultiplier)}× (stop ${n(g.wallPenetration?.stoppingDistanceMultiplier)}×) | ${n(g.camera?.pitchFollow)}/${n(g.camera?.yawFollow)} |`);
}
for (const [id, g] of Object.entries(light)) {
  w(`| \`${id}\` | ${g.displayName} | — | ${g.fireMode} | ${n(g.fireRate)} | ${ms(g.fireRate)} | ${rpm(g.fireRate)} | ${g.magazineSize} | — | ${n(g.reloadTimeSeconds)}/— | ${n(g.equipTimeSeconds)}/— | ${n(g.runSpeedMultiplier)} | ${n(BASE_SPEED * g.runSpeedMultiplier)} | ${g.wallPenetration} | — |`);
}
w();
w("Shot đầu tiên lệch bao nhiêu độ (`firstShotDeg`, lấy từ `firing.error.firing.keys[0][1]`):");
w();
w("| class | firstShotDeg | silenced |");
w("| --- | --- | --- |");
for (const [id, g] of fullRows) w(`| \`${id}\` | ${n(g.firing.error.firing.keys[0][1])} | ${g.silenced ? "có" : "không"} |`);
for (const [id, g] of Object.entries(light)) w(`| \`${id}\` | ${n(g.firstBulletAccuracyDeg)} | ${g.silenced ? "có" : "không"} |`);
w();
w("### 1.2 Sát thương theo khoảng cách (head / body / legs)");
w();
w("| class | khoảng (m) | head | body | legs |");
w("| --- | --- | --- | --- | --- |");
for (const [id, g] of [...fullRows.map(([i, g]) => [i, g]), ...Object.entries(light)]) {
  const ranges = g.damage ?? g.damageRanges ?? [];
  for (const r of ranges) {
    const to = r.endM === null || r.endM === undefined ? "∞" : r.endM;
    w(`| \`${id}\` | ${r.startM}–${to} | ${n(r.head)} | ${n(r.body)} | ${n(r.legs)} |`);
  }
}
w();
w("### 1.3 Mô hình spread / error (dùng chung cho mọi súng)");
w();
w("`firing.error` là RichCurve của UE (mỗi key là `[time, value, arriveTangent, leaveTangent, interp]`):");
w();
w("- `error.firing.keys` — độ lệch (deg) theo thời gian giữ cò; key `[0]` = phát đầu.");
w("- `stateMultipliers` theo 6 stance (`walking, running, jumping, crouching, onAscender, flying`).");
w("- `powers` — số mũ phân bố lỗi: `r = error * u^power` (u đều), 0.5 = đĩa đều, 0.75 = dồn về tâm.");
w("- `error.movement.*` — cộng thêm lệch khi đi/chạy/nhảy/ngồi.");
w("- `error.movementDecay.rate` + `additional` — tốc độ tản lỗi khi đứng yên.");
w();
w("Công thức lấy mẫu lỗi (deobfuscated `clutchBody`, dòng 5167–5201):");
w();
w("```js");
w("// độ lệch do bloom khi bắn liên tiếp");
w("function Mi(gun, burstIndex, msSinceShot) {");
w("  const t = gun.tuning;");
w("  const i = Math.floor(burstIndex) - t.bloomStartIndex;");
w("  if (i <= 0 || msSinceShot >= t.recoveryMs) return 0;");
w("  const a = Math.min(t.bloomMaxDeg, i * t.bloomPerShotDeg);");
w("  return msSinceShot <= gun.fireIntervalMs");
w("    ? a");
w("    : a * (t.recoveryMs - msSinceShot) / (t.recoveryMs - gun.fireIntervalMs);");
w("}");
w("// độ lệch khi di chuyển");
w("function Ni(gun, state) {");
w("  return { accurate: 0, walking: gun.tuning.walkMoveDeg,");
w("           crouching: gun.tuning.crouchMoveDeg, running: gun.tuning.moveMaxDeg }[state];");
w("}");
w("// tổng lỗi 1 phát");
w("function Pi(gun, rt) {");
w("  const crouch = 1 + (gun.tuning.crouchMult - 1) * clamp01(rt.crouch);");
w("  return (gun.firstShotDeg + Mi(gun, rt.burstIndex, rt.msSinceShot)) * crouch");
w("       + Ni(gun, rt.movementState) * (rt.moveError ?? 1);");
w("}");
w("// rải lỗi ra hướng ngẫu nhiên trong mặt phẳng ngắm");
w("function Fi(errorDeg, u, angle01, out) {");
w("  const r = errorDeg * Math.sqrt(clamp01(u));");
w("  const a = Math.PI * 2 * angle01;");
w("  out.dYawDeg = r * Math.cos(a);");
w("  out.dPitchDeg = r * Math.sin(a);");
w("}");
w("```");
w();

// ------------------------------------------------------------------ ĐỘ GIẬT
w("## 2. Độ giật");
w();
w("Server chỉ chấm điểm; **toàn bộ giật được mô phỏng ở client** bằng bảng pattern theo class súng.");
w();
w("### 2.1 Pattern giật từng phát");
w();
w("| class | patternPitchDeg (deg/phát, theo thứ tự đạn) | tailPitchDeg | pitchCeilingDeg | tailYawDeg | yawBoundDeg | yawCenterPull | recoveryDelay | recoveryTauMs |");
w("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
for (const [id, r] of Object.entries(recoil)) {
  w(`| \`${id}\` | [${r.patternPitchDeg.join(", ")}] | ${n(r.tailPitchDeg)} | ${n(r.pitchCeilingDeg)} | ${n(r.tailYawDeg)} | ${n(r.yawBoundDeg)} | ${n(r.yawCenterPull)} | ${r.recoveryDelay.intervals}×interval + ${r.recoveryDelay.ms}ms | ${r.recoveryTauMs} |`);
}
w();
const waves = Object.entries(recoil).filter(([, r]) => r.yawWave);
if (waves.length) {
  w("Súng có dao động ngang (`yawWave`) — giật ngang hình sin sau khi hết pattern:");
  w();
  w("| class | startIndex | rampShots | levelDeg | holdShots | swingShots |");
  w("| --- | --- | --- | --- | --- | --- |");
  for (const [id, r] of waves) {
    const y = r.yawWave;
    w(`| \`${id}\` | ${y.startIndex} | ${y.rampShots} | ${n(y.levelDeg)} | ${y.holdShots} | ${y.swingShots} |`);
  }
  w();
}
w("Hằng số recoil (import từ `skirmishConstants`):");
w();
w("| hằng | giá trị | ý nghĩa |");
w("| --- | --- | --- |");
w("| `S` (internal `D`) | 0.05 | epsilon hồi giật (deg) — dưới ngưỡng này coi như hết giật |");
w("| `ee` (internal `T`) | 1.8 | hệ số nhân giật khi **đang chạy** (trừ `ghost`) |");
w("| `recoveryTauMs` | 80–100 | hằng số thời gian hồi giật theo cấp số nhân |");
w("| `tapEfficiency` | 0–2 | (sheriff 2) hiệu quả bắn tap — dùng cho điểm |");
w();
w("### 2.2 Thuật toán (deobfuscated `clutchBody`, dòng 3892–3975)");
w();
w("```js");
w("// 1) mỗi phát bắn: cộng pattern hoặc tail, cộng yaw wave, chặn trần");
w("function Pr(rt, gun, burstIndex, rngState, movementState = `accurate`, runScale = 1) {");
w("  const o = recoilOf(gun.classId);");
w("  const s = movementState === `running` && gun.classId !== `ghost`");
w("    ? 1 + (1.8 - 1) * runScale : 1;                  // đang chạy -> giật mạnh hơn");
w("  const ceiling = Math.max(rt.pitchDeg, o.pitchCeilingDeg * s);");
w("  const shot = burstIndex > 0 ? Math.floor(burstIndex) : 0;");
w("  let state = rngState;");
w("  if (shot < o.patternPitchDeg.length) {");
w("    rt.pitchDeg += o.patternPitchDeg[shot] * s;      // pattern cố định");
w("  } else {");
w("    rt.pitchDeg += o.tailPitchDeg * s;                // phần đuôi");
w("    state = rngStep(rngState);");
w("    if (!o.yawWave) {");
w("      const d = (state.value * 2 - 1) * o.tailYawDeg - o.yawCenterPull * rt.yawDeg;");
w("      rt.yawDeg = clamp(rt.yawDeg + d, -o.yawBoundDeg, o.yawBoundDeg);");
w("    }");
w("  }");
w("  if (o.yawWave) rt.yawDeg += wave(o.yawWave, shot) - wave(o.yawWave, shot - 1);");
w("  if (rt.pitchDeg > ceiling) rt.pitchDeg = ceiling;   // trần giật");
w("  rt.msSinceShot = 0;");
w("  return state;");
w("}");
w();
w("// 2) hồi giật: sau recoveryDelay mới bắt đầu, giảm theo exp(-dt / tau)");
w("function Fr(rt, gun, dtMs) {");
w("  rt.msSinceShot += dtMs;");
w("  if (rt.pitchDeg === 0 && rt.yawDeg === 0) return;");
w("  const delay = recoveryDelayMs(gun);                 // intervals * fireIntervalMs + ms");
w("  const over = rt.msSinceShot - Math.max(prevMs, delay);");
w("  if (over <= 0) return;");
w("  const k = Math.exp(-over / recoilOf(gun.classId).recoveryTauMs);");
w("  rt.pitchDeg = soften(rt.pitchDeg, k);");
w("  rt.yawDeg = soften(rt.yawDeg, k);");
w("}");
w();
w("// 3) soften: giữ lại epsilon 0.05 deg để không bao giờ kẹt ở 0 quá sớm");
w("function soften(v, k) {");
w("  if (v === 0) return 0;");
w("  const r = (Math.abs(v) + 0.05) * k - 0.05;");
w("  return r > 0 ? Math.sign(v) * r : 0;");
w("}");
w("```");
w();
w("Ghi chú từ chính bundle (`clutchBody` có cả block `interpretation` tiếng Thổ):");
w("giật dọc/ngang ghi vào **kamera** (RecoilRecoveryComponent `ShootingStartPitch`/`RemainingRecoveryAmount`),");
w("phần người chơi tự kéo bù thì **không được hoàn lại** (`RecoilCompensation`).");
w();

// ------------------------------------------------------------------ VIEW
w("## 3. View (viewmodel)");
w();
w("### 3.1 adsFraming — khung ngắm khi ADS");
w();
w("Mỗi rig súng khai báo một `adsFraming` để đặt viewmodel vào đúng tâm ngắm:");
w();
w("```js");
w("adsFraming: { x, y, z, pitchDeg, fovDeg, sightDistanceM }");
w("```");
w();
w("| súng | x | y | z | pitchDeg | fovDeg | sightDistanceM |");
w("| --- | --- | --- | --- | --- | --- | --- |");
const framing = [
  ["headhunter (Chamber)", { x: 0, y: 0.033, z: 0, pitchDeg: 0, fovDeg: 43, sightDistanceM: 0.3182 }],
  ["tourdeforce (Chamber ult)", { x: 1e-4, y: -0.0012, z: 0, pitchDeg: 0, fovDeg: 5, sightDistanceM: 0.3207 }],
];
for (const [id, f] of framing) w(`| ${id} | ${f.x} | ${f.y} | ${f.z} | ${f.pitchDeg} | ${f.fovDeg} | ${f.sightDistanceM} |`);
w();
w("Súng thường (vandal/phantom/sheriff/operator) lấy `adsFraming` từ spec của rig được load kèm GLB;");
w("code đọc `e.spec.adsFraming` ở `clutchWeaponViewmodel` (dòng 14795) và `C.abilityRig.spec.adsFraming.fovDeg` (15053).");
w();
w("### 3.2 Cách viewmodel được đặt mỗi frame");
w();
w("```js");
w("// clutchWeaponViewmodel: sync() -> kick + punch + adsFraming");
w("const fr = spec.adsFraming;                       // {x,y,z,pitchDeg,fovDeg}");
w("const kick = reducedMotion ? 0 : (state.kick ?? 0);");
w("const w = 1 - tu * adsAmount;                     // giảm sway khi ADS");
w("u.position.set(");
w("  (reducedMotion ? 0 : bob.x * state.x * w) + fr.x * ads,   // ngang");
w("  (reducedMotion ? 0 : state.y * w)         + fr.y * ads,   // dọc");
w("  kick * (state.punchM ?? 0)                + fr.z * ads    // lùi theo trục z");
w(");");
w("u.rotation.set(");
w("  (kick * (state.punchRotationDeg ?? 0) + fr.pitchDeg * ads) * Math.PI / 180,");
w("  0,");
w("  reducedMotion ? 0 : bob.rollDeg");
w(");");
w("// FOV khi ADS: nội suy từ FOV gốc sang fr.fovDeg theo lượng ADS");
w("const zoomFov = ads > 0 ? (fr.fovDeg !== undefined");
w("  ? baseFov + (fr.fovDeg - baseFov) * ads");
w("  : lerpBaseToAds(baseFov, ads)) : null;");
w("```");
w();
w("### 3.3 Kho viewmodel (skin 3D)");
w();
const byWeapon = skins.reduce((a, s) => ((a[s.weapon] = (a[s.weapon] || 0) + 1), a), {});
w(`Tổng **${skins.length} rig**: ` + Object.entries(byWeapon).map(([k, v]) => `${k} ${v}`).join(" · ") + ".");
w();
w("File serve dạng `valorant-viewmodels/<id>/<sha256 đầu 12>/viewmodel.glb`, mỗi entry có:");
w();
w("| trường | ví dụ |");
w("| --- | --- |");
const s0 = skins[0];
w(`| id | \`${s0.id}\` |`);
w(`| weapon | \`${s0.weapon}\` |`);
w(`| displayName | ${s0.displayName} |`);
w(`| sha256 | \`${s0.sha256.slice(0, 16)}…\` |`);
w(`| bytes | ${s0.bytes} |`);
w(`| triangles | ${s0.triangles} |`);
w(`| drawCalls | ${s0.drawCalls} |`);
w(`| leftHandErrorM | ${s0.leftHandErrorM} |`);
w(`| file | \`${s0.file}\` |`);
w();
w("10 rig nhẹ nhất / nặng nhất (bytes) — để biết skin nào nên test perf:");
w();
const sorted = [...skins].sort((a, b) => a.bytes - b.bytes);
w("| id | weapon | triangles | bytes | drawCalls | file |");
w("| --- | --- | --- | --- | --- | --- |");
for (const s of [...sorted.slice(0, 5), ...sorted.slice(-5)]) w(`| \`${s.id}\` | ${s.weapon} | ${s.triangles} | ${s.bytes} | ${s.drawCalls} | \`${s.file}\` |`);
w();
w("### 3.4 Bảng alias skin-family → weapon class");
w();
w("```json");
w(JSON.stringify(aliases, null, 1));
w("```");
w();

// ------------------------------------------------------------------ tái lập
w("## 4. Tái lập");
w();
w("```bash");
w("# 1. danh sách chunk JS từ capture Reqable (cột url của requests.csv, lọc app.valofy.win/assets/*.js)");
w("bun -e \"const fs=require('fs');const rows=fs.readFileSync('valor/requests.csv','utf8').split('\\n');");
w("  const u=new Set(rows.map(l=>l.split(',')[3]).filter(x=>x.startsWith('https://app.valofy.win/assets/')&&x.endsWith('.js')));");
w("  fs.writeFileSync('valor/js-urls.txt',[...u].join('\\n'))\"");
w("# 2. kéo chunk qua proxy");
w("cat valor/js-urls.txt | xargs -P 10 -I{} sh -c 'curl -sS --ssl-no-revoke -x http://127.0.0.1:9000 -o valor/js/all/$(basename {}) {}'");
w("# 3. deobfuscate");
w("./node_modules/.bin/webcrack valor/js/all/clutchBody-3MNdlRaQ.js -o valor/cracked/clutchBody -f");
w("# 4. bóc bảng dữ liệu ra JSON");
w("cd valor && bun getvar.cjs js/all/clutchBody-3MNdlRaQ.js Vr derived/gun-spec-table.js");
w("bun tojson.cjs derived/gun-spec-table.js derived/gun-spec.json");
w("```");
w();
w("## 5. Tóm tắt nhanh");
w();
const vandalRecoil = recoil.vandal;
w(`- Pattern giật **vandal**: ${vandalRecoil.patternPitchDeg.join(" → ")} deg cho 8 phát đầu, sau đó tail ${vandalRecoil.tailPitchDeg} deg/phát, trần ${vandalRecoil.pitchCeilingDeg} deg.`);
w(`- **phantom**: ${recoil.phantom.patternPitchDeg.join(" → ")} deg (8 phát), trần ${recoil.phantom.pitchCeilingDeg} deg.`);
w(`- **ghost**: ${recoil.ghost.patternPitchDeg.join(" → ")} deg, trần ${recoil.ghost.pitchCeilingDeg} deg.`);
const taus = Object.values(recoil).map((r) => r.recoveryTauMs);
w(`- Hồi giật theo exp với tau ${Math.min(...taus)}–${Math.max(...taus)} ms, cộng epsilon 0.05 deg nên giật luôn tắt dứt khoát.`);
w(`- Chạy thì giật ×1.8 (trừ ghost) — đúng kiểu Valorant "không bắn khi đang chạy".`);
w(`- Viewmodel ADS: đặt theo \`adsFraming\` (x, y, z, pitchDeg, fovDeg) + kick/punch; \`sightDistanceM ≈ 0.318–0.321\`.`);

fs.writeFileSync(dir + "/WEAPONS.md", lines.join("\n") + "\n");
console.log("WEAPONS.md", lines.length, "lines");
