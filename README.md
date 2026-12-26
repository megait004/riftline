# RIFTLINE

[Chơi trên Cloudflare](https://riftline-duel-7f42.code0411.workers.dev/) · [Cách WebRTC và 128 tick hoạt động](WEBRTC.md)

## Chuột và độ trễ

Khi thấy khựng, nhấn **P**, mở Console bằng **Ctrl + Shift + J** rồi chạy `copy(devMode())`. [Xem cách đọc báo cáo và kết quả đo trước/sau](PERFORMANCE.md).

Game ưu tiên **Raw Input**. Nhấn **F3** trong trận để kiểm tra trạng thái chuột, FPS, nhịp mô phỏng và thời gian xử lý chuột. Vào **Cài đặt → Chuột** để dùng lại gia tốc của hệ điều hành. Xem [cách đo, kết quả thử và phân tích FPS trình duyệt](INPUT.md).

[Xem động tác cầm súng, thay đạn và rút dao](Reload.webp). Bản đồ có bậc thang, sân cao và hai vòm cổng. Độ cao ảnh hưởng đến đường đạn và góc nhìn.

Chọn **Jett** hoặc **Neon** bằng thẻ chân dung ở màn hình chính hoặc phòng 1v1 trước khi nhấn Sẵn sàng. Bot dùng hai mẫu nhân vật này. Mỗi vòng có một lần kích hoạt X. Chuyển sang vũ khí thường sẽ kết thúc chiêu cuối.

[Tiếng bắn Gaia](Gaia.wav) · [Bảy âm báo hạ gục](Gaia-7K.wav) · [Xem phân tích chuyển động Prime Karambit](KARAMBIT.md)

### Âm báo hạ gục Gaia

Trong **Cài đặt → Chuỗi hạ gục Gaia**, bấm 1–7 để nghe từng âm. Chỉ mạng hạ bằng Gaia mới tăng chuỗi. Bắn trúng nhưng chưa hạ, đổi súng và nghe thử không làm tăng số mạng. Headshot giữ âm va chạm riêng. Mạng thứ 6 và 7 dùng hai âm Overkill, từ mạng thứ 7 trở đi dùng âm cuối.

Theo mặc định, mỗi mạng Gaia làm mới cửa sổ 5 giây tính theo thời gian chơi. Đây là ngưỡng chọn cho RIFTLINE dựa trên hai lần báo mạng đơn trong [clip tham khảo](https://www.youtube.com/watch?v=apY9Ax9sdBk). Chọn **Giữ chuỗi đến khi thua** để bỏ giới hạn thời gian. Chuỗi tiếp tục qua vòng thắng và đặt lại khi thua vòng hoặc bắt đầu trận khác.

Trong **Cài đặt → Chuỗi hạ gục Gaia**, nhấn **Chọn file âm thanh** để nhập một hoặc nhiều hiệu ứng tự cung cấp. Đặt tên theo số mạng, chẳng hạn `2kill.mp3`, `3kill.wav` hoặc `gaia-4.ogg`. Chỉ các số có file mới được thay. Nhấn từng số để nghe thử. Âm riêng lưu cục bộ trong trình duyệt, không gửi cho đối thủ. Nút **Khôi phục** quay lại bộ âm đi kèm game.

Mạng đầu dùng hiệu ứng từ tệp `gaias-vengeance-vandal-1kill.mp3` do người chơi cung cấp. Mạng 2–7 dùng các biến thể điều chỉnh tốc độ và tiếng vang từ mẫu này. [Công cụ nhập](import-gaia.mjs) nhận tệp `gaias-vengeance-vandal-1kill.mp3` đến `gaias-vengeance-vandal-7kill.mp3` và đổi sang PCM mono 24 kHz. Chạy `bun import-gaia.mjs "thư mục MP3"` trước khi dựng lại nếu có thêm mẫu. [Bộ phối](gaia-cues.mjs) ưu tiên bản thu có sẵn cho từng mức.

## Đấu online 1v1

1. Chọn **Đấu online → Tạo phòng** rồi nhấn **Sao chép**. Gửi link phòng riêng cho bạn chơi và giữ tab mở.
2. Người nhận mở link, nhấn **Vào phòng**. Cả hai nhấn **Sẵn sàng**. Hết đếm ngược, trận đấu bắt đầu.
3. Sau mỗi vòng, hai người đổi bên. Hết giờ thì so tổng máu và giáp, bằng nhau sẽ chơi lại vòng đó. Ai thắng 5 vòng trước sẽ thắng trận. Cả hai có thể chọn **Tái đấu** ở bảng điểm.

Mỗi link dùng một lần và chờ bạn chơi khoảng 10 phút. Nếu bạn đã gửi link trang chủ, hãy tạo phòng rồi gửi riêng link có phần `#join=`. Khi một người rời trận, phòng sẽ đóng.

**Ghép trực tiếp bằng mã** dùng được cả trong file **Riftline.html**. Chủ phòng tạo mã mời. Người kia chọn **Tôi có mã mời**, dán mã, nhấn **Kết nối** rồi gửi mã trả lời về cho chủ phòng dán. Giữ nguyên hai tab. Cách này bỏ qua dịch vụ ghép phòng. Cả hai cách đều cần đường truyền P2P và chỉ nên dùng với người tin cậy.

## Đấu với bot

Game FPS 3D bằng Three.js trên bản đồ Cảng Mây. Chọn **Đấu vòng** hoặc **Deathmatch** ở sảnh. Có thể mở riêng **Riftline.html** bằng Chrome hoặc Edge có WebGL 2, chọn độ khó và nhấn **Đấu với bot** để chơi ngoại tuyến.

### Deathmatch

Chọn **Deathmatch → Chơi Deathmatch** để đấu tự do với 7 bot. Tất cả có thể hạ lẫn nhau. Không dùng kỹ năng hay flash. Giữ **Tab** hoặc chạm vào ô thứ hạng để xem bảng điểm. Người đầu tiên đạt 40 mạng thắng. Khi hết 9 phút, xếp theo số mạng hạ được, sau đó ưu tiên người chết ít hơn.

Hồi sinh sau 1,5 giây. Trong 2 giây đầu sau hồi sinh, bạn được bảo vệ đến khi di chuyển hoặc bắn. Vòng xanh dưới chân bot báo nó đang được bảo vệ. Dấu cộng xanh rơi tại vị trí bị hạ tồn tại 6 giây và hồi đầy máu, giáp cho người nhặt. Hạ mục tiêu bằng Gaia hoặc Lynx sẽ nạp đầy băng, còn Operator được cộng tối đa 2 viên.

### Đấu vòng

Mỗi vòng kéo dài tối đa 75 giây. Hạ hết 4 bot để thắng vòng. Nếu bạn bị hạ hoặc hết giờ, bot thắng vòng đó. Bên nào thắng 5 vòng trước sẽ thắng trận.

Bạn bắt đầu mỗi vòng với 100 máu, 50 giáp, súng chính đang chọn, súng ngắn Lynx-12 và dao Prime Karambit. Một phát trúng đầu từ một trong hai súng sẽ hạ bot. Đứng yên, ngồi hoặc ngắm để giảm độ tản đạn. Lướt của Jett hồi sau 8 giây, trượt của Neon hồi sau 6 giây. Kim đỏ trên màn hình chỉ hướng đạn vừa trúng bạn.

## Điều khiển

| Phím | Thao tác |
| --- | --- |
| WASD | Di chuyển |
| Chuột trái / phải | Bắn / giữ để ngắm |
| R | Nạp đạn |
| B | Mở bảng chọn vũ khí. Chọn Gaia hoặc Operator cho ô súng chính. Nhấn B hoặc Esc để đóng. Trận đấu vẫn tiếp diễn |
| 1 / 2 | Súng chính đã chọn / súng lục Lynx-12 |
| Tab | Giữ để xem bảng điểm Deathmatch |
| 3 | Rút dao, chạy nhanh hơn. Chém gây 75 sát thương trong tầm 2,18 m |
| V hoặc lăn chuột | Đổi súng hoặc cất dao để về súng vừa dùng |
| F3 | Bật / tắt thống kê chuột, FPS và tick |
| Space | Nhảy. Khi dùng Jett, giữ để rơi chậm |
| Shift / Ctrl | Đi chậm / ngồi |
| C | Jett ném khói, Neon dựng hai vách điện. Cả hai che tầm nhìn của bot |
| Q | Jett bật cao, Neon ném cầu gây choáng ở hai điểm |
| E | Jett lướt theo hướng di chuyển. Neon bật/tắt chạy nhanh, nhấn chuột phải khi đang chạy trên đất để trượt |
| X | Jett có 5 phi dao, nhấn chuột phải phóng cả loạt. Neon dùng tia điện trong 12 giây, nhả nút bắn để hồi đạn |
| Y | Xem súng trường, súng lục hoặc xoay dao |
| Chuột phải khi cầm dao | Chém mạnh, gây 100 sát thương |
| F | Ném flash |
| Esc hoặc P | Tạm dừng |

Để đổi phím, mở **Cài đặt → Phím tắt** ở sảnh hoặc **P → Phím tắt** trong trận. Chọn thao tác rồi nhấn phím mới, nút chuột giữa hoặc nút chuột 4/5. Hai thao tác sẽ hoán đổi nếu phím mới đã được dùng. Nhấn **Esc** để hủy hoặc **Khôi phục mặc định** để đặt lại toàn bộ.

Trong sảnh, nhấn **Cảng Mây** để xem bản đồ hoặc biểu tượng bánh răng để chỉnh độ nhạy, âm lượng, đồ họa và màu tâm ngắm. Cài đặt và thống kê trận đã hoàn tất được lưu trên trình duyệt nếu trình duyệt cho phép lưu cục bộ.

Trên màn hình cảm ứng, chạm **Vũ khí** cạnh nút tạm dừng để đổi súng. Xoay ngang thiết bị, dùng cần trái để di chuyển, vuốt bên phải để ngắm và nhấn giữ **Bắn**. Nếu chuột không bị khóa, thử bấm lại trong cửa sổ game. Khi trình duyệt chặn khóa chuột, giữ chuột phải và kéo để đổi góc nhìn.

## Operator

Mở **B → Operator** để chọn làm súng chính, sau đó nhấn **1** để rút súng. Lựa chọn được lưu trên trình duyệt, kể cả khi đổi vòng hoặc hồi sinh. Băng có 5 viên và 10 viên dự trữ. Nhắm qua ống ngắm và dừng di chuyển để có độ chính xác cao nhất. Sát thương đầu, thân và chân lần lượt là 255, 150 và 120. Khóa nòng hoạt động trong 1,55 giây giữa hai phát. Giữ chuột phải để tự ngắm lại. Khi dùng **V** để chuyển qua súng lục, nhấn **V** lần nữa sẽ trở lại khẩu chính vừa dùng.

[Operator của TheWalkingMEss](https://sketchfab.com/3d-models/operator-c9c8dc47bb094d9fa5870c50f7e34358) theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Bản trong game dùng 1.633 tam giác, một ảnh WebP 768 × 512, băng đạn và khóa nòng tách rời. [Công cụ chuyển đổi](import-operator.mjs) nhận hai đường dẫn tới GLB và MP3. Nó trích phát súng đầu tiên cùng tiếng kéo khóa nòng từ bản thu được cung cấp. Chạy `bun run test:operator` để kiểm tra trong Chrome và qua kết nối WebRTC.

## Góc cầm và chuyển động

Chọn **Cổ điển** để súng nhún dọc mạnh hơn, **Hiện đại** để giảm nhún dọc khi chạy. Thanh độ nhún chỉnh từ 0–250%, tốc độ nhịp từ 70–145%. Các nhịp bước theo quãng đường thực tế và giảm về 0 khi ngắm. Xem [số đo ở 720p](GAME-FEEL.md#nhịp-súng-khi-chạy).

Từ **Cài đặt** hoặc menu **P**, chọn **Vị trí và chuyển động vũ khí**. Chọn súng hoặc dao để xem trước. Kéo thanh góc nhìn, chỉnh ba trục theo bước 0,5 cm và bật **Thử chạy và lia súng** để tinh chỉnh độ lắc. Các thay đổi được lưu tự động và không làm lệch hướng ngắm. Khi ngắm qua thước súng, vũ khí trở về giữa.

Nhả phím di chuyển để giảm tốc theo ma sát. Bấm hướng ngược lại để hãm nhanh, rồi nhả khi dừng. Độ tản đạn phụ thuộc vào tốc độ thực tế. Nhấn **Y** để xem vũ khí. Bắn, ngắm, nạp đạn hoặc đổi súng sẽ ngắt động tác.

## Flash trong trận

Nhấn **F** để ném theo hướng ngắm. Mỗi vòng có hai quả. Flash nảy khi chạm tường hoặc mặt đất rồi nổ sau khoảng một giây. Trong cả hai chế độ, bạn có thể bị mù bởi quả tự ném nếu nhìn về phía điểm nổ trong phạm vi 21 m. Thời gian mù giảm khi đứng xa hoặc nhìn lệch sang bên.

Quay lưng hoặc nấp sau tường trước khi flash nổ để tránh bị mù. Khói và vách điện cũng che tầm nhìn. Chế độ giảm chớp sáng dùng màn che tối với cùng thời gian hồi phục.

Bot có thể quay lưng né khi thấy quả flash. Độ khó cao hơn khiến bot phản ứng nhanh và thường xuyên hơn. Khi bị choáng, bot có vòng sao trên đầu, bước lùi và ngừng bắn. Màn hình báo số bot bị choáng hoặc né thành công.

Vào **Cài đặt → Hiệu ứng** để giảm rung súng và chớp sáng. Tùy chọn này giữ nguyên quy tắc tính điểm và độ tản đạn.

Xem [phân tích SpikeAtlas, game feel và số đo trước/sau](GAME-FEEL.md).

## Mã nguồn và kiểm thử

Bản dựng có sẵn dữ liệu mô hình đã tối ưu trong `assets/models.json`. Khi thay bốn tệp GLB gốc, chạy `node models.mjs "đường dẫn thư mục GLB"` trước khi đóng gói. Xem tác giả mô hình trong mục Điều khiển.

Cần Bun để đóng gói lại mã nguồn. Trình duyệt Chrome được dùng để kiểm thử tự động bằng Playwright.

```sh
bun install --frozen-lockfile
bun run build
bun run test
bun run test:p2p
```

- `src/main.js` điều khiển sảnh, trận đấu, thiết bị nhập và bộ nhớ trình duyệt.
- `src/mouse.js` xử lý khóa chuột, chuyển động và thống kê F3.
- `src/combat.js` xử lý di chuyển, súng, sát thương, bot và luật đấu.
- `src/arena.js` chứa vật cản, đường đi và bản đồ nhỏ.
- `src/harbor.js` dựng khu phố cảng, `src/models.js` dựng bot. Hình khối và vật liệu dùng chung nằm trong `src/mesh.js` và `src/craft.js`.
- `src/blade.js`, `src/weapons.js` và `src/arms.js` dựng vũ khí, tư thế tay và chuyển động thay đạn.
- `src/flash.js` mô phỏng quỹ đạo, va chạm, góc nhìn và phản xạ né flash của bot.
- `src/impact.js` vẽ vệt đạn, mảnh văng, dấu va chạm và vỏ đạn.
- `src/sound.js` trộn Web Audio với `assets/fire.wav`, một mẫu hiệu ứng gốc tạo bằng Sound, đã cắt im lặng, chuyển mono và giảm dần âm cuối.
- `assets/harbor.png` là tranh sảnh tạo bằng ImageGen tích hợp. Lời nhắc nằm trong `assets/art-direction.txt`.
- `assets/bay.png` và `assets/stone.png` là nền vịnh và vật liệu lát đá tạo bằng ImageGen tích hợp. Xem `assets/port-art.txt` để biết lời nhắc.
- Các giấy phép của Three.js, Barlow Condensed và Be Vietnam Pro được nhúng cuối file HTML.
- Kiểm thử dùng bản phát hành để kiểm tra thao tác ngoại tuyến và bản riêng trong `test-results` để mô phỏng trận đấu. Chỉ chia sẻ **Riftline.html** khi gửi game.
