# Prompt làm FPS Deathmatch online bằng Three.js

Hãy làm một game FPS góc nhìn thứ nhất chạy trong trình duyệt. Chỉ có Deathmatch online cho 2–8 người thật. Tôi ưu tiên thời gian phản hồi chuột và cảm giác bắn. Các mục dưới đây là yêu cầu thiết kế và kiểm thử.

## 1. Kết nối và nhịp mô phỏng

- Chỉ dùng WebRTC DataChannel để truyền gameplay. Cloudflare dùng cho ghép phòng và trao đổi SDP/ICE. Không chuyển dữ liệu gameplay sang WebSocket. Cho phép vào nhanh và mời bằng link riêng. Khi chỉ có một người, cho khởi động trên bản đồ trống và chờ người thật.
- Mô phỏng cố định 128 tick/s, mỗi bước 7,8125 ms. Render theo tần số màn hình. Gửi trạng thái vị trí mỗi tick khi kết nối ổn định. Gắn số thứ tự, mã trận và mã lần hồi sinh để bỏ dữ liệu cũ.
- Vị trí đi qua kênh không đảm bảo thứ tự, không gửi lại gói đã mất. Khi nghẽn, ưu tiên trạng thái mới. Dùng kênh tin cậy cho phát bắn, đổi súng, điểm, hồi sinh và kết quả trận.
- Máy chơi xử lý chuyển động và hiệu ứng nòng súng ngay. Chủ phòng kiểm tra giao điểm đường đạn, góc che, nhịp bắn và sát thương. Giữ lịch sử vị trí ngắn để đối chiếu mục tiêu tại thời điểm người bắn quan sát. Giới hạn khoảng truy ngược. Nội suy chuyển động đối thủ với bộ đệm ngắn.

## 2. Chuột và di chuyển

- Dùng Pointer Lock và raw input khi khả dụng. Cộng đủ delta đúng một lần. Cập nhật góc nhìn trước khi render và ngay trước khi bắn. Chỉ làm mượt tay và súng. Không lọc trễ chuyển động camera.
- Di chuyển theo vận tốc, gia tốc và ma sát. Bấm ngược để hãm nhanh. Giới hạn tốc độ chéo. Dựa độ tản đạn vào vận tốc thực tế.
- Cho gán lại phím, gồm Alt trái, Alt phải và các nút chuột phụ. Hỗ trợ nhảy bằng Space và cuộn lên hoặc xuống. Nhớ lệnh nhảy khoảng 90 ms trước lúc chạm đất. Không để một lần cuộn đồng thời đổi súng.

## 3. Cảm giác bắn

- Dùng hitscan theo camera, phân biệt đầu, thân, chân và vật cản. Tách rung súng khỏi hướng tia bắn. Giữ tốc độ bắn nhất quán khi FPS thay đổi.
- Khi bóp cò, phản hồi ngay bằng âm thanh, giật súng, chớp nòng và vệt đạn. Chỉ hiện xác nhận trúng hoặc hạ gục sau khi chủ phòng xác nhận. Tránh dừng hình, làm chậm cả trận hoặc tự ý sửa tâm ngắm.
- Chỉnh riêng FOV vũ khí, vị trí ba trục, độ lắc theo chuột, độ nhún và tốc độ nhịp. Khi ngắm hoàn toàn, đưa súng về giữa và bỏ nhún.

## 4. Thông tin chiến đấu

- Báo hướng trúng đạn ở mép màn hình, có chế độ giảm chớp sáng. Viền đối thủ phải bị tường che. Giữ vùng giữa màn hình thoáng.
- Dùng B chọn súng chính. Phím 1 rút súng chính đã chọn, 2 rút súng lục, 3 rút dao. Tab hiện bảng điểm. Mở menu cá nhân không dừng đồng hồ của người khác.

## 5. Luật chơi công bằng

- 40 mạng hoặc 9 phút. Hồi sinh sau 1,5 giây, ưu tiên nơi xa và khuất đối thủ. Bảo vệ hồi sinh ngắn, mất khi di chuyển hoặc bắn.
- Tất cả người chơi dùng cùng quy tắc sát thương. Không thêm bot, ưu tiên người bắn theo thứ hạng hay cơ chế giữ máu bí mật. Báo rõ nếu chủ phòng rời trận hoặc không thể thiết lập P2P.

## 6. Bằng chứng nghiệm thu

- Chạy ít nhất ba trình duyệt độc lập. Kiểm tra cả chủ phòng bắn khách và hai khách bắn nhau, vào giữa trận, hồi sinh, thoát phòng, hết giờ và mất kết nối.
- Cung cấp hàm `copy(devMode())`. Báo FPS, tick/s, RTT, khoảng cách giữa các trạng thái, hàng đợi gửi, p50/p95/p99 của thời gian khung hình và từ sự kiện chuột đến gửi lệnh WebGL. Tách riêng kết quả cùng máy và qua Internet.
- Kiểm tra ở 60, 120 và 144 Hz, lúc quay nhanh, bắn liên tục, lần đầu đổi súng và dùng chiêu. Chuẩn bị shader sớm, dùng lại bộ nhớ cho hiệu ứng và hạ độ phân giải khi GPU quá tải. Nêu rõ đâu là số đã đo, đâu là mục tiêu chưa kiểm chứng. Đừng suy ra ping hay thời gian từ chuột đến màn hình từ số tick.
