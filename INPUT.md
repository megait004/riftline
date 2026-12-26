# RIFTLINE · Chuột và độ trễ khi chơi FPS trên trình duyệt

## Tự kiểm tra trong trận

Vào **Cài đặt → Chuột → Raw Input · Ưu tiên**, chơi bằng chuột trên máy tính rồi nhấn **F3**. Rê nhanh qua lại vài lần. Bảng cập nhật hai lần mỗi giây.

| Chỉ số | Cách đọc |
| --- | --- |
| RAW | Trình duyệt đã đọc tùy chọn `unadjustedMovement` và chấp nhận yêu cầu khóa chuột. |
| LOCK | Khóa chuột thông thường hoặc trình duyệt cũ chưa xác nhận được chế độ raw. |
| pointerrawupdate | Trò chơi nhận chuyển động qua Pointer Events ngay khi trình duyệt cung cấp. |
| mousemove | Luồng tương thích. Vẫn dùng được raw input nếu dòng trên ghi RAW. |
| FPS | Số khung hình game gửi đi trong một giây, ước tính từ khoảng đo gần nhất. |
| TICK | Số bước mô phỏng mỗi giây, mục tiêu 128. Khoảng đo ngắn có thể dao động một vài tick. |
| p50 / p95 | Thời gian từ sự kiện chuột mới nhất của mỗi khung có chuyển động đến sau hai lệnh render cảnh và vũ khí. Giữ tối đa 180 khung có chuyển động. 95% mẫu ở mức p95 hoặc thấp hơn. |

**Giới hạn phép đo.** Bảng đo thời gian ở phía trình duyệt đến lúc gửi lệnh vẽ. Độ trễ của cảm biến, hàng đợi GPU, ghép lớp và quét màn hình chưa được đo. Ping là số riêng của kết nối P2P. Để so sánh trên máy của bạn, giữ nguyên bản đồ, độ phân giải và độ nhạy. Thử lại ở mức đồ họa thấp nếu p95 cao. Nhấn F3 lần nữa để tắt.

## Đường đi của một lần vẩy chuột

