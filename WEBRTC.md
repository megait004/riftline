# RIFTLINE · 1v1 qua WebRTC

## Hai cách ghép máy

Hai trình duyệt cần trao đổi mô tả kết nối và những địa chỉ có thể liên lạc được. Theo [MDN về kết nối WebRTC](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Connectivity), ứng dụng tự chọn cách trao đổi thông tin này. Game hỗ trợ cả link tự động và mã sao chép thủ công.

- **Link mời** chứa mã phòng ngẫu nhiên. [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) phục vụ trang game. Khi tạo phòng, `cloud/room.js` dùng [Durable Objects và WebSocket](https://developers.cloudflare.com/durable-objects/examples/websocket-hibernation-server/) để chuyển offer, answer và các ICE candidate giữa đúng hai trình duyệt. Các candidate đến sớm được giữ lại đến khi đã nhận mô tả từ máy kia, theo [quy tắc của addIceCandidate](https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection/addIceCandidate). Khi cả hai kênh dữ liệu mở, mỗi máy đóng WebSocket. Mã Worker không ghi dữ liệu trận đấu vào kho lưu trữ.
- **Ghép bằng mã** đợi thu thập ICE rồi đóng gói mô tả dưới dạng chuỗi bắt đầu bằng `RL1.`. Hai người tự chuyển mã cho nhau. Không có WebSocket ở chế độ này. Chuỗi này là dữ liệu kết nối có thể đọc được. Tránh đăng công khai.

Cả hai chế độ dùng [STUN của Cloudflare](https://developers.cloudflare.com/realtime/turn/) để tìm đường nối trực tiếp. STUN không chuyển tiếp phát bắn hay vị trí. Game không cấu hình TURN. Nếu mạng chặn UDP hoặc NAT không cho phép ghép trực tiếp, thử đổi Wi-Fi hoặc dùng hotspot. Đổi sang mã thủ công chỉ giúp khi bước ghép phòng gặp lỗi. Xem [giải thích về ICE, STUN, NAT và TURN của MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Protocols).

## Dữ liệu trận đấu

Hai trình duyệt mở [RTCDataChannel](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels) với cùng ID và cùng [tùy chọn negotiated](https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection/createDataChannel). Không xin quyền micro hoặc camera.

| Kênh | Cách gửi | Dữ liệu |
| --- | --- | --- |
| `rift-v1` · ID 0 | Tin cậy, đúng thứ tự | Sẵn sàng, tạm dừng, phát bắn, sát thương, flash, hết giờ, ping |
| `positions` · ID 1 | `ordered: false`, `maxRetransmits: 0` | Vòng, tick, vị trí, góc nhìn, tư thế và đồng hồ |

Gói vị trí gồm 9 số Float32, tổng 36 byte. Mỗi chiều gửi tối đa 4.608 byte dữ liệu vị trí mỗi giây ở 128 tick, chưa tính chi phí giao thức. Nếu hàng đợi gửi đạt 1 KiB, game bỏ gói vị trí hiện tại. Bên nhận bỏ tick cũ và gói sai vòng. Cách này tránh phát lại vị trí lỗi thời sau khi mạng chậm. [MDN về bufferedAmount](https://developer.mozilla.org/en-US/docs/Web/API/RTCDataChannel/bufferedAmount) giải thích bộ đếm này chỉ phản ánh hàng đợi của trình duyệt.

## Nhịp mô phỏng và cảm giác ngắm

- Mỗi bước mô phỏng dài 7,8125 ms. Bộ đếm thời gian và requestAnimationFrame dùng chung thời gian tích lũy. Trên màn hình 60 Hz, giữa hai khung hình có thể chạy hơn một bước. Trên màn hình nhanh hơn, camera vẫn lấy góc chuột trước mỗi lần vẽ.
- Máy bạn xử lý di chuyển và giật súng ngay. Vị trí đối thủ được nội suy từ các gói gần nhất, với khoảng đệm mục tiêu 5 tick, xấp xỉ 39 ms.
- Chủ phòng quyết định sát thương và kết quả vòng. Với phát bắn từ người vào phòng, máy chủ phòng kiểm tra va chạm theo vị trí người bắn đã thấy, lùi tối đa 40 tick, tương đương 312,5 ms. Kiểm tra này bao gồm vật cản và tư thế ngồi hoặc nhảy. Mô hình tin cậy giữa bạn bè này không có hệ thống chống gian lận độc lập.
- HUD đo số bước mô phỏng theo thời gian thực và độ trễ khứ hồi của kênh P2P. 128 tick không bảo đảm 128 FPS hoặc 128 lần truyền riêng biệt trên mạng. Trình duyệt có thể gộp gói. Khi luồng chính bị kẹt lâu, game giới hạn phần chạy bù ở 250 ms. Khi chuyển tab, game tạm dừng cho cả hai.

## Kiểm thử và triển khai

`bun run test` kiểm tra đấu bot. `bun run test:p2p` mở hai tiến trình Chrome để thử ghép mã từ file. Có thể kiểm tra phòng thật qua link bằng PowerShell.

```powershell
$env:DUEL_URL = 'https://riftline-duel-7f42.code0411.workers.dev/'
bun tests/duel.mjs
```

Để chạy kiểm thử đầy đủ ở máy phát triển, dùng hai cửa sổ PowerShell. Ở cửa sổ đầu tiên chạy các lệnh sau.

```powershell
bun build.mjs --test
New-Item -ItemType Directory -Path test-results/net -Force
Copy-Item -LiteralPath test-results/simulation.html -Destination test-results/net/index.html
bunx wrangler@4 dev --local --ip 127.0.0.1 --port 8787 --assets test-results/net
```

Ở cửa sổ thứ hai, chạy `bun tests/duel.mjs` với biến DUEL_URL chưa đặt để kiểm tra cả đồng bộ giáp, sát thương hai chiều, đổi vòng, tạm dừng và tái đấu.

Lệnh `bun run deploy` dựng lại bản phát hành rồi dùng Wrangler cập nhật Worker trong `wrangler.jsonc`. Chỉ dùng `dist` làm thư mục tài sản công khai. Bản kiểm thử trong `test-results` có thêm quyền truy cập trạng thái trận đấu để kiểm tra tự động.

Các trang MDN về kết nối, giao thức, DataChannel và ICE ở trên được tra cứu qua [MDN MCP](https://developer.mozilla.org/en-US/mcp) bằng get-doc. get-compat được dùng cho createDataChannel và maxRetransmits.
