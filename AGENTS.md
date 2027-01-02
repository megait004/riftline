# AGENTS.md — RIFTLINE

Hướng dẫn cho coding agent làm việc trong repo này. Đọc hết trước khi sửa mã.

## Dự án

- FPS 3D chạy trong trình duyệt: three.js 0.180, WebGL2 (ANGLE D3D11), build thành một file HTML ~15 MB.
- Mô phỏng 128 Hz. Deathmatch P2P WebRTC 2–8 người, chủ phòng quyết định; có Đấu trường luyện.
- Đặc vụ Jett, Neon, Chamber; vũ khí Vandal, Operator, Sheriff, dao.
- Tài liệu và UI bằng tiếng Việt. Giữ nguyên văn phong, không thêm emoji.

## Lệnh

| Việc | Lệnh |
| --- | --- |
| Cài đặt | `bun install --frozen-lockfile` |
| Build bản chơi/deploy | `bun run build` → `Riftline.html`, `dist/index.html` |
| Build cho test | `bun build.mjs --test` → `test-results/simulation.html` |
| Toàn bộ test | `bun run test` |
| Test lẻ | `bun tests/api.mjs`, `tests/range.mjs`, `tests/coach.mjs`, `tests/smoke-flight.mjs`, `tests/chamber.mjs`… |
| Nhóm test | `bun run test:guns`, `test:operator`, `test:chamber`, `test:chamber:p2p`, `test:p2p` |
| Benchmark | `bun run bench:frames`, `bun run bench` |
| Báo cáo phiên ghi | `bun session-report.mjs file.json` |
| Nhập model | `node models.mjs <thư-mục-GLB>`, `node import-operator.mjs …`, `node import-sheriff.mjs …` |

Test tự động dùng Playwright + Chrome, luôn `headless: true`; không mở cửa sổ, không chiếm chuột/bàn phím. Đừng chạy test trong lúc người dùng đang chơi nếu không cần.

## Bản đồ source

| File | Trách nhiệm |
| --- | --- |
| `src/main.js` | Sảnh, phase, input, settings, vòng lặp, `devMode()` wiring |
| `src/combat.js` | Di chuyển, súng, recoil, warmup, camera, hit resolution |
| `src/deathmatch.js` | Trận online, host authority, snapshot, sự kiện |
| `src/range.js` | Đấu trường luyện, bia, thống kê bắn |
| `src/replication.js`, `src/peer.js`, `src/lobby.js`, `cloud/room.js` | WebRTC, Durable Object, ghép phòng |
| `src/api.js`, `src/recorder.js` | `window.riftline` v1, ghi phiên |
| `src/mouse.js` | Pointer lock, raw input, F3, relock |
| `src/powers.js`, `src/abilities.js`, `src/chamber.js` | Kỹ năng, smoke/wall/neo/bẫy |
| `src/skirmish.js`, `src/spray.js`, `src/cs-recoil.js`, `valor-spec.js` | Pattern giật, độ tản, profile súng |
| `src/perf.js` | Đo frame, GPU, heap, `resources`, `riftline.lastState` |
| `src/models.js`, `src/imported.js`, `src/weapons.js`, `src/arms.js` | Model, skin, tay súng |
| `src/engine-recoil.js`, `valor-engine/guns.json` | Độ giật/độ tản thật của game, sinh bằng `tools/engine-stats.mjs` từ `WeaponStats.txt` của ValEngine |
| `src/sound.js`, `src/voice.js` | Web Audio, thoại WebRTC |
| `src/shell.html`, `src/hud.css`, `src/ui.css` | Shell và giao diện |
| `tests/` | Playwright; `tests/fixture.js` cho build `--test` |
| `bench/` | Benchmark WASM/CPU độc lập |

## Bất biến

