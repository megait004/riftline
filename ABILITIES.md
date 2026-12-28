# Kỹ năng trong RIFTLINE

[Chamber](CHAMBER.md) dùng C để đặt bẫy, Q để rút Headhunter, E để đặt neo và dịch chuyển, X để rút Tour De Force. G thu hồi thiết bị đang ngắm.

## Jett và Neon

Bảng kỹ năng trong trận dùng phím đã gán. Chi tiết nằm ở **Điều khiển → Thông số kỹ năng**. Bốn biểu tượng mỗi đặc vụ lấy từ bộ tài nguyên cục bộ của dự án. Các con số bám theo hai tài liệu người chơi gửi tới bản 12.09. Các thay đổi cho Deathmatch được ghi dưới đây.

| Phím mặc định | Jett | Neon |
| --- | --- | --- |
| C | Cloudburst có 2 lượt. Giữ C khi lia để lái khói. Đám khói rộng 3,35 m tính từ tâm và tồn tại 2,5 giây. | Fast Lane dựng hai vách cách nhau 3,5 m trong 4 giây, tan từ phía người tung. |
| Q | Updraft nâng 5 m trong 0,6 giây. Giữ phím nhảy để lượn khi rơi. | Relay Bolt nảy một lần. Tại mỗi điểm va chạm, vùng bán kính 5 m gây choáng 2,5 giây sau 1 giây báo trước. Người tung cũng bị ảnh hưởng. |
| E | Tailwind cần 1 giây chuẩn bị. Nhấn lần hai trong 7,5 giây để lướt theo hướng đi hoặc lao thẳng nếu đứng yên. | High Gear chạy 9,11 m/s. Trên không tốc độ tối đa khi chạy nhanh bằng tốc độ cầm dao. Nhấn chuột phải khi chạy về trước hoặc ngang để trượt. |
| X | Blade Storm có 5 dao. Bắn đơn tối đa 6 dao/giây, hạ địch hồi đủ dao. Phóng cả loạt bằng chuột phải không hồi dao. | Overdrive có 40 điện tích, bắn 20 lần/giây. Cần 10 điện tích để bắt đầu. Mỗi lần hạ khi chiêu còn hiệu lực sẽ làm đầy pin và hồi thời gian 10 giây. |

RIFTLINE dùng quãng lướt 11 m cho Jett và 7 m cho Neon. Choáng làm tốc độ lướt giảm một nửa. Mỗi lượt lướt hoặc trượt cần hai mạng để hồi trong cùng một đời. Neon chạy hết pin sau 16 giây, mất 60 giây để hồi đầy. Không nhận thêm pin khi hạ địch ngoài chiêu cuối. Đạn điện giảm sát thương thân từ 18 ở 20 m xuống 10 ở 42 m, nhân ba khi trúng đầu và nhân 0,85 khi trúng chân. Đạn xuyên nhiều người nhưng dừng ở vật cản. Sát thương dao đơn là 150/50/42, loạt nhiều dao tính 100/50/42. Sát thương lẻ làm tròn xuống.

Trong Deathmatch, hạ đối thủ cộng 3 điểm X. Jett cần 70 điểm, Chamber cần 21 điểm, Neon cần 60. Thời gian chiêu điện tiếp tục trôi sau khi cất. Khi chờ người chơi và trong phòng luyện, có thể thử chiêu cuối ngay. Chủ phòng và máy khách dùng chung ngưỡng điểm cho từng đặc vụ.

## Khói và độ cao

Giữ **C** để lái Cloudburst. Hai người cùng ở trong một quả khói có thể thấy nhau và các vật thể bên trong. Vỏ khói che tầm nhìn theo cả hai chiều nhưng vẫn cho đạn xuyên qua. Tường và thùng vẫn che người như bình thường. Khi hai quả khói chồng lên nhau, mỗi lớp vỏ che tầm nhìn riêng. Minimap và truy vấn tầm nhìn cũng xét vị trí theo từng quả khói.

Để vượt thùng, bấm **E**, chờ sẵn sàng, bấm **Q**, rồi bấm lại **E** khi chân đã cao hơn mặt thùng. Có thể lướt trong lúc đang bay lên. Lướt dưới thấp vẫn va vào thành. Khi rơi từ trên xuống, có thể đứng, nhảy hoặc bước khỏi mặt thùng gỗ và container. Lan can và tường nhà vẫn chặn lối.

## Kiến trúc

