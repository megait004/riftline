# Gaia Vandal · Phân tích clip 7K

Nguồn là bản MP4 1280 × 720 do người chơi cung cấp. [Chương trình phân tích](analyze-gaia.py) giải mã toàn bộ 1.543 khung ở 60 FPS và âm thanh AAC stereo 44,1 kHz. Số khung bắt đầu từ 0, thời gian theo mốc PTS của video. [Bảng đầy đủ](Gaia-frames.csv) lưu một hàng cho mỗi khung.

Mở [trình xem từng khung](Gaia-review.html) trên máy có video gốc. Dùng phím ← và → để chuyển từng khung. Nút **Loạt 8 viên** nhảy tới khung 1208. Bấm số từ 1 đến 7 để xem lúc HUD báo hạ gục. Hai nút nghe thử dùng tệp WAV đã xử lý.

## Mốc âm thanh

Có 60 lần chớp nòng trong 16 nhóm, mỗi nhóm cách nhóm trước ít nhất 9 khung. Khoảng cách trung bình trong nhóm là 6,09 khung. Chớp nòng thường hiện 4 khung, khoảng 67 ms. Game giữ tốc độ Vandal 9,75 viên/giây đã đối chiếu với bảng súng.

Có một lần hạ lẻ ở giây 2,900 (khung 173). Sau 5,15 giây, HUD bắt đầu lại từ mạng đầu, rồi tăng đến Overkill 2. Bộ mặc định dùng toàn bộ chuỗi sau để không lệch thứ tự.

| Âm | Khung báo hạ | Giây báo hạ | Đoạn lấy âm (giây) |
| --- | ---: | ---: | --- |
| 1 | 482 | 8,050 | 8,1694–9,2894 |
| 2 | 656 | 10,950 | 11,072–12,402 |
| 3 | 891 | 14,867 | 14,981–15,911 |
| 4 | 972 | 16,217 | 16,335–17,645 |
| 5 | 1148 | 19,150 | 19,269–20,271 |
| 6 | 1236 | 20,617 | 20,7303–22,2203 |
| 7 | 1377 | 22,967 | 23,077–24,907 |

[Phát bắn](Gaia.wav) lấy từ giây 6,557–6,947 và chuyển sang PCM 48 kHz. [Bảy âm hạ gục](Gaia-7K.wav) dùng từng đoạn riêng, chuyển sang PCM 24 kHz. Tách kênh giữa và hai bên, giảm xung tiếng súng bằng mặt nạ phổ, làm mờ đuôi và cân mức. Giọng thông báo nghe rõ trong bản thu ở mạng 3 nên đoạn đó ưu tiên tín hiệu hai bên. Bản gốc đã trộn sẵn, vẫn có thể nghe âm nền. Game phát theo sự kiện bắn và xác nhận hạ gục, không cộng độ trễ của video.

## Đường giật trong video

Bảng dưới ghi các số đo tham khảo trước khi đổi Vandal sang [đường giật Skirmish](SKIRMISH.md). Tiếng súng và bảy âm hạ gục vẫn được dùng.

Đo chuyển động nền tại tâm bằng các điểm đặc trưng, theo dõi quang học và phép biến đổi affine bền vững với điểm ngoại lai. Phát hiện thời điểm bắn từ vùng chớp nòng xanh và kiểm tra chéo số đạn. Dùng chênh lệch với trung bình hai khung kề để giảm ảnh hưởng của lia chuột. Lấy trung vị theo thứ tự viên trong loạt và bỏ mẫu có tỷ lệ điểm phù hợp dưới 48% trong 6 khung đầu.

| Viên | Số mẫu | Ngang, px sang phải | Dọc, px hướng lên |
| --- | ---: | ---: | ---: |
| 1 | 16 | 0,289 | 6,899 |
| 2 | 11 | 0,345 | 6,843 |
| 3 | 10 | 0,423 | 7,901 |
| 4 | 9 | 0,615 | 7,665 |
| 5 | 5 | 1,378 | 7,750 |
| 6 | 4 | 1,051 | 9,365 |
| 7 | 3 | 1,951 | 10,209 |
| 8 | 1 | 1,280 | 8,760 |

Loạt dài nhất bắt đầu ở khung 1208 và kết thúc ở 1251 (20,15–20,87 giây). Các giá trị là ước tính xung giật camera đã chịu ảnh hưởng của người chơi kéo tâm. Bản trước quy đổi bằng FOV dọc 72° và nối thêm viên 9 đến 25. Độ tản ngẫu nhiên, hiệu ứng ngồi và ngắm vẫn được áp dụng riêng.

Để đo trọn băng cần clip bắn đủ 25 viên vào tường phẳng, đứng yên, không ghì chuột, không đổi góc hoặc cắt cảnh. Nhiều loạt độc lập giúp tách độ tản khỏi quỹ đạo trung bình.

## Tái tạo dữ liệu

Chạy `uv run analyze-gaia.py "đường dẫn video gốc"` từ thư mục dự án rồi chạy `bun run build`. Bản CSV có các cột thời gian, mức âm dBFS, số điểm ảnh chớp nòng và huy hiệu, độ dịch nền, tỷ lệ khớp, số loạt, số viên và mạng hạ. [Kiểm thử](tests/abilities.mjs) tính lại tám xung đầu từ CSV và so với bảng tham khảo trên.
