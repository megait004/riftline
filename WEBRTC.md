# RIFTLINE · Deathmatch WebRTC

## Phòng

[Cloudflare Worker](cloud/room.js) dùng Durable Object để ghép phòng và chuyển SDP/ICE. WebSocket giữ danh sách thành viên trong thời gian phòng còn mở để có thể mời thêm người và xử lý rời phòng. Các gói gameplay chỉ đi qua WebRTC DataChannel. Không có máy chủ mô phỏng trận đấu.

Phòng riêng có link duy nhất. Ghép nhanh chọn một phòng công khai còn chỗ. Mỗi người kết nối trực tiếp tới tối đa 7 người khác. Khi hai khách chưa có kênh trực tiếp, ảnh chụp trạng thái từ chủ phòng vẫn chứa vị trí của cả phòng. Nếu không thể kết nối WebRTC với chủ phòng, game sẽ báo lỗi. Dự án dùng STUN và không cấu hình TURN. Một số mạng có NAT hoặc tường lửa nghiêm ngặt có thể không chơi được. Kết nối P2P có thể tiết lộ IP giữa các trình duyệt.

## Thoại

[Thoại](src/voice.js) là kênh audio riêng, không đi qua kênh game. Mỗi cặp người chơi có một `RTCPeerConnection` chỉ audio; bên có `id` nhỏ hơn gửi offer, giống cách ghép kênh game. Tín hiệu dùng chung WebSocket của Durable Object với hai loại tin `voice-description` và `voice-ice`, còn âm thanh đi thẳng P2P và không qua máy chủ.

Chỉ người bấm **MIC** mới vào cuộc gọi: ai bật thì vừa nói vừa nghe những người cùng bật. Tắt tiếng bằng cách bấm lại nút (track bị `enabled = false`, không phải thương lượng lại). Micro cần quyền của trình duyệt và trang chạy trên HTTPS hoặc `localhost`; `_headers` của bản dựng đặt `Permissions-Policy: microphone=(self)`. Vẫn chỉ dùng STUN nên mạng NAT chặt có thể không nghe được.

```js
window.riftline.voice.enable()   // → Promise<boolean>: xin quyền micro rồi nối tới các peer
window.riftline.voice.muted      // bật/tắt tiếng
window.riftline.voice.peers      // số kết nối thoại ở trạng thái connected
window.riftline.voice.remote     // số luồng audio nhận được còn sống
```

## Mô phỏng và độ trễ

- [Vòng lặp](src/main.js) tích lũy thời gian, chạy bước cố định 1/128 giây, tách nhịp vẽ khỏi nhịp mô phỏng. Khi game mở menu, mô phỏng vẫn chạy. Giữ tab chủ phòng hoạt động để hạn chế trình duyệt làm chậm bộ định thời.
- [Kênh positions](src/peer.js) có `ordered: false` và `maxRetransmits: 0`. Mỗi tick đang đấu gửi trạng thái tới các kết nối sẵn sàng. Khi hàng đợi vượt ngưỡng, bỏ qua lần gửi thay vì làm dài hàng đợi.
- [Bộ nhận](src/replication.js) kiểm tra số tick, mã trận và lần hồi sinh. Ưu tiên vị trí trực tiếp. Sau 12 tick không nhận gói trực tiếp từ khách khác, tạm dùng dữ liệu chủ phòng. Nội suy đối thủ theo nhịp nhận, không trễ góc nhìn của người chơi để chờ mạng.
- Kênh tin cậy chuyển thao tác và sự kiện. [Chủ phòng](src/deathmatch.js) tính đường đạn, kiểm tra vật cản, sát thương, hồi sinh, bộ hồi máu và điểm. Khi xử lý phát bắn của khách, có thể tra lịch sử đối thủ tối đa 40 tick trong cùng một mạng sống. Đây là mô hình tin cậy chủ phòng, không phải hệ thống chống gian lận máy chủ.
- 128 tick là mục tiêu mô phỏng. RTT còn phụ thuộc mạng, hàng đợi và lịch chạy trình duyệt. Dùng `copy(devMode())` để xem số liệu thật. RTT hiển thị lấy kết nối chậm nhất của máy hiện tại. Đo input kết thúc ở thời điểm gửi lệnh WebGL.

## Kiểm thử

Dựng trang kiểm thử và chạy Worker cục bộ bằng PowerShell.

```powershell
bun build.mjs --test
New-Item -ItemType Directory -Path test-results/net -Force
Copy-Item test-results/simulation.html test-results/net/index.html
bunx wrangler@4 dev --local --ip 127.0.0.1 --port 8793 --assets test-results/net
```

Ở cửa sổ khác, chạy `bun run test:p2p` và `bun tests/online.mjs --quick`. Bài kiểm tra mở ba trình duyệt độc lập. Kiểm thử trực tuyến với biến môi trường `DUEL_URL` dùng phòng riêng và chỉ truy cập giao diện công khai. Tệp trong `test-results` có móc kiểm thử. Chỉ phát hành thư mục `dist` qua `bun run deploy`.

Kiểm tra giới hạn phòng cục bộ bằng `bun tests/room-capacity.mjs` khi Wrangler đang chạy. Bài thử tạo tám đầu WebRTC trong cùng trình duyệt, kiểm tra 28 đường truyền và lượt vào thứ chín. Bài này đo kết nối, không đo FPS của tám cửa sổ 3D.