- Tick mô phỏng **128 Hz**, hành vi phải deterministic theo tick; không phụ thuộc FPS.
- API công khai `window.riftline` **v1**: `version, state, players, me, camera, hitboxes, visible, on, aim, input, record, voice`. Sự kiện: `tick, hit, kill, respawn, shot, flash, equip, ability`.
- Đổi shape API hoặc payload sự kiện phải cập nhật README, PERFORMANCE và test liên quan.
- `aim.lock` và `input.*` phải tự nhả khi pause, blur hoặc hết trận.
- Recoil của Vandal lấy từ dữ liệu thật của game (`valor-engine/guns.json`, sinh bằng `tools/engine-stats.mjs`), cộng dồn theo từng viên và đổi bên mượt sau 6 viên; Sheriff/Operator vẫn dùng đường cong đo từ clip (`spray.js`). Độ tản là phần duy nhất được ngẫu nhiên.
- Mỗi nguồn Web Audio phải `disconnect()`/release khi kết thúc; không để graph phình theo số phát bắn.
- Không bật WebGPU: driver Intel Iris Xe có bug indirect draw → `DXGI_ERROR_DEVICE_REMOVED`. Chỉ WebGL2.
- Giữ handler `webglcontextlost/restored` và cơ chế relock pointer.
- Không commit file dựng sẵn: `Riftline.html`, `_live.html`, `dist/`, `test-results/`, `node_modules/`.

## Hiệu năng và crash

- Mục tiêu: 60 fps trên Intel Iris Xe ở ~1344×643, quality 3 (thấp), shadows off.
- Trước khi tối ưu, đo bằng `copy(devMode())` trong trận. Đọc `frameMs`, `gpuMs`, `heap`, `resources`, `errors`, `worstFrames`.
- Sau crash, mở lại trang: `copy(JSON.stringify(devMode().previous))` (bản ghi 2 s cuối, `localStorage['riftline.lastState']`). `gl` `1285` = OUT_OF_MEMORY.
- Hot path không cấp phát object mỗi frame; ưu tiên instancing/batching, tái dùng vector, tránh tạo texture/program mới.
- Theo dõi `resources.textures/geometries/smokes`; smoke/zone phải được trả về pool.

## Kiểm thử trước khi commit

- Ít nhất: `bun tests/api.mjs`, `bun tests/range.mjs`, `bun tests/coach.mjs`.
- Đụng combat/súng: thêm `tests/skirmish.mjs`, `tests/gun-stats.mjs`, `tests/operator.mjs`, `tests/sheriff.mjs`.
- Đụng kỹ năng/smoke: `tests/powers.mjs`, `tests/smoke-flight.mjs`, `tests/chamber.mjs`.
- Đụng mạng: `tests/deathmatch.mjs`, `tests/online.mjs`, `tests/chamber-online.mjs`.
- Đụng giao diện/HUD: `tests/hud-review.mjs`, `tests/controls.mjs`.
- Test fail thì sửa, không bỏ qua; không tăng timeout để che lỗi.

## Git và tài khoản

- Repo bị force-push thường xuyên. Trước khi làm: `git fetch --depth 1 origin main && git reset --hard FETCH_HEAD`. Không merge, không pull.
- Commit author: `Nguyễn Nguyên Giáp <giapfc123@gmail.com>`. Chỉ push bằng tài khoản GitHub **megait004** hoặc **giapzech**; hook `.git/hooks/pre-push` chặn tài khoản khác.
- Commit message tiếng Anh, thể mệnh lệnh, mô tả hành vi thay đổi.
- Không commit bí mật, token, IP, SDP hay dữ liệu phiên.

## Tài liệu

- `README.md` — hướng dẫn người chơi, điều khiển, build.
- `PERFORMANCE.md` — đo FPS, crash GPU, cách đọc `devMode()`.
- `CHAMBER.md`, `ABILITIES.md`, `INPUT.md`, `WEBRTC.md` — chi tiết từng hệ thống.
- `SKIRMISH.md`, `SHERIFF.md`, `GAIA-7K.md`, `KARAMBIT.md`, `CLIPS.md` — phân tích số đo.
- `GAME-FEEL.md` — lưu trữ bản thử nghiệm cũ, không phải hướng dẫn hiện tại.
- Khi đổi hành vi, cập nhật đúng tài liệu và giữ link hoạt động. Không xóa CSV/WAV/ảnh phân tích.
