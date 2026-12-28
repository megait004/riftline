# RIFTLINE

[Chơi trên Cloudflare](https://riftline-duel-7f42.code0411.workers.dev/) · [Cách WebRTC và 128 tick hoạt động](WEBRTC.md)

## Deathmatch online

Chọn Jett, Neon hoặc [Chamber](CHAMBER.md) và nhập biệt danh. **Ghép nhanh** tìm một phòng công khai còn chỗ hoặc tạo phòng mới. **Tạo phòng riêng** mở phòng chỉ vào được bằng link. Nhấn **I** để chép link hoặc mở **P → Sao chép**. Người nhận mở link, chọn đặc vụ rồi bấm **Vào phòng**. Cần kết nối trực tiếp với chủ phòng. WebRTC có thể để lộ địa chỉ IP cho người cùng phòng.

Đây là chế độ chơi duy nhất. Phòng dành cho 2–8 người thật. Người đầu tiên có thể khởi động trong lúc chờ. Khi đủ hai người, trận đếm ngược và bắt đầu. Có thể tham gia giữa trận. Người chơi đạt 40 mạng trước hoặc dẫn đầu sau 9 phút sẽ thắng. Nếu bằng số mạng thì xét số lần chết ít hơn.

Hồi sinh sau 1,5 giây. Vòng xanh báo bảo vệ hồi sinh. Bảo vệ kéo dài tối đa hai giây và mất khi di chuyển hoặc bắn. Nhặt dấu cộng xanh để hồi đầy máu và giáp. Hạ mục tiêu bằng Gaia hoặc Sheriff sẽ nạp đầy băng, còn Operator được cộng tối đa hai viên. Mở menu không dừng trận. Nếu chỉ còn chủ phòng, game quay lại trạng thái chờ. Chủ phòng rời trận sẽ đóng phòng.

**Thoại trong phòng** tự kết nối khi vào trận online. Nếu đã cấp quyền micro, cả phòng nghe được bạn ngay khi kết nối. Bấm **MIC** hoặc **M** để tắt hoặc mở lại tiếng của mình. Nếu chặn quyền micro, bạn vẫn có thể nghe người khác. Âm thanh đi trực tiếp qua WebRTC. Trình duyệt cần HTTPS hoặc `localhost` để dùng micro.

Xem [prompt đặc tả cảm giác FPS và kiểm thử độ trễ](FPS-BRIEF.md).

## Chuột và độ trễ

Khi thấy khựng, nhấn **P**, mở Console bằng **Ctrl + Shift + J** rồi chạy `copy(devMode())`. [Xem cách đọc báo cáo và kết quả đo trước/sau](PERFORMANCE.md).

Nếu tab từng mất card đồ họa, mở lại trang rồi chạy `copy(JSON.stringify(devMode().previous))` — đây là bản ghi 2 giây cuối trước khi renderer bị kill (`localStorage['riftline.lastState']`). `errors` có `{"kind":"gl","message":"1285"}` nghĩa là hết bộ nhớ GPU; `resources` cho biết texture/geometry/smoke đang sống. Game tự hạ quality và tắt shadow trên Intel iGPU/AMD APU, nhưng máy đã có setting cũ thì vào **Cài đặt → Đồ họa** đặt **Thi đấu/Thấp** và tắt bóng.

Game ưu tiên **Raw Input**. Nhấn **F3** trong trận để kiểm tra trạng thái chuột, FPS, nhịp mô phỏng và thời gian xử lý chuột. Vào **Cài đặt → Chuột** để dùng lại gia tốc của hệ điều hành. Xem [cách đo, kết quả thử và phân tích FPS trình duyệt](INPUT.md).

[Xem động tác cầm súng, thay đạn và rút dao](Reload.webp). Bản đồ có bậc thang, sân cao và hai vòm cổng. Độ cao ảnh hưởng đến đường đạn và góc nhìn.

Mỗi lần hồi sinh làm mới các lượt kỹ năng cơ bản và di chuyển. Trong Deathmatch, mỗi lần hạ địch cho 3 điểm chiêu cuối. Jett và Chamber cần 70 điểm để bật X, Neon cần 60. Đổi sang súng rồi bấm X để dùng tiếp nếu còn dao, đạn hoặc thời gian. Khi khởi động và trong phòng luyện, X sẵn sàng từ đầu. Xem [bảng kỹ năng và cách đồng bộ](ABILITIES.md).

[Tiếng bắn Gaia](Gaia.wav) · [Bảy âm báo hạ gục](Gaia-7K.wav) · [Xem phân tích chuyển động Prime Karambit](KARAMBIT.md)

### Chamber

Dùng **C** hoặc **E** rồi nhấn chuột trái để đặt bẫy hoặc neo. Nhấn **E** lần nữa để trở về neo. Nhắm vào thiết bị rồi nhấn **G** để thu hồi. **Q** rút Headhunter và **X** rút Tour De Force. [Xem thông số, phím ngắm và cách thử Chamber](CHAMBER.md).

### Jett

Chuẩn bị **E**, bấm **Q** rồi nhấn **E** lần hai khi đã cao hơn thùng để vượt qua. [Xem cách khói và va chạm hoạt động](ABILITIES.md#khói-và-độ-cao). [Đo FPS và so sánh khung hình trước và sau tối ưu](PERFORMANCE.md).

### Sheriff · Neo Frontier Old West

Phím **2** rút Sheriff, **R** nạp sáu viên và **Y** xoay súng. Đổi về Arcane tại **Cài đặt → Vị trí và chuyển động vũ khí → Sheriff → Kiểu Sheriff**. [Xem số đo và các đoạn âm](SHERIFF.md) hoặc mở [trình xem 1.260 khung](Sheriff-review.html) cạnh bản MP4 gốc.

### Âm báo hạ gục Gaia

Trong **Cài đặt → Chuỗi hạ gục Gaia**, bấm 1–7 để nghe từng âm. Chỉ mạng hạ bằng Gaia mới tăng chuỗi. Bắn trúng nhưng chưa hạ, đổi súng và nghe thử không làm tăng số mạng. Headshot giữ âm va chạm riêng. Mạng thứ 6 và 7 dùng hai âm Overkill, từ mạng thứ 7 trở đi dùng âm cuối.

Theo mặc định, mỗi mạng Gaia làm mới cửa sổ 5 giây tính theo thời gian chơi. Đây là ngưỡng chọn cho RIFTLINE dựa trên hai lần báo mạng đơn trong [clip tham khảo](https://www.youtube.com/watch?v=apY9Ax9sdBk). Chọn **Giữ chuỗi đến khi chết** để bỏ giới hạn thời gian. Chuỗi đặt lại khi chết hoặc bắt đầu trận khác.

Trong **Cài đặt → Chuỗi hạ gục Gaia**, nhấn **Chọn file âm thanh** để nhập một hoặc nhiều hiệu ứng tự cung cấp. Đặt tên theo số mạng, chẳng hạn `2kill.mp3`, `3kill.wav` hoặc `gaia-4.ogg`. Chỉ các số có file mới được thay. Nhấn từng số để nghe thử. Âm riêng lưu cục bộ trong trình duyệt, không gửi cho đối thủ. Nút **Khôi phục** quay lại bộ âm đi kèm game.

Tiếng bắn và 7 âm hạ gục được tách từ video Gaia 7K do người chơi cung cấp. [Báo cáo](GAIA-7K.md) ghi mốc từng âm và cách ước tính độ giật. [Tệp CSV](Gaia-frames.csv) chứa toàn bộ 1.543 khung hình. Để nghe bộ mặc định nếu đã cài file cá nhân, dùng nút **Khôi phục**.

## Điều khiển

| Phím | Thao tác |
| --- | --- |
| WASD | Di chuyển |
| Chuột trái / phải | Bắn / giữ để ngắm |
| R | Nạp đạn |
| B | Mở bảng chọn vũ khí. Chọn Gaia hoặc Operator cho ô súng chính. Nhấn B hoặc Esc để đóng. Trận đấu vẫn tiếp diễn |
| 1 / 2 | Súng chính đã chọn / súng lục Sheriff |
| Tab | Giữ để xem bảng điểm Deathmatch |
| Z | Chuyển độ phóng đại Operator giữa 2,5× và 5×; đổi mức zoom Tour De Force của Chamber |
| 3 | Rút dao, chạy nhanh hơn. Chém gây 75 sát thương trong tầm 2,18 m |
| I | Chép link mời bạn |
| V | Đổi súng hoặc cất dao để về súng vừa dùng |
| F3 | Bật / tắt thống kê chuột, FPS và tick |
| Space hoặc cuộn chuột | Nhảy. Khi dùng Jett, giữ để rơi chậm |
| Shift / Ctrl | Đi chậm / ngồi |
| C | Jett ném khói, Neon dựng hai vách điện, Chamber đặt bẫy. Đều che hoặc chặn tầm nhìn |
| Q | Jett bật cao, Neon ném cầu gây choáng, Chamber rút Headhunter |
| E | Jett chuẩn bị 1 giây rồi lướt, Neon bật/tắt chạy nhanh (chuột phải khi đang chạy để trượt), Chamber đặt neo và quay lại |
| X | Jett có 5 phi dao (chuột phải phóng cả loạt), Neon dùng tia điện 10 giây, Chamber rút Tour De Force |
| G | Chamber thu hồi bẫy hoặc neo đã đặt |
| M hoặc MIC | Tắt / mở micro trong phòng thoại |
| Enter | Mở chat trong trận; Enter gửi, Esc đóng. Chat đi qua kênh điều khiển WebRTC, không làm chậm tick 128 Hz |
| Y | Xem súng trường, súng lục hoặc xoay dao |
| Chuột phải khi cầm dao | Chém mạnh, gây 100 sát thương |
| Esc hoặc P | Menu trận đấu |

Vào trận, game tự xin toàn màn hình sau khi đã khóa chuột; nếu trình duyệt từ chối, click kế tiếp trong cửa sổ game sẽ thử lại. Nút toàn màn hình ở góc phải hoặc **F11** vẫn dùng được bất cứ lúc nào.

Để đổi phím, mở **Cài đặt → Phím tắt** ở sảnh hoặc **P → Phím tắt** trong trận. Có thể đổi hướng cuộn để nhảy, chuyển con lăn về đổi súng hoặc tắt nó. Chọn thao tác rồi nhấn phím mới (kể cả Alt trái hoặc Alt phải), nút chuột giữa hoặc nút chuột 4/5. Hai thao tác sẽ hoán đổi nếu phím mới đã được dùng. Nhấn **Esc** để hủy hoặc **Khôi phục mặc định** để đặt lại toàn bộ.

Trong sảnh, nhấn **Cảng Mây** để xem bản đồ hoặc biểu tượng bánh răng để chỉnh độ nhạy, âm lượng, đồ họa và màu tâm ngắm. Cài đặt và thống kê trận đã hoàn tất được lưu trên trình duyệt nếu trình duyệt cho phép lưu cục bộ.

Trên màn hình cảm ứng, chạm **Vũ khí** cạnh nút menu để đổi súng. Xoay ngang thiết bị, dùng cần trái để di chuyển, vuốt bên phải để ngắm và nhấn giữ **Bắn**. Nếu chuột không bị khóa, bấm lại trong cửa sổ game; game tự khóa lại ở click kế tiếp. Khi trình duyệt chặn khóa chuột, giữ chuột phải và kéo để đổi góc nhìn.

## Thông số súng

Nhấn **B → Thông số súng** để so sánh ba khẩu. Dữ liệu bắn, bảng sát thương, số viên và thời gian hạ gục (TTK) dùng chung [bảng cấu hình](src/gun-stats.js). TTK tính từ phát trúng đầu tiên, chưa cộng độ trễ mạng. Thời điểm trong trận làm tròn theo bước mô phỏng 1/128 giây.

| Súng | Chế độ | Viên/giây | Băng + dự trữ | Nạp | Đầu / thân / chân |
| --- | --- | --- | --- | --- | --- |
| Vandal Ember / Carbon / Gaia | Tự động | 9,75 (không có ngắm) | 25 + 50 | 2,5 s | 160 / 40 / 34 |
| Operator | Bán tự động | 0,6 | 5 + 10 | 3,7 s | 255 / 150 / 120 |
| Sheriff · Old West / Arcane | Bán tự động | 4 | 6 + 24 | 2,25 s | Dưới 30 m là 159 / 55 / 46. Từ 30 m là 145 / 50 / 42 |

Vandal chỉ bắn từ hông, không có ngắm. Nhấn **Z** đổi 2,5× và 5× với Operator. Có thể đổi phím trong **Cài đặt → Phím tắt**. Sheriff bắn từng viên và không có ống ngắm. Người chơi có thể xem giá, hãng và kích thước trong bảng thông số. Deathmatch cho chọn vũ khí tự do, không trừ tiền.

Các quy ước riêng của RIFTLINE gồm rút thường khi đổi bằng phím số hoặc bảng B, rút nhanh bằng V và rút tức thì khi đang cầm dao. Độ tản tăng theo tốc độ di chuyển và số phát liên tiếp. Cấp xuyên trung bình và cao lần lượt có ngân sách 2,6 và 4,2. Mỗi mét xuyên thùng gỗ tiêu tốn 1 đơn vị, thùng hàng tiêu tốn 1,45. Sát thương giảm theo phần ngân sách đã dùng, tối đa 70%. Tường nhà và mặt đất chặn đạn. Các đường bắn trên 50 m giữ sát thương của dải cuối. Quy tắc vật liệu thuộc bản đồ Cảng Mây. [Đối chiếu thông số Skirmish](SKIRMISH.md).

[Arcane Sheriff của ILilMitch](https://sketchfab.com/3d-models/arcane-sheriff-9d817055d22543b8a4a5992f68a35b33) theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Công cụ nhập](import-sheriff.mjs) chuyển GLB do người chơi cung cấp thành năm bộ phận có tổng 2.340 tam giác, kèm texture WebP 768 px. Chạy `node import-sheriff.mjs arcane_sheriff.glb` và `bun weapon-previews.mjs` nếu cần tạo lại model và ảnh xem trước. Kiểm tra bằng `bun run test:guns`.

## Operator

Mở **B → Operator** để chọn làm súng chính, sau đó nhấn **1** để rút súng. Lựa chọn được lưu trên trình duyệt, kể cả sau khi hồi sinh. Băng có 5 viên và 10 viên dự trữ. Nhắm qua ống ngắm và dừng di chuyển để có độ chính xác cao nhất. Sát thương đầu, thân và chân lần lượt là 255, 150 và 120.

Sau khi bắn, nhấn **3** để rút dao và ngắt động tác cùng tiếng kéo khóa nòng. Nhấn **1** hoặc **V** để trở lại OP. Giữ chuột phải để ngắm ngay khi rút súng xong. Khoảng chờ giữa hai phát là 1,667 giây theo tốc độ 0,6 viên/giây.

[Operator của TheWalkingMEss](https://sketchfab.com/3d-models/operator-c9c8dc47bb094d9fa5870c50f7e34358) theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Bản trong game dùng 1.633 tam giác, một ảnh WebP 768 × 512, băng đạn và khóa nòng tách rời. [Công cụ chuyển đổi](import-operator.mjs) nhận hai đường dẫn tới GLB và MP3. Nó trích phát súng đầu tiên cùng tiếng kéo khóa nòng từ bản thu được cung cấp. Chạy `bun run test:operator` để kiểm tra trong Chrome và qua kết nối WebRTC.

## Đổi skin và xem súng

Bấm **B**, chọn kiểu Vandal, Sheriff hoặc Operator dưới các thẻ súng. Ảnh thay ngay và lựa chọn được lưu trên trình duyệt. Chọn chính thẻ súng để rút súng. Mẫu Ember sơn đỏ, đen và vàng. Solstice có khung ngà, ổ đạn xanh và họa tiết mặt trời. Aurora có các vân tím và lam. Gaia, Carbon, Arcane và Old West vẫn có trong danh sách. Màu sơn không thay đổi sát thương hay độ giật.

Với Sheriff, bấm **2** rồi **Y** ngay để xoay súng sau khi rút. Động tác đầy đủ có 19 vòng trong 3,6 giây đầu và kết thúc sau khoảng 6,84 giây. Bấm Y khi nạp hoặc đang chờ phát bắn tiếp theo cũng được ghi nhớ. Đổi súng hoặc bắn sẽ ngắt động tác. Khi chọn giảm hiệu ứng, Sheriff xoay chậm hơn, không hất súng hay tạo vệt sáng.

## Góc cầm và chuyển động

Mặc định mới là **Skirmish · Valofy**. Chọn **Vandal → Kiểu Vandal** để đổi mẫu súng. Các mẫu dùng chung tiếng bắn và chuỗi âm Gaia. Nhập **Độ nhạy Valofy** ở Cài đặt để đồng bộ góc quay chuột. [Xem đường giật từng viên](Vandal-review.html).

Chọn **Cổ điển** để súng nhún dọc mạnh hơn, **Hiện đại** để giảm nhún dọc khi chạy. Thanh độ nhún chỉnh từ 0–250%, tốc độ nhịp từ 70–145%. Các nhịp bước theo quãng đường thực tế và giảm về 0 khi ngắm. Xem [số đo ở 720p](GAME-FEEL.md#nhịp-súng-khi-chạy).

Từ **Cài đặt** hoặc menu **P**, chọn **Vị trí và chuyển động vũ khí**. Chọn súng hoặc dao để xem trước. Kéo thanh góc nhìn, chỉnh ba trục theo bước 0,5 cm và bật **Thử chạy và lia súng** để tinh chỉnh độ lắc. Các thay đổi được lưu tự động và không làm lệch hướng ngắm. Khi ngắm qua thước súng, vũ khí trở về giữa.

Nhả phím di chuyển để giảm tốc theo ma sát. Bấm hướng ngược lại để hãm nhanh, rồi nhả khi dừng. Độ tản đạn phụ thuộc vào tốc độ thực tế. Nhấn **Y** để xem vũ khí. Bắn, ngắm, nạp đạn hoặc đổi súng sẽ ngắt động tác.

## HUD trận đấu

Giáp, máu, bốn kỹ năng và số đạn nằm cùng hàng ở đáy màn hình. Mỗi vạch xanh là một lượt dùng. Các hình thoi phía trên chiêu cuối cho biết số điểm đã tích. Phím E hiển thị lượt hồi lướt hoặc trượt. Thanh phía trên là pin Neon hoặc thời gian chuẩn bị và sử dụng Tailwind. Trên điện thoại, chạm thẳng vào biểu tượng C, Q, E hoặc X. Phím F mặc định để trống và có thể gán lại.

Trong Deathmatch, hai số cạnh đồng hồ là số mạng của bạn và đối thủ đang đứng cao nhất. Xem thứ hạng bên dưới đồng hồ, bấm Tab để xem bảng điểm. Các biểu tượng vũ khí bên phải đổi theo súng và kiểu Sheriff đã chọn.

Mở [trang đối chiếu HUD và kỹ năng](Agents-review.html) trên máy chứa hai video gốc. [Ghi chú phân tích](ABILITIES.md) giải thích cách tạo lại các ảnh và số đo.

Vào **Cài đặt → Hiệu ứng** để giảm rung súng và chớp sáng. Tùy chọn này giữ nguyên quy tắc tính điểm và độ tản đạn.

Xem [phân tích SpikeAtlas, game feel và số đo trước/sau](GAME-FEEL.md).

## Đấu trường luyện và độ tụ

Chọn **ĐẤU TRƯỜNG LUYỆN** để thử súng và kỹ năng với bốn bia, đạn không giới hạn và không đồng hồ. Góc trên phải vẽ lại **độ tụ** của loạt vừa bắn (tự co giãn theo cụm đạn) kèm số bắn/trúng/đầu/chuỗi. Dưới cụm đạn là dải **sai số từng phát**: cột vàng là độ tản của loạt, phần xanh chồng lên là sai số do đang di chuyển — đứng yên bắn thì không có xanh.

Cả đấu trường luyện lẫn Deathmatch dùng [quy tắc Skirmish](src/skirmish.js) cho Vandal. [Bảng 25 viên](Vandal-spray.csv) ghi cả bắn thường và ngắm. Chi tiết về giật, độ tản, góc nhìn và thao tác ghì chuột nằm trong [báo cáo](SKIRMISH.md).

## Ghi phiên và phân tích

`window.riftline` (đặt trong `src/api.js`) mở trạng thái trận ra ngoài: `state()`, `players()`, `me()`, `camera()`, `hitboxes(id)`, `visible(id)`, `on('tick'|'hit'|'kill'|'respawn'|'shot'|'flash'|'equip'|'ability')`, `record()`, `aim`, `input` và `voice`.

`aim` và `input` phục vụ overlay huấn luyện: không phát `KeyboardEvent`, không đổi giao thức mạng. `lock` chỉnh `yaw`/`pitch` ngay trong `syncCamera` mỗi tick — tối đa `strength` (0.28) phần sai số, chặn ở `maxRadPerTick` (0.018 rad) — và tự nhả khi mục tiêu chết, lệch quá `fovDeg` (6°), mất đường ngắm, `dm.blocked` hoặc pause. `lead` bắn đón đầu theo vận tốc (bù đúng 2 tick, bằng watermark lag-comp của mạng), `tremor` rung tay ±rad mỗi tick, `skip` là tỉ lệ tick bỏ không sửa góc.

```js
const h = window.riftline.aim.lock({ id: 3, part: 'head' })   // hoặc { yaw, pitch }
h.update({ id: 3, part: 'body' }, { strength: 0.4, fovDeg: 8, lead: true, tremor: 0.002, skip: 0.05 })
h.active                                                      // còn bám hay đã nhả
h.release()

window.riftline.input.tap('Space', 55)                        // bhop: chạm mỗi 55 ms
window.riftline.input.press('KeyA', { ticks: 19 })            // giữ 19 tick rồi tự nhả
window.riftline.input.hold('KeyD', true)                      // giữ tới khi hold(..., false)
window.riftline.input.release('KeyD')
window.riftline.input.fire(220)                               // bắn 220 ms, không cần pointer-lock
window.riftline.input.altFire(400)                            // ngắm/AltFire 400 ms
```

`input` ghi thẳng vào `game.keys` + `game.action` (còn `fire`/`altFire` gọi đúng đường cò của chuột và cảm ứng) và tự nhả khi pause hoặc cửa sổ mất focus. Sự kiện `shot` (`{id, gun, from, dir, tick, seen}`) và `flash` (`{id, pos, v}`) phát cho mọi phát bắn, kể cả phát bắn của đối thủ nhận qua mạng. `equip` (`{id, gun, quick, tick}`) và `ability` (`{id, key, tick}`) phát mỗi lần đổi súng hoặc dùng chiêu, đủ để overlay hiện súng và ult của người khác.

```js
const session = window.riftline.record({ hz: 32 })   // bắt đầu ghi
session.stop()                                        // → { session, actions, states, cameras, events }
session.save('riftline-session.json')                 // tải về máy
```

Tên cột theo đúng bảng nhãn của CounterStrike-25K (delta góc + bitmask nút bấm, state 64 Hz, event có `hitgroup`, `dmg_health`, toạ độ người bắn/người trúng, ma trận camera) nên đọc được bằng cùng một bộ công cụ phân tích. In thống kê nhanh:

```sh
bun session-report.mjs riftline-session.json
```

## Mã nguồn và kiểm thử

Bản dựng có sẵn dữ liệu mô hình đã tối ưu trong `assets/models.json`. Khi thay các tệp GLB gốc (Vandal, Operator, Sheriff, dao, Chamber), chạy `node models.mjs "đường dẫn thư mục GLB"` trước khi đóng gói. Xem tác giả mô hình trong mục Điều khiển.

Cần Bun để đóng gói lại mã nguồn. Trình duyệt Chrome được dùng để kiểm thử tự động bằng Playwright, luôn chạy `headless: true` nên không mở cửa sổ và không lấy chuột hay bàn phím của người đang dùng máy.

```sh
bun install --frozen-lockfile
bun run build
bun run test
```

`bun run build` ghi `Riftline.html` (bản chơi offline) và `dist/index.html` (bản deploy). `bun build.mjs --test` ghi `test-results/simulation.html` cho Playwright. Các tệp HTML dựng sẵn không lưu trong git; chạy build trước khi mở. Agent đọc [AGENTS.md](AGENTS.md) trước khi sửa mã.

- `src/main.js` điều khiển sảnh, trận đấu, thiết bị nhập và bộ nhớ trình duyệt.
- `src/mouse.js` xử lý khóa chuột, chuyển động và thống kê F3.
- `src/combat.js` xử lý di chuyển, súng, đạn, chuyển động và hiệu ứng.
- `src/arena.js` chứa vật cản, đường đi và bản đồ nhỏ.
- `src/harbor.js` dựng khu phố cảng, `src/models.js` dựng nhân vật của người chơi. Hình khối và vật liệu dùng chung nằm trong `src/mesh.js` và `src/craft.js`.
- `src/blade.js`, `src/weapons.js` và `src/arms.js` dựng vũ khí, tư thế tay và chuyển động thay đạn.
- `src/skill-bar.js` và `src/hud.css` hiển thị thông tin kỹ năng và vũ khí trong trận.
- `src/impact.js` vẽ vệt đạn, mảnh văng, dấu va chạm và vỏ đạn.
- `src/sound.js` trộn Web Audio với `assets/fire.wav`, một mẫu hiệu ứng gốc tạo bằng Sound, đã cắt im lặng, chuyển mono và giảm dần âm cuối.
- `assets/harbor.png` là tranh sảnh tạo bằng ImageGen tích hợp. Lời nhắc nằm trong `assets/art-direction.txt`.
- `assets/bay.png` và `assets/stone.png` là nền vịnh và vật liệu lát đá tạo bằng ImageGen tích hợp. Xem `assets/port-art.txt` để biết lời nhắc.
- Các giấy phép của Three.js, Barlow Condensed và Be Vietnam Pro được nhúng cuối file HTML.
- Xem [cách chạy kiểm thử WebRTC](WEBRTC.md). Chia sẻ link Worker để chơi. Tệp HTML mở từ đĩa chuyển sang trang online khi bắt đầu.

## Hồi chiêu và điểm ult (bảng TDM chính thức)

Lấy từ bảng Team Deathmatch trên wiki VALORANT, áp cho Jett, Neon và Chamber trong RIFTLINE.

| Kỹ năng | Phím | Hồi chiêu |
| --- | --- | --- |
| Cloudburst (Jett) | C | 29 s |
| Updraft (Jett) | Q | 44 s |
| Tailwind (Jett) | E | 44 s |
| Fast Lane (Neon) | C | 44 s |
| Relay Bolt (Neon) | Q | 48 s |
| High Gear (Neon) | E | 36 s |
| Trademark (Chamber) | C | 46 s |
| Headhunter (Chamber) | Q | 9 s mỗi viên |
| Rendezvous (Chamber) | E | 51 s |

Mỗi mạng cho **3 điểm**. Chiêu cuối cần **70 điểm với Jett và Chamber** hoặc **60 điểm với Neon**. Thanh kỹ năng hiện đồng hồ hồi chiêu của E và 10 vạch cho ult (trước đây vẽ đủ số điểm nên tràn sang nút bên cạnh).

Sát thương súng đã khớp wiki: Vandal 160/40/34, Sheriff 159/55/46 (xa: 145/50/42), Operator 255/150/120.


## Độ giật theo bảng CS:GO

Súng trường và súng lục dùng **pattern CS:GO lấy từ chính bảng recoil của game** (kho [akiver/cs-spray-patterns](https://github.com/akiver/cs-spray-patterns), sinh từ `client.dll`: seed, `m_flRecoilAngle`, `m_flRecoilMagnitude`), không còn ngẫu nhiên:

| Súng trong RIFTLINE | Bảng CS:GO | Pattern |
| --- | --- | --- |
| Vandal (súng trường) | `weapon_m4a1_silencer` | 20 phát, cộng dồn: 0,31° → 6,15° (đỉnh 6,35° ở phát 17) |
| Sheriff (súng lục) | `weapon_deagle` | 7 phát: 1,38° → đỉnh 6,32° ở phát 6 |
| Operator | `weapon_awp` | giữ đường cong đo từ clip VALORANT (xem dưới) |

Dữ liệu nằm trong `src/cs-recoil.js` (mảng cộng dồn theo độ + hàm `step()` trả về delta mỗi phát theo radian). `src/spray.js` lấy delta đó làm cú giật, nên **mỗi loạt luôn vẽ đúng một hình**, không có `Math.random` trong recoil; phần ngẫu nhiên chỉ còn ở **độ tản** (cone) do di chuyển/không khí.

Lưu ý kỹ thuật: theo tài liệu của kho trên, CS:GO chỉ có pattern cố định cho **súng tự động** (chỉ số recoil chạy 0→63). Súng lục và súng ngắm (Deagle, AWP) mỗi phát bốc một entry ngẫu nhiên trong bảng 64 entry, nên **trong CS:GO bản thân chúng không có pattern cố định**. RIFTLINE lấy spray #0 của bảng Deagle làm pattern cố định; AWP chưa đổi (nếu muốn, có thể dùng magnitude 78 ± 15 của CS với seed cố định).