- [Cấu hình chung](src/abilities.js) quy định thời gian, bán kính, lượt dùng và sát thương. [Mô phỏng](src/powers.js) cập nhật theo bước 1/128 giây. Máy người chơi bắt đầu động tác ngay, tái sử dụng các hiệu ứng đã cấp phát và chỉ gửi thay đổi hướng khói khi cần.
- [Điều phối trận](src/deathmatch.js) kiểm tra số mạng, lượt dùng, thời gian, loại chiêu và đường bắn. Chủ phòng xác nhận trúng và hạ địch. Gói điều khiển có mã trận, người chơi và lần hồi sinh. Người vào giữa trận nhận bản chụp hiệu ứng còn tồn tại theo từng nhóm tối đa 8 hiệu ứng.
- [Kênh vị trí](src/replication.js) giữ giới hạn dữ liệu chuyển động và nội suy theo số tick. Các gói chuyển động không được xử lý thay cho sự kiện tử vong. [Kênh WebRTC](WEBRTC.md) vẫn chạy riêng cho gameplay. Di chuyển và hình ảnh là mô phỏng cục bộ, nên sai biệt nhỏ vẫn có thể xuất hiện giữa các máy.
- Tham khảo cách tách khâu bắn, kiểm tra trúng và hiệu ứng ở [Epic Shooter Game](https://dev.epicgames.com/documentation/unreal-engine/shooter-game?application_version=4.27), quản lý tài nguyên và phản hồi cục bộ ở [GASDocumentation](https://github.com/tranek/GASDocumentation) và [GASShooter](https://github.com/tranek/GASShooter). [Kisak-Strike](https://github.com/SwagSoftware/Kisak-Strike) và [cs16-client](https://github.com/FWGS/cs16-client) được dùng để tham khảo cách tổ chức dự án. Không nhập mã nguồn hay engine của các dự án đó vào bản web.

## Nguồn đối chiếu

Các mốc chỉnh sửa được đối chiếu với [7.04](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-7-04/), [11.08](https://playvalorant.com/en-US/news/game-updates/valorant-patch-notes-11-08/) và [12.09](https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-12-09/). Thông số bổ sung có ở [Cloudburst](https://wiki.playvalorant.com/en-us/Cloudburst), [Updraft](https://wiki.playvalorant.com/en-us/Updraft), [Tailwind](https://wiki.playvalorant.com/en-us/Tailwind), [Blade Storm](https://wiki.playvalorant.com/en-us/Blade_Storm), [Fast Lane](https://wiki.playvalorant.com/en-us/Fast_Lane), [Relay Bolt](https://wiki.playvalorant.com/en-us/Relay_Bolt), [High Gear](https://wiki.playvalorant.com/en-us/High_Gear) và [Overdrive](https://wiki.playvalorant.com/en-us/Overdrive).

## Đối chiếu video do người chơi cung cấp

[Trình xem](Agents-review.html) ghép video cục bộ với ảnh RIFTLINE chụp ở từng động tác. Chọn Jett hoặc Neon và bấm tên kỹ năng. Dùng ← và → để chuyển một khung video. Game dùng thông số kỹ năng và số lượt ở bảng trên, kể cả khi clip thuộc phiên bản khác hoặc được ghi ở sân tập vô hạn chiêu.

| Mốc | Jett · 1080p60 | Neon · 720p60 |
| --- | --- | --- |
| HUD | 16,10 s · giáp, máu, vạch lượt dùng và đạn | 217,40 s · đồng hồ, thanh pin, kho vũ khí và cảnh báo ít máu |
| C | 2,84 s · đưa tay trái lái khói | 86,96 s · hai tường xanh có chân sáng |
| Q | 14,48 s · bắt chéo tay khi bật cao | 108,46 s · vòng báo trước tại điểm chạm |
| E | 17,65 s · vệt gió hướng ra rìa | 41,73 s · tia điện hai bên khi tăng tốc |
| X | 23,81 s · năm dao quanh tâm ngắm | 133,00 s · tia điện từ hai đầu ngón tay |

Ở 1280 × 720, tâm bốn biểu tượng ở khoảng x = 527, 602, 677, 752 và y = 671. [Kiểm thử](tests/powers.mjs) so sánh các vị trí sau khi quy về độ phân giải này. Mốc phím, số đạn, điểm X, trạng thái lướt và số liệu mạng cập nhật theo trận đấu. Bố cục điện thoại ưu tiên vùng chạm. Minimap dùng hình học Cảng Mây. Màn hình Deathmatch giữ bảng hạng và chọn vũ khí tự do, không có tiền mua đồ.

[Chương trình phân tích](analyze-agents.py) đọc 2.147 khung Jett và 15.314 khung Neon. Mỗi dòng dữ liệu gồm thời điểm trình chiếu, âm lượng, độ thay đổi độ sáng so với khung trước, số điểm ảnh xanh và điểm ảnh trắng tại bốn ô kỹ năng sau khi thu về 320 × 180. Các phép đếm có thể bao gồm cảnh nền khi HUD bị ẩn hoặc video cắt sang người dẫn.

Sáu âm Jett được cắt ở 2,696–3,535 s, 14,382–15,348 s, 17,459–17,984 s, 22,527–23,816 s, 25,176–25,469 s và 33,245–33,938 s. Các tệp WAV mono 24 kHz dùng cho người điều khiển Jett. Các máy khác giữ hiệu ứng báo chiêu theo sự kiện WebRTC. Đoạn hướng dẫn Neon có giọng bình luận nên dùng âm có sẵn của RIFTLINE.

Để tạo lại, đặt hai MP4 cạnh README. Chạy `uv run analyze-agents.py` để xuất các WAV và hai bảng trong `test-results`. Chạy `bun build.mjs --test` rồi `bun tests/hud-review.mjs` để chụp các ảnh so sánh. Chỉ game được nhúng vào Worker. Video, dữ liệu từng khung và ảnh so sánh nằm trên máy.
