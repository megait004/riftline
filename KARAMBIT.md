# Prime Karambit trong RIFTLINE

[Video tham khảo do người chơi gửi](https://www.youtube.com/watch?v=1W1q4TjQlB4) · [Bảng 1.794 mốc đo](Karambit-frames.csv) · [Xem hoạt ảnh trong game](Reload.webp)

## Cách đo

Trình phát báo thời lượng 93,701 giây. Mỗi giây lấy 30 mốc trên trình phát, từ 0 đến 59,7667 giây. Từ giây 60, trình phát dừng tải dù đã thử phát tuần tự và thay đổi chất lượng. Không nội suy dữ liệu vào phần thiếu. Mốc đo được đánh số từ 0. Trình duyệt có thể lặp lại một ảnh khi tua nên tổng số mốc không đảm bảo bằng số khung nguồn khác nhau.

Đo trên bản thu nhỏ 240 × 135. Các cột gold mô tả số điểm có màu gần vàng, trọng tâm và hộp bao. Tọa độ bắt đầu từ góc trên trái. Vùng đo loại 38 hàng đầu và 25 cột trái, bộ lọc vàng chỉ dùng x > 65. Màu áo, hiệu ứng và nền cũng có thể lọt vào bộ lọc. Đây là chỉ dấu chuyển động để chọn đoạn cần xem kỹ, không phải dữ liệu xương bàn tay.

Cột delta_rb_k là tổng biến thiên tuyệt đối của kênh đỏ và xanh dương so với mẫu trước, chia 1.000 rồi làm tròn. Giá trị đầu mỗi giây bằng 0 do bắt đầu nhóm đo mới. Hai cột blue_pixels và bright_pixels đếm điểm xanh và điểm sáng. motion_score cộng biến thiên màu với một phần mười biến thiên số điểm vàng đã làm tròn.

## Các đoạn đã kiểm tra trực quan

| Video | Quan sát | Cách dựng lại với GLB do người chơi cung cấp |
| --- | --- | --- |
| 6,6–7,5 s | Tay trái thả lỏng, nắm tay phải nằm thấp, mũi dao hướng lên bên phải | Đổi tư thế nghỉ, thêm nhịp bước và độ nghiêng cổ tay |
| 12,0–12,4 s | Tay trái rời hình, tay phải lật vòng dao để trình mặt bên | Y bắt đầu động tác xem dao |
| 12,4–13,6 s | Mũi dao quay xuống trái và dừng để nhìn mặt lưỡi | Giữ tư thế mở bàn tay trước khi xoay lại |
| 13,7–14,1 s | Cổ tay đảo nhanh, mặt vàng hướng lên | Đảo trục và thu ngón tay |
| 30,23–30,37 s | Cánh tay phải quét mạnh qua tâm. Điểm chuyển động đạt 2.376 tại 30,30 s, một phần do tay áo vàng | Quét ngang khi chém thường, đưa tay ra xa khi chém mạnh |
| 48,03–48,43 s | Đưa cán dao lên, giữ lưỡi gập | Tách phần lưỡi khỏi cán theo các tam giác nối nhau. Đặt bản lề ở chân lưỡi |
| 48,47–48,60 s | Cạnh sáng xuất hiện nhanh. Số điểm sáng tăng từ 192 tại 48,43 s lên 452 tại 48,53 s | Bật lưỡi trong khoảng 0,43–0,57 giây, đồng bộ tiếng khóa và lóe sáng ở 0,53 giây |
| 48,83–49,14 s | Hạ dao, tay trái trở lại | Chuyển về tư thế sẵn sàng sau 1,16 giây. Người chơi có thể ngắt hoạt ảnh để chém sau khi đổi vũ khí |

## Tư thế và chuyển động

[Bàn tay cầm dao](src/knife-hands.js) được dựng riêng với mu tay hướng ra camera và ngón trỏ luồn qua vòng dao. Khi xoay, ba ngón còn lại mở ra rồi khép lại. [Hoạt ảnh](src/blade.js) dùng nội suy theo thời gian và đặt gốc xoay ở tâm vòng của GLB. Bài kiểm tra lấy 257 mẫu dọc chuyển động Y để phát hiện sai lệch giữa tâm vòng và ngón trỏ.

## Âm thanh Gaia

Tiếng nhả đạn của Gaia được phối từ `assets/fire.wav` với xung trầm, tiếng cơ khí và đuôi vang. [Clip Vandal](https://www.youtube.com/watch?v=qHDte4USHHA) được dùng để so sánh mức âm và thời gian suy giảm. [Bộ dựng âm](vandal-shot.mjs) tạo mẫu PCM 48 kHz trước khi đóng gói. Khi bắn, mỗi viên tiêu hao kích hoạt một lần phát. Tiếng hạ gục dùng bộ mẫu riêng.

[Nghe hai phát đơn và một loạt sáu viên](Gaia.wav) · [Nghe âm báo hạ gục](Gaia-7K.wav)