1. [Bộ xử lý chuột](src/mouse.js) xin khóa con trỏ khi vào hoặc tiếp tục trận. Tùy chọn [unadjustedMovement](https://developer.mozilla.org/en-US/docs/Web/API/Element/requestPointerLock) cho phép bỏ gia tốc chuột của hệ điều hành. Lỗi không hỗ trợ sẽ dẫn đến một lần thử khóa thường. Khi quyền bị chặn, có thể kéo để xoay. Xem [MDN về tương thích và cách thử lại](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API) và [hướng dẫn của web.dev cho FPS](https://web.dev/articles/disable-mouse-acceleration).
2. [pointerrawupdate](https://developer.mozilla.org/en-US/docs/Web/API/Element/pointerrawupdate_event) có thể đến sớm hơn luồng thông thường, kể cả nhiều lần trong một khung hình. Cộng các delta trong một lô một lần. Sau khi nhận luồng này, bỏ qua mousemove tương ứng. Không vẽ, phát mạng hay sửa DOM trong từng sự kiện. Xem [quy tắc thứ tự và gộp sự kiện của W3C](https://www.w3.org/TR/pointerevents/#the-pointerrawupdate-event).
3. [Match.look](src/combat.js) cộng góc trực tiếp. Ở độ nhạy 100% khi chưa ngắm, mỗi đơn vị di chuyển tương ứng 0,0022 radian. Không nhân delta chuột với thời gian khung. Chuyển động lắc súng chỉ áp dụng cho mô hình. Đơn vị [movementX](https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent/movementX) có thể thay đổi theo hệ điều hành và trình duyệt.
4. [Vòng lặp chính](src/main.js) lấy góc mới trước khi vẽ và trước phát bắn đầu tiên. Vật lý chạy bước cố định 7,8125 ms. Hai điểm gọi cập nhật dùng chung bộ tích lũy thời gian. Camera cục bộ không phải chờ gói mạng. [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) thường chạy theo màn hình, do đó 128 tick không đảm bảo 128 FPS.
5. [Bản đồ](src/harbor.js) bỏ nhóm trống sau khi gộp hình học, giữ cố định ma trận của công trình và cây cối. [Minimap](src/arena.js) tái sử dụng nền. HUD chỉ ghi lại một số thuộc tính khi có thay đổi. Tránh công việc lặp kéo dài trên luồng giao diện theo [khuyến nghị về input delay](https://web.dev/articles/optimize-input-delay). Cảnh WebGL và HUD chồng nhau, nên giữ chế độ đồng bộ mặc định để tránh [rủi ro nhấp nháy khi xóa canvas](https://developer.chrome.com/blog/desynchronized/).

## Đối chiếu với game web

Dùng `curl.exe` lấy trang công khai, xem `bunx webcrack --help`, tách và đọc phần JavaScript tải game. Dùng WABT với `wasm-objdump` và `wasm2wat` cho các mô-đun WebAssembly hợp lệ. Những kết luận dưới đây chỉ áp dụng cho bản đã kiểm tra.

- [Krunker](https://krunker.io/) tải [mô-đun khởi động](https://krunker.io/static/index-BR9WVCG7.js) rồi đến [bộ nạp P2UQp](https://krunker.io/pkg/loader-P2UQp.mjs). Khi khóa chuột, bộ nạp đọc chuyển động tương đối trên hai trục, có nhánh tích lũy vị trí từ delta và nhánh lập lịch qua requestAnimationFrame. WABT đọc được [mô-đun của bộ nạp](https://krunker.io/pkg/loader-P2UQp.wasm) với 556 thân hàm. Các nhánh của bộ nạp chưa cho biết cấu hình raw, độ trễ hay tick thực của một trận.
- [Deadshot](https://deadshot.io/) kiểm tra hỗ trợ WebAssembly SIMD và giải nén trước khi chọn gói tải. WABT xác nhận đoạn thử tạo vector byte rồi đếm bit qua i8x16.popcnt. Tệp nhị phân của gói đã xem không có chữ ký mô-đun Wasm trực tiếp. Webcrack định dạng được mã khởi tạo. Chưa xác định được vòng lặp chuột, không suy diễn cách họ xử lý ngắm từ đoạn kiểm tra SIMD.

Không đưa mã, bản tải hay tài nguyên của hai game vào bản phát hành.

## Kiểm thử

Chạy `bun run test` với Chrome. [Bài thử chuột](tests/input.mjs) đối chiếu tổng chuyển động với góc camera, phát một lô sự kiện rồi bắn ngay trong cùng lượt JavaScript, mô phỏng trình duyệt từ chối raw và thử lại với tùy chọn chuột thường. Trong lần chạy cục bộ 1280 × 720 trên Windows, 112 sự kiện với tổng ngang 410 cho góc −0,902 radian. Bảng F3 ghi 118 FPS, 128 tick, p50 10,0 ms, p95 14,6 ms. Đây là mẫu tự động bằng Playwright, phụ thuộc tải máy.

Trong cảnh thử lúc xuất phát, số nút Three.js của cảnh chính từ 1.128 xuống 268 sau khi bỏ nhóm trống. Hai lần lấy mẫu ngắn cùng kích thước cho trung vị thời gian chạy hàm render lần lượt 3,3 và 2,3 ms. Chưa đủ dữ kiện để khẳng định mức tăng FPS cố định. [Thử nhịp bắn](tests/feedback.mjs) cho viên thứ 25 ở mốc 2.500 ms tại 30, 60, 90, 120, 144 và 240 FPS mô phỏng.

Khi mở [bản công khai](https://riftline-duel-7f42.code0411.workers.dev/) bằng Chrome 1280 × 720, cùng kịch bản nhận 112 sự kiện, báo RAW · pointerrawupdate, 95 FPS và 128 tick. p50 là 9,8 ms và p95 là 17,6 ms. Ở lượt kiểm tra 1v1 riêng, cả hai trình duyệt trên cùng máy đều ghi 128 tick và đóng WebSocket ghép phòng sau khi kênh WebRTC được thiết lập. Bài thử này chưa đo đường truyền giữa hai mạng Internet khác nhau.

## Những đoạn video được dùng để chỉnh hình

| Mốc trong tệp mẫu | Thay đổi trong game |
| --- | --- |
| 00:04–00:05 | Đặt đầu nòng thấp hơn tâm ngắm, rút ngắn chớp sáng, thêm dấu xác nhận hạ gục. |
| 00:07–00:08 | Nghiêng thân súng sang phải, đưa băng đạn từ dưới lên, thả bàn tay trái sau thao tác. Đoạn mẫu có cắt cảnh nên thời lượng nạp đạn vẫn theo nhịp của RIFTLINE. |
| 00:14–00:15 | Vòm cao, ánh sáng ấm ở phía ngoài và bóng mát trong lối đi. Bậc thang thay đổi độ cao người chơi và bot. |
| 01:52 và 02:58 | Xoay dao quanh vòng ở ngón trỏ, mở bàn tay trái, thêm nhịp tay khi di chuyển. |
| 04:17–04:30 | Đổi bảng màu súng, thêm chi tiết vàng, cổ tay có dấu X và quầng sáng khi hạ gục. |

Tệp có khoảng 5 phút 02 giây hình ảnh. Phần âm thanh kéo dài đến khoảng 16 phút 42 giây. [Bản xem trước](Reload.webp) được kết xuất từ game.
