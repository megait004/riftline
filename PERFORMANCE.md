# Đo FPS và tìm nguyên nhân khựng trong RIFTLINE

## Kết quả sau khi tối ưu khung cảnh và smoke

So sánh với bản `4258f9f` ở 1920 × 1080, mức đồ họa 1, có bóng, bốn đối thủ mô phỏng, cùng đường quay camera. Chrome dùng ANGLE D3D11 trên AMD Radeon Graphics (0x1638), màn hình 165 Hz. Đây là kết quả cục bộ. Chưa có phép đo trên Intel HD Graphics 4000.

| Chỉ số | Trước | Sau |
| --- | ---: | ---: |
| FPS khi chạy qua requestAnimationFrame | 165 | 165 |
| Thời gian CPU của render, phân vị 95 | 2,2 ms | 1,9 ms |
| Thời gian giữa hai khung, phân vị 95 | 7,1 ms | 7,1 ms |
| Thời gian mỗi khung của phép dựng ngoài màn hình, trung vị 3 lượt | 2,950 ms | 2,836 ms |
| Số khung dựng mỗi giây trong phép đo ngoài màn hình | 339 | 353 |
| Số tam giác gửi GPU trung bình mỗi khung trong phép đo trên | 208.484 | 141.765 |

Chạy `bun run bench` để đo vòng lặp trình duyệt và `bun run bench:frames` để đo khả năng dựng khung. [Bài đo thứ hai](tests/frame-budget.mjs) chạy ba lượt, mỗi lượt dựng 360 khung ở độ phân giải cố định, chờ GPU sau mỗi 30 khung. Trình duyệt thử nghiệm không đợi đồng bộ màn hình. Nó cập nhật mô phỏng theo tỷ lệ 128 tick trên 300 khung. Phép đo này không tính phiên WebRTC thực tế hay toàn bộ chi phí hiển thị lên màn hình. 300 FPS đòi hỏi trung bình 3,33 ms mỗi khung.

[Mã lọc bề mặt](src/visibility.js) dùng 16 vùng vị trí camera gần mặt đất. Mỗi vùng có một danh sách chỉ số tam giác dùng chung dữ liệu đỉnh, bỏ các tam giác quay lưng trong toàn bộ vùng. Vẽ bóng và camera trên cao dùng danh sách đầy đủ. Danh sách chỉ số cần thêm bộ nhớ. Các khối bị che hoàn toàn bởi một mặt tường hoặc nằm ngoài tầm nhìn cũng được bỏ qua. [Kiểm tra bằng đọc pixel](tests/visibility.mjs) so 64 góc nhìn với bộ lọc bật và tắt, nhận 0 byte màu khác nhau trong lần đo. Mức đồ họa, bóng, kích thước texture và cơ chế tự điều chỉnh độ phân giải được giữ nguyên.

## Lấy báo cáo trên máy đang chơi

