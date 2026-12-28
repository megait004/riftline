# Chamber trong RIFTLINE

Chọn **Chamber** ở sảnh rồi vào phòng luyện để thử ngay cả bốn chiêu. Trong Deathmatch, mỗi mạng cho 3 điểm. Cần 21 điểm (7 mạng) để rút Tour De Force lần đầu. Điểm chưa dùng được giữ qua hồi sinh.

| Phím mặc định | Kỹ năng | Cách dùng |
| --- | --- | --- |
| C | Trademark | Ngắm mặt đất cách tối đa 12 m. Bấm bắn để đặt. Sau 2 giây, bẫy phát hiện đối thủ trong 10 m và cần 0,9 giây theo dõi liên tục. Nấp sau vật cản hoặc dùng khói để cắt tầm nhìn. |
| Q | Headhunter | Súng lục riêng có 8 viên, hồi 1 viên mỗi 9 giây. Giữ chuột phải ngắm 1,5× qua vòng ngắm hologram màu cam. Tối đa 4 phát/giây. Sát thương đầu, thân và chân lần lượt là 159, 55 và 46. |
| E | Rendezvous | Bấm bắn để đặt neo trong 8,5 m. Đứng trên mặt đất trong vòng 18 m rồi nhấn E lần nữa để trở về. Có thể ở độ cao khác. Sau khi tới nơi, phải chờ 1,2 giây để dùng lại vũ khí thường. Có thể rút Q sớm. |
| X | Tour De Force | Súng ngắm có 5 viên, bắn 0,9 phát/giây. Giữ chuột phải và nhấn Z để đổi 2,5× hoặc 5×. Sát thương đầu, thân và chân lần lượt là 255, 150 và 127. Hạ đối thủ tạo vùng làm chậm tại nơi họ ngã. |
| G | Thu hồi | Nhìn hoặc đứng gần bẫy/neo của mình rồi nhấn G. Có thể đổi phím trong cài đặt. |

Chuột phải hủy đặt thiết bị. Đổi về **1**, **2** hoặc **3** để cất súng kỹ năng. Khi rút lại trong cùng một mạng, số đạn còn lại được giữ riêng. Hai súng này không chiếm ô súng chính hoặc súng phụ.

## Luật Deathmatch

- Đối thủ có thể phá bẫy 20 HP và neo 50 HP. Chủ thiết bị không thể tự bắn hỏng. Thu hồi chủ động mất 30 giây để sẵn sàng lại, hoặc tiếp tục thời gian hồi còn lại của neo.
- Bẫy kích hoạt hoặc bị phá hồi sau 46 giây. Dịch chuyển hoặc phá neo bắt đầu hồi 51 giây. Khi chủ thiết bị bị hạ, thiết bị được dọn khỏi bản đồ.
- Vùng từ bẫy và súng ngắm có bán kính 6 m, kéo dài 4 giây và giảm 50% tốc độ, kể cả người tạo vùng. Hai vùng chồng nhau không nhân đôi mức giảm.
- Chủ phòng xử lý đặt, phá, thu hồi, dịch chuyển, nhận diện mục tiêu, kiểm tra đạn và nhịp bắn. Sự kiện kỹ năng đi qua kênh WebRTC tin cậy. Người vào muộn nhận thiết bị và vùng còn hiệu lực. Gói vị trí vẫn dùng nhịp mô phỏng 128 Hz.

## Dữ liệu và cách dựng lại

Chạy `bun import-chamber.mjs` cạnh ba GLB để tạo `assets/chamber.json`. Lưới đã được giảm số tam giác, chỉnh tư thế và đóng gói vật liệu. Chạy `bun chamber-art.mjs` để dựng ảnh chọn nhân vật và biểu tượng kỹ năng, sau đó `bun run build`. Trình duyệt dùng tài nguyên đã đóng gói. Biểu tượng được vẽ riêng, âm thanh dùng thư viện hiệu ứng sẵn có của RIFTLINE.

| Tác phẩm và tác giả | Giấy phép ghi trong GLB | Tam giác sau tối ưu |
| --- | --- | ---: |
| [Chamber Valorant 3D Model](https://sketchfab.com/3d-models/chamber-valorant-3d-model-56653a38debc43b0a80f20c4385cdd1a) · Jordan Stasak | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 5.140 |
| [Chamber Pistol](https://sketchfab.com/3d-models/chamber-pistol-20a893765c794226aef4545c07166910) · shockkolat | [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) · chỉ dùng phi thương mại | 2.773 |
| [Valorant Chamber Tour De Force Sniper](https://sketchfab.com/3d-models/valorant-chamber-tour-de-force-sniper-7f1d8772d1434ec9a2d97e5dc2448b57) · EmySuzuki | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 3.712 |

Tham khảo [trang đặc vụ và video của Riot](https://playvalorant.com/en-us/agents/chamber/), [Trademark](https://wiki.playvalorant.com/en-us/Trademark), [Headhunter](https://wiki.playvalorant.com/en-us/Headhunter), [Rendezvous](https://wiki.playvalorant.com/en-us/Rendezvous), [Tour De Force](https://wiki.playvalorant.com/en-us/Tour_De_Force) và [bảng Team Deathmatch](https://wiki.playvalorant.com/en-us/Team_Deathmatch). Các giá trị trên mô tả bản RIFTLINE dùng luật hồi chiêu theo thời gian, không có kinh tế mua kỹ năng.

## Kiểm thử

Chạy `bun run test:chamber` để kiểm tra mô phỏng cục bộ. Chạy `bun run test:chamber:p2p` với Worker thử nghiệm có fixture tại `http://127.0.0.1:8793/` để kiểm tra ba trình duyệt. Đặt biến môi trường `DUEL_URL` để kiểm tra phòng riêng qua giao diện công khai mà không dùng fixture.