1. Mở [game](https://riftline-duel-7f42.code0411.workers.dev/) trong Chrome hoặc Edge. Chơi khoảng 15 giây, thử quay nhanh, bắn, đổi vũ khí và di chuyển như lúc bạn thấy trễ.
2. Nhấn **P** ngay sau khi thấy khựng. Mở Console bằng **Ctrl + Shift + J**.
3. Chạy lệnh sau và dán kết quả vào cuộc trò chuyện.

```js
copy(devMode())
```

[Tiện ích copy của Chrome DevTools](https://developer.chrome.com/docs/devtools/console/utilities#copy) sao chép báo cáo vào clipboard. Có thể xem trước bằng `devMode()` hoặc xóa mẫu bằng `devMode('reset')`. Nếu trình duyệt không có tiện ích copy, chạy `JSON.stringify(devMode())` rồi sao chép chuỗi trả về.

[Trình đo](src/perf.js) giữ tối đa 2.048 khung trong 15 giây gần nhất trước khung cuối cùng. Tạm dừng giữ lại các mẫu. Vào trận mới, đổi độ phân giải, chế độ đồ họa hoặc tùy chọn chuột sẽ bắt đầu lại phép đo. Số liệu chỉ nằm trong bộ nhớ tab. Báo cáo không ghi IP, link mời, thông tin kết nối SDP hay quãng rê chuột cụ thể.

Khi tab bị kill không kịp mở Console, mở lại trang rồi chạy `copy(JSON.stringify(devMode().previous))` — `previous` là bản ghi 2 giây cuối trong `localStorage['riftline.lastState']`, hoặc đọc trực tiếp `copy(localStorage.getItem('riftline.lastState'))`. Bản ghi có `gpu`, `quality`, `heap`, `resources`, `errors`; `{"kind":"gl","message":"1285"}` là `OUT_OF_MEMORY`, `1282` là `INVALID_OPERATION`.

## Cách đọc kết quả

| Trường | Ý nghĩa |
| --- | --- |
| `frameMs` | Khoảng cách giữa hai lần trình duyệt gọi vẽ. Để đều 120 FPS, mỗi khung cần khoảng 8,33 ms. p95 là thời gian mà 95% số mẫu không vượt quá. |
| `worstFrames` | Năm khung chậm nhất. Xem cả `previousCpuMs` vì khoảng cách dài có thể do việc ở khung trước; mỗi mục có kèm `resources` lúc đó. |
| `mainThreadMs` | Tổng thời gian đo trong phần mô phỏng và hàm dựng hình. Phần việc khác của trình duyệt có thể nằm ngoài hai đoạn này. |
| `simulationMs`, `ticksPerSecond` | Chi phí cập nhật game và số bước mô phỏng mỗi giây. `discardedSimulationMs` ghi thời gian bị cắt khi một khoảng trễ vượt giới hạn 250 ms. |
| `hudMs`, `poseAndEffectsMs` | Cập nhật giao diện, tư thế tay súng và hiệu ứng. |
| `worldSubmitMs`, `weaponSubmitMs` | Thời gian CPU gửi lệnh cho cảnh và vũ khí, gồm cả thời gian chờ trình điều khiển nếu có. |
| `gpuMs` | Thời gian GPU cho hai lượt vẽ. [WebGL timer query](https://developer.mozilla.org/en-US/docs/Web/API/EXT_disjoint_timer_query) lấy mẫu khoảng 1/20 khung và [đọc kết quả khi sẵn sàng](https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/getQueryParameter). Giá trị null nghĩa là thiếu mẫu hợp lệ hoặc trình duyệt không hỗ trợ. |
| `device` | GPU thật (`WEBGL_debug_renderer_info`), quality, shadows, viewport, pixelRatio, render scale và cờ `softwareRenderingHint`. |
| `resources` | Vật thể GPU đang sống: `textures`, `geometries`, `programs`, `calls`, `triangles`, `zones`, `pooled`, `smokes`, `texturePeak`, `geometryPeak`. |
| `heap` | `usedMB`, `peakMB`, `limitMB` của JS heap. Heap phình qua từng trận là leak; heap thấp mà tab vẫn chết thì nghi VRAM/GPU. |
| `errors` | Lỗi/ghi chú gần nhất: `context-lost`, `context-restored`, `window error`, `unhandledrejection`, `gl` (mã `glGetError`). |
| `previous` | Bản ghi 2 giây cuối của phiên trước (cùng schema), đọc sau khi tab chết. |
| `mouse` | Nguồn input, độ trễ đến callback và từ sự kiện chuột đến sau khi gửi lệnh vẽ. Số đo dừng trước lúc khung xuất hiện trên màn hình. |
| `net` | Chỉ có trong 1v1. RTT, số gói vị trí nhận và gửi, hàng đợi và số lần bỏ qua gửi. Khoảng cách tick giữa vị trí mới nhất và vị trí đang nội suy có thể tăng khi mạng chập chờn. |
| `longTasks` | Các tác vụ dài được trình duyệt ghi nhận nếu có hỗ trợ. Tối đa 64 mẫu gần nhất. |
| `findings` | Các dấu hiệu cần kiểm tra thêm. Nên đối chiếu với thao tác gây khựng và số liệu của khung tương ứng. |

Khi GPU mất nhiều thời gian, vào **Cài đặt → Đồ họa → Thi đấu**. Chế độ này luôn tắt bản đồ bóng, giới hạn bề mặt 3D ở 66% độ phân giải theo mỗi chiều, tối đa 0,95 triệu pixel và cho phép hạ tiếp xuống 55% khi GPU vượt ngân sách 5,2 ms. Chế độ **Thấp** bỏ bản đồ bóng. **Cân bằng** giữ đổ bóng mềm và bỏ MSAA. **Cao** tăng độ phân giải dựng hình trong giới hạn 4,3 triệu pixel, phù hợp khi viền vật thể có răng cưa.

## V3 và độ trễ khi quay chuột

Trong báo cáo v2 ở 1920 × 919, game đạt 56,06 FPS và 127,94 tick/s. Thời gian trung vị từ dấu thời gian sự kiện đến hàm xử lý là 1,4 ms. Tính đến lúc gửi xong lệnh vẽ là 13,7 ms, p95 là 21,7 ms. GPU mất 13,78 ms ở trung vị của 23 mẫu, trong khi phần CPU đo được là 6,9 ms. Các giai đoạn có thể chạy chồng nhau. Không cộng các trung vị này để suy ra độ trễ toàn hệ thống.

V3 giảm số lệnh vẽ bản đồ, giảm dao động vũ khí khi xoay và giữ hướng camera bám trực tiếp theo delta chuột. Ở Cân bằng và Thi đấu, khi có đủ mẫu GPU quá ngân sách liên tiếp, game giảm độ phân giải cảnh 3D rồi tăng lại khi tải giảm. Kích thước HUD và góc nhìn giữ nguyên. Trình duyệt thiếu bộ đếm GPU sẽ giữ mức cơ sở.

- So sánh `mouse.movingFrameMs`, `mouse.fastTurnFrameMs` và `mouse.stillFrameMs` để phát hiện khựng riêng lúc xoay. Nhóm quay nhanh tính từ 20 đơn vị chuyển động cộng dồn mỗi khung.
- `mouse.dispatchMs` đo từ sự kiện tới hàm xử lý. `mouse.handlerToFrameStartMs` đo từ hàm xử lý tới đầu khung. `mouse.fastTurnSubmitMs` đo từ sự kiện cuối đến lúc gửi xong lệnh vẽ ở nhóm quay nhanh.
- [Chrome có thể gom sự kiện chuột theo khung hình](https://developer.chrome.com/blog/aligning-input-events/). Để đối chiếu, thử **Raw · Trực tiếp** với [pointerrawupdate](https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerrawupdate_event) rồi **Raw · Theo khung hình** với mousemove. Chỉ đổi một tùy chọn mỗi lượt.
- `gpuPendingNextFrame.busy` đếm số lần [kiểm tra WebGL không chờ](https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/clientWaitSync) mà GPU chưa xong khung trước. Đọc cùng `samples`, `gpuMs` và `renderScale`. Phép đo này không biết màn hình đã quét tới đâu.
- `audio.sampleRateHz` cho biết tần số lấy mẫu thực tế. Bộ lọc giới hạn cả hai đầu quét theo [giới hạn tần số Web Audio](https://developer.mozilla.org/en-US/docs/Web/API/BiquadFilterNode/frequency).

### Thử cùng góc nhìn ở v2 và v3

Một lượt mỗi bản bằng Chrome tự động, 1920 × 919, 7 giây xoay camera, bắn và nạp đạn, âm thanh 8 kHz. Cả hai bản vẽ ở tỷ lệ 1 và chạy 128 tick/s. Kịch bản điều khiển camera bằng mã, không đo chuột vật lý.

| Bản | FPS | Lệnh vẽ p50 | Tam giác p50 | GPU p50 | Khoảng khung p95 | Cảnh báo bộ lọc |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| v2 | 156,14 | 122 | 349.278 | 3,72 ms | 8,2 ms | 76 |
| v3 | 165 | 95 | 308.840 | 3,22 ms | 6,3 ms | 0 |

## So sánh ở lần tối ưu trước

Dùng Chrome trên Windows, cửa sổ 1920 × 1080, thử xoay góc nhìn lặp lại trong đấu bot. Giữ độ phân giải 3D ở 1920 × 1080 cho cả hai bản. Mỗi lượt bỏ qua khoảng 0,8 giây đầu rồi đo khoảng 4,5 giây. Đo phát bắn đầu bằng cách phát sự kiện bấm chuột sau một lần vẽ và bấm giờ đến callback kế tiếp sau khi game gửi lệnh vẽ. Phép thử không đo cảm biến chuột hay thời gian quét màn hình.

| Bản | FPS của ba lượt | FPS trung vị | Khoảng khung p95 | Phát bắn đầu | Tam giác/khung |
| --- | --- | ---: | ---: | ---: | ---: |
| Trước | 82, 69, 80 | 80 | 17,8 ms | 61,9 ms | 332.062 |
| Sau | 135, 135, 136 | 135 | 11,7 ms | 7,8 ms | 228.426 |

Các cột tóm tắt lấy trung vị của ba lượt. Chia bản đồ theo ô giúp loại vật thể ngoài góc nhìn và tăng số lượt gọi vẽ trung vị từ 66 lên 78. Vẽ trời sau vật thể đặc giúp bỏ qua vùng đã bị che. Tạo sẵn shader và dữ liệu hiệu ứng khi vào trận giảm việc phát sinh trong phát súng đầu. Thời gian cập nhật HUD trung vị giảm từ 0,3 xuống 0,1 ms. Tốc độ thực tế vẫn phụ thuộc GPU, trình duyệt và màn hình.

Chạy `bun run bench` để đo lại [kịch bản xoay camera](tests/bench.mjs) và `bun run test` để kiểm tra game cùng [báo cáo console](tests/perf.mjs). Trên PowerShell, đặt `$env:QUALITY='3'` trước khi đo để thử chế độ Thi đấu.

## Sự cố mất D3D11 device trên GPU tích hợp (27/12/2026)

Triệu chứng: tab Chrome tự đóng ("Aw, Snap") khi đang chơi trên Intel Iris Xe (driver 32.0.101.7092, Windows 10 19044). Minidump trong Crashpad có mã `0x0517A7ED` (V8 fatal) và `0x80000003` (int3/CHECK) với module `d3d11.dll`, `D3DCompiler_47.dll`, `igd10iumd64.dll`, `igd12um64xel.dll`; `chrome://gpu` báo "Some drivers are unable to reset the D3D device in the GPU process sandbox" và bật workaround `exit_on_context_lost`. Tức là mất device D3D11 (TDR/VRAM) thì Chrome thoát luôn GPU process, tab WebGL chết theo.

Ba thay đổi để giảm xác suất và không chết im lặng:

1. **Mặc định nhẹ hơn cho GPU tích hợp.** `src/main.js` dò `WEBGL_debug_renderer_info` ngay khi nạp trang; nếu là Intel (Iris/UHD/Xe) hoặc AMD APU ("Radeon(TM) Graphics", Vega, 6xxM–8xxM) thì mức đồ họa mặc định là **3 (Thi đấu · Ưu tiên FPS)** và **tắt bóng đổ**. Có thêm mục Cài đặt → Bóng đổ (Bật/Tắt) để đổi lại.
2. **Warmup không được làm hỏng phiên.** `Match.warmup()` bọc `try/catch`, và lời gọi trong `requestIdleCallback` ở cuối `src/main.js` cũng bọc riêng. Bản deploy cũ ném `inspectDuration[1] undefined` tại `cycleSheriff` → `game.ready` không bao giờ true → shader biên dịch ở phát bắn đầu tiên giữa trận (stall lớn, dễ vượt TDR). Nay warmup render thử **mọi skin súng, dao và pose scope Operator** nên không còn lần biên dịch đầu tiên nào trong trận.
3. **Bắt sự kiện mất/khôi phục context.** `webglcontextlost` → `preventDefault()`, tạm dừng trận, toast "Card đồ họa bị ngắt kết nối. Đang khôi phục…"; `webglcontextrestored` → `ready = false`, `resize()`, `warmup()`, toast nhắc bấm TIẾP TỤC. `devMode()` có thêm `errors` (6 mục gần nhất: context-lost/context-restored/window error/unhandledrejection) và `heap` (used/peak/limit MB).

### Số đo (máy test: AMD Radeon iGPU qua ANGLE D3D11, 1280×720)

| Cấu hình | Chiều rộng buffer | GPU p50/p95 (ms) | Frame p50/p95/max | FPS |
| --- | ---: | --- | --- | ---: |
| Mặc định mới (tự phát hiện iGPU: mức 3, không bóng) | 1100 | 1,16 / 1,44 | 6,1 / 6,2 / 6,4 | 165 |
| Mức 1 + bóng đổ (mặc định cũ) | 1280 | 1,26 / 1,54 | 6,1 / 6,2 / 6,4 | 165 |
| Mức 3 + bóng đổ | 1100 | 1,13 / 1,76 | 6,1 / 6,3 / 6,7 | 165 |

`bun run bench`: 165 fps, `firstClickMs` 8,7 ms, dt p50/p95/p99 = 6/7/7,4 ms (không khung nào > 250 ms). `bun run bench:frames`: 347–357 fps ở 1920×1080 với 4 đối thủ.

Lưu ý: máy đo là AMD iGPU; cấu hình Intel Iris Xe + Win10 21H2 + DPTF trong báo cáo gốc **chưa đo lại được** vì không có máy đó. Phần còn nghi ngờ: driver Intel và DPTF vẫn có thể reset device; các thay đổi trên chỉ giảm tải và đảm bảo game dừng lại báo lỗi thay vì chết im lặng.


### Truy nguyên lỗi warmup còn sót trên bản live

`devMode()` của bản deploy 524043fa trả `errors: []` nhưng console có dòng `Warmup bỏ qua: TypeError: Cannot read properties of undefined (reading '1')` (đã bị `try/catch` mới bắt lại nên phiên không chết). Tái hiện được bằng Playwright: mở trang, **đứng ở sảnh chờ ~4 s** (đường `requestIdleCallback` gọi `warmup()` trước khi vào trận) là lỗi xuất hiện; bấm vào trận ngay thì không.

Nguyên nhân: `sheriff.js:148` — `g.ammo[1].mag`, mà `this.ammo` chỉ được tạo trong `resetLife()` (chạy khi bắt đầu trận). Warmup trên sảnh đi qua `poseWeapon → cycleSheriff` khi lặp qua khẩu Sheriff nên `g.ammo` còn `undefined`. Không liên quan `inspectDuration`.

Sửa: `Match.warmup()` tự tạo `this.ammo` và `this.swapDuration` nếu chưa có; `cycleSheriff` đọc `g.ammo?.[1]?.mag ?? 0`. Đo lại: đứng sảnh 3,5 s rồi vào luyện, bắn + đổi súng → console sạch, `devMode().errors = []`, tps 128.


## Đối chiếu chrome://gpu của máy Intel Iris Xe (dump 27/12/2026)

Máy trong dump: **Intel Iris Xe 0x9A49, driver 32.0.101.7092, Windows 10 19044, ANGLE D3D11**, 1920×1080 @60 Hz, 7 GB RAM, 8 luồng, không có GPU rời. Workaround Chrome bật: `exit_on_context_lost`, `loseContextOnOutOfMemory`, `loseHardenedContextOnBackendError`, `msaa_is_slow`, `max_msaa_sample_count_4`, `dont_use_d3d11_initial_data`. `GPU process crash count: 0` trong phiên đó.

Đối chiếu với code:

| Thông số trong dump | RIFTLINE xử lý |
| --- | --- |
| Intel Iris Xe | khớp regex dò iGPU (`/intel|iris|xe graphics/`) → **mức 3 + tắt bóng đổ** |
| 1920×1080, dpr 1 | mức 3 cắt buffer còn **1605×903** (0.84×, 1.45 MP) thay vì 1920×1080 (2.07 MP) |
| `msaa_is_slow`, `max_msaa_sample_count_4` | context tạo với `antialias: false` (không MSAA) |
| `exit_on_context_lost` | không thể cứu tab từ trong trang; chỉ còn `webglcontextlost` → pause + toast + ghi `devMode().errors` |
| `loseContextOnOutOfMemory` | giảm điểm ảnh + tắt shadow là hai nguồn VRAM lớn nhất bị cắt |
| `dont_use_d3d11_initial_data` | không tạo texture WebGL với dữ liệu khởi tạo trong frame đầu (ảnh canvas tải một lần) |

Kiểm chứng bằng cách giả lập đúng chuỗi renderer của máy đó trong Playwright (ghi đè `UNMASKED_RENDERER_WEBGL`): `device.quality = 3`, `shadows = false`, buffer `1605×903`, không pageerror. Từ nay `devMode().device.gpu` ghi luôn chuỗi renderer để lần sau `copy(devMode())` là biết máy nào chạy nhánh nào.


## Vật thể GPU đang sống (đo trên build 1fdf5e5+)

RIFTLINE **không tạo render target nào** (`grep WebGLRenderTarget|PMREM|CubeCamera src/` = 0). Toàn bộ texture của game: **25** (lớn nhất 840×300 = 1,0 MB RGBA, 256² noise 0,06 MB) ≈ **15 MB VRAM kể cả mipmap**. Geometry **161**, shader program **42** (calls 60, 166k tam giác).

Khói / tường điện / choáng / orb đều lấy từ pool theo loại (`Powers.zone`), mỗi loại một mesh và một material; noise khói là **một** `DataTexture` 256² R8 dùng chung. Đo sau khi bắn đủ 4 chiêu hai lượt + 5 giây mô phỏng: textures **25 → 25**, geometries **161 → 162**, programs **42 → 42**.

`devMode()` có thêm:

```js
resources: { textures, geometries, programs, calls, triangles, zones, pooled, smokes, texturePeak, geometryPeak }
previous: { at, gpu, quality, heapMB, heapPeakMB, resources, errors }   // mẫu cuối của phiên trước
```

`previous` được ghi 2 giây một lần vào `localStorage['riftline.lastState']`, nên **renderer bị kill không kịp chạy dòng nào** thì mở lại trang vẫn đọc được số texture/geometry/program/heap ngay trước lúc chết.


## Đọc three.js để truy nguyên crash (three 0.180.0, WebGLRenderer)

**Trước tiên: game không dùng WebGPU.** Toàn bộ render đi qua `T.WebGLRenderer` (WebGL2); `grep -rn 'navigator.gpu' src/` = 0, không có `GPUDevice`, `GPUCanvasContext` hay `WebGPURenderer`. Chrome có liệt kê WebGPU adapter trong chrome://gpu nhưng trang này chưa từng tạo device, nên Dawn/D3D12 không chạy → **WebGPU không liên quan**.

Ba điểm trong three.js có thể chạm vào crash, và cách xử lý:

1. **`renderer.debug.checkShaderErrors` (mặc định `true`)** — trong `WebGLProgram.getShaderErrors` three gọi ngay `gl.getShaderParameter(COMPILE_STATUS)` và `gl.getShaderInfoLog`, tức là **chặn đồng bộ cho tới khi driver link xong** chương trình. Trên ANGLE/D3D11 + Intel, link shader đầu tiên có thể mất vài trăm ms; cộng dồn trong một frame là cách phổ biến nhất để vượt ngưỡng TDR 2 giây của Windows. Đã tắt ở bản phát hành: `renderer.debug.checkShaderErrors = location.search.includes('shaderdebug')` (bật lại khi cần soi shader).
2. **Warmup compile đồng bộ** — `Match.warmup()` render mọi biến thể skin/dao/scope ở viewport 2×2 để shader không biên dịch giữa trận. Đây là chủ ý; khi (1) đã tắt thì các lần link đó không còn đọc info log nữa.
3. **`WEBGL_lose_context` trong `integrated()`** — `main.js` tạo một context WebGL2 thứ hai để đọc tên GPU rồi `loseContext()`. Đây là API mô phỏng mất context, **không** phải device-removed, nên không kích hoạt workaround `exit_on_context_lost`. Giữ nguyên, nhưng đây là chỗ duy nhất trong game chủ động làm mất context.

**Cơ chế phía Chrome** (đọc từ chrome://gpu của máy Intel): `exit_on_context_lost` + `loseContextOnOutOfMemory` được bật → khi D3D11 device bị remove (TDR, OOM) Chrome **thoát GPU process**, mọi renderer dùng nó chết theo, **không** phát `webglcontextlost` cho trang. Vì thế "pagehide rồi im" không mâu thuẫn với việc GPU là thủ phạm — nó chỉ có nghĩa là sự kiện xảy ra ở tầng process, không tới được JS.

**Thêm để bắt tại trận:** `devMode().errors` ghi mã `gl` đầu tiên khác 0 (ví dụ `5` = OUT_OF_MEMORY) nhờ `gl.getError()` lấy mẫu 1 lần/giây trong `perf.poll()`, và vẫn giữ bản ghi `context-lost`/`context-restored`.

**Kết luận thứ tự nghi phạm:** (a) shader link chặn đồng bộ → TDR — đã loại bằng (1); (b) extension của Chrome (browse relay chèn content script vào mọi tab) — phải test bằng profile sạch; (c) lỗi driver Intel 32.0.101.7092 với ANGLE — đổi Firefox để đối chứng, cập nhật driver; (d) OOM GPU — số liệu hiện tại (31 texture, 160 geometry, ~15 MB) loại trừ.


## Rò rỉ Web Audio làm game chậm dần (đã sửa)

Đo trên bản trước khi sửa, chèn bộ đếm `AudioNode.prototype.connect/disconnect`: sau **200 phát bắn** còn **308 node** sống, sau **600 phát** còn **904 node** — tăng tuyến tính ~1,5 node mỗi phát, không bao giờ giảm. Mỗi node còn nối vào `master` vẫn bị engine audio xử lý mỗi quantum 128 mẫu, nên càng bắn càng nặng, đúng kiểu "càng chơi càng lag" trên mọi máy.

Nguyên nhân: `sound()` chỉ gọi `osc.stop()` mà không `disconnect()` chuỗi `source → filter → gain → panner → master`; `fx.jett`, `fx.operator`, `fx.trigger`, `sheriffAction`, `playInspect` và tiếng hạ gục Gaia cũng vậy.

Sau khi sửa (mọi `onended` đều disconnect): **600 phát → 2 node**, chạy 60 giây bắn liên tục: 3–6 node dao động, `textures 25 / geometries 161 / programs 42` không đổi, heap phẳng 111 MB.

`devMode().resources.audio` giờ báo số node audio đang sống để theo dõi tiếp.


## WebAssembly: đo trước khi port (bench/raycast.mjs, bench/blend.mjs)

Ngân sách frame thực đo trên bản hiện tại (practice, 4 bot, bắn liên tục, 1000×600):

| Hạng mục | p50 | p95 |
|---|---|---|
| `simulationMs` (toàn bộ mô phỏng 128 tick) | **0,1 ms** | 0,3 ms |
| `worldSubmitMs` (three.js duyệt scene + lệnh WebGL) | **0,5 ms** | 1,0 ms |
| `weaponSubmitMs` | 0,2 ms | 0,4 ms |
| `hudMs` | 0,1 ms | 0,2 ms |
| `poseAndEffectsMs` | 0,1 ms | 0,2 ms |
| `gpuMs` | 0,73 ms | 1,58 ms |

Tổng CPU/khung ~1 ms trên ngân sách 6,9 ms (144 Hz). Phần lớn là ba.js duyệt scene + gọi WebGL, **không phải số học của mình**.

Hai kernel đại diện, cùng thuật toán, JS vs AssemblyScript 0.28 (`-O3 --noAssert --runtime stub`):

| Kernel | JS | WASM | Tỉ lệ |
|---|---|---|---|
| Ray vs 32 hitbox (nhánh nhiều, 20 000 tia) | 548 ns/tia | 588 ns/tia | **0,93×** (chậm hơn) |
| Biến đổi mảng f32 (1 048 576 phần tử) | 880 M phần tử/s | 1316 M phần tử/s | **1,50×** |

Kết luận: **không port gì sang WASM lúc này.** Với 1 tia mỗi phát bắn, chênh lệch 0,04 µs/tia là nhiễu; còn phần chậm thật là submit scene và GPU. WASM chỉ thắng ở vòng lặp số học thẳng, cache-friendly — nếu sau này có hàng trăm bot, particle hàng chục nghìn, hoặc bake texture/procedural mesh lúc tải thì mới đáng.

Cách tích hợp khi cần (đã dựng sẵn trong repo):
1. Viết kernel bằng AssemblyScript trong `bench/*.ts`, biên dịch `bunx -p assemblyscript asc file.ts -O3 --noAssert --runtime stub -o file.wasm` (`--runtime stub` để không kéo GC; chỉ dùng `--exportRuntime` khi kernel cấp phát chuỗi/đối tượng).
2. Nhúng vào bundle bằng `Bun.build` với loader base64 (`loader: { '.wasm': 'base64' }`) rồi `WebAssembly.instantiate(bytes)` trong `Match.warmup()`, không tải file rời.
3. Giữ dữ liệu hai bên ở **cùng một `Float32Array`**: tạo view trên `instance.exports.memory.buffer` (`new Float32Array(memory.buffer, ptr, n)`) và copy một lần khi khởi tạo; nhớ **memory.grow làm mất hiệu lực mọi view cũ**.
4. Số thực trong AssemblyScript mặc định là `f64`; khai báo `f32` ở mọi biến/hằng nếu muốn khớp `Float32Array`.
5. Đo lại sau khi port bằng chính hai script bench này, đừng tin cảm giác.


## Đọc devMode() trên Iris Xe (practice 15 s, 1920×919, quality 0)

- **Nghẽn GPU, không phải CPU.** `frameMs p50 17,1` = đúng vsync 60 Hz; `mainThreadMs p50 4,5` (26% ngân sách); `gpuMs p50 5,03 / p95 8,97 / p99 11,35`; `gpuPendingNextFrame.busy 36/42` → hàng đợi GPU bận 86% số khung. Buffer chỉ **1344×643 (0,7 dpr, 0,86 MP)**, không MSAA, không bóng đổ → đã ở mức nhẹ nhất mà vẫn 55 fps, nên trần là fill rate/shader của iGPU.
- **Một khung 313,6 ms ngay đầu trận** (`longTasks 1×316 ms`) với `cpuMs 5,1` → thời gian nằm ngoài JS: biên dịch chương trình shader lúc nhân vật địch xuất hiện. Trong phiên đó `programs 42→45`, `geometries 160→170`.
- **Không rò rỉ:** textures 31, geometries 170, programs 45, audio 0→4, heap 88/191 MB, `errors []`, không `gl` code, không mất context. Bản vá audio (trước đây sau 600 phát là 904 node) đang giữ đúng.
- **Độ trễ vào→ra:** `latestMoveToSubmitMs p50 12,3` chủ yếu là chờ vsync; sẽ giảm khi GPU time giảm.

### Đã vá từ số liệu này
`Match.warmSpawn(agent)` render 2×2 toàn scene ngay khi một đặc vụ địch xuất hiện lần đầu, để chương trình skinning + viền outline biên dịch **trong khung spawn** (sau đếm ngược) thay vì giữa lúc giao tranh. `devMode().worstFrames` giờ ghi kèm `programs / geometries / textures` của đúng khung chậm, nên lần sau khung 300 ms sẽ tự khai báo nó vừa biên dịch gì.


## Dump Iris Xe lần 2 (1256×919, quality 0, dao PRIME): pointer lock bị từ chối

- `mouse.source = "KÉO CHUỘT"`, finding "Trình duyệt không khóa chuột" → `requestPointerLock` bị Chrome từ chối (activation cũ hoặc đang trong thời gian chờ sau Esc). Hệ quả: chỉ ngắm được khi **giữ chuột trái** (`drag && e.buttons`), nên cảm giác "lag/không điều khiển được".
- Đã sửa: khi bị từ chối, `mouse.js` giữ một listener `pointerdown` một lần — cú bấm thật kế tiếp luôn có activation nên khoá lại được; `pointerlockerror` cũng đi qua đường này; trạng thái hiện "CHƯA KHÓA · BẤM ĐỂ KHÓA". Kiểm chứng bằng cách giả lập lần request đầu bị `NotAllowedError`: trước `CHƯA KHÓA` (1 lần gọi) → sau cú bấm `LOCK · mousemove` (2 lần gọi, `pointerLockElement` = canvas).
- `over16ms` tính theo ngưỡng cứng 16,7 ms nên trên màn 60 Hz (khung lành 17 ms) luôn báo ~50%. Thay bằng `droppedFrames` (> 1,5× vsync đo được) và `stutterFrames` (> 2,5×); `over16ms` giữ lại cho tương thích.
- Khung chậm nhất trong phiên này là 49,1 ms, `longTasks 0`, `programs 46` — không còn cú 313 ms biên dịch shader như dump trước, tức `warmSpawn` đã dời chi phí đó về khung spawn.

