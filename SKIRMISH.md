# Đối chiếu Valofy Skirmish với RIFTLINE

[Biểu đồ tương tác](Vandal-review.html) và [50 mẫu bắn](Vandal-spray.csv) ghi lại hai loạt Vandal từ game chạy trong Chrome. Kéo thanh trượt để xem từng viên hoặc bấm **Phát loạt bắn**. Mỗi hàng chứa thời điểm theo tick 128 Hz, độ giật dọc và ngang sau phát bắn, cùng bán góc tản tại thời điểm viên đạn rời nòng. Đường giật mô tả hướng camera. Vị trí vết đạn còn phụ thuộc hai số ngẫu nhiên được lấy riêng cho từng viên.

## Cách đối chiếu

Đọc các mô-đun JavaScript trong phiên Valofy mà người chơi cung cấp, dùng webcrack 2.16.0 ở chế độ mở định dạng tĩnh. Với các đoạn bị cắt, dùng tệp JS công khai đúng tên và đối chiếu phần đầu với bản ghi. Không cần WebAssembly cho đường tính này. Các tên tệp dưới đây nhận diện phiên bản đã phân tích. Dòng được đếm trên bản mở định dạng cục bộ.

| Mô-đun | Chi tiết đã kiểm tra |
| --- | --- |
| `skirmishRenderer-C1qb6YNl.js` | Dòng 305–351, 374 và 497–520. Camera ngang 103° và quy đổi theo tỷ lệ màn hình. |
| `aimSensitivity-Bw2_uoY3.js` và `adsState-C1LJWOtH.js` | 0,07° cho mỗi đơn vị chuột ở độ nhạy 1. Tỷ lệ góc khi ngắm và tốc độ xoay thay đổi theo tiến trình ngắm. |
| `SkirmishEngine-DBEQHiUQ.js` | Dòng 36–67, 778–798, 1340–1345 và 1597–1634. Chuyển động liên quan đến vận tốc xoay, quãng đường và nhịp chạm chân. |
| `adsController-BuYmTX7o.js` | Đỉnh giật của hình súng sau 26 ms, kết thúc ở 130 ms. Hệ số lùi 0,055, ngóc 3,5°, nghiêng 1,2°, chớp nòng 70 ms. |
| `skirmishConstants-BvEkFxBP.js` | Giá trị cho Vandal, nhịp bước 3,4 m, mốc tiếp đất đầu tiên 0,35 m. |
| `clutchBody-3MNdlRaQ.js` | Dòng 2963–2991, 3872–4018, 5040–5058 và 5167–5243. Chế độ ngắm, đường giật, hồi tâm, độ tản và nhịp bắn. |
| `arena2Session-DNPshHs1.js` | Dòng 1557–1609, 1635–1664 và 2377–2406. Tính đường đạn theo tâm và độ tản hiện tại trước khi cộng xung giật. |

## Cảm giác bắn

- **Camera.** Ở tỷ lệ 16:9, FOV ngang 103° cho FOV dọc khoảng 70,53°. Vandal ngắm 1,25× có góc ngang 82,4°. Thu vào 150 ms, mở ra 100 ms. Đổi hướng giữa chừng giữ liên tục góc nhìn. Với màn hình dọc, RIFTLINE giới hạn góc dọc ở 103°.
- **Chuột.** Nhập trực tiếp độ nhạy Valofy ở Cài đặt. Khi kéo ngược chiều giật, chuyển động chuột triệt phần giật chưa hồi và phần dư xoay hướng cơ bản. Nhả chuột sau khi ghì đủ sẽ không kéo tâm xuống thêm. Độ nhạy đã lưu trước đây được giữ theo góc quay thực.
- **Hình súng.** Chọn **Cài đặt → Vị trí và chuyển động vũ khí → Vandal → Ember, Carbon hoặc Gaia**. Carbon là mô hình 3D dựng riêng từ hình tham chiếu trong phiên người chơi. Skirmish vẽ súng dạng lớp ảnh trong đường hiển thị đã khảo sát. RIFTLINE áp chuyển động tương ứng lên súng 3D, vẫn cho phép thay đổi vị trí, góc nhìn vũ khí và chọn kiểu nhịp bước. Cả ba mẫu dùng chung hiệu ứng âm thanh Gaia và thông số bắn.
- **Độ giật.** Tám xung đầu tính theo độ là 0,60 / 0,22 / 0,40 / 0,65 / 0,65 / 0,78 / 0,74 / 0,45. Mỗi xung sau tăng 0,02° tới trần 4,6° khi đứng. Lệch ngang bắt đầu từ xung thứ 6, tăng đến 1,6° ở xung thứ 12, giữ bốn viên rồi đảo hướng trong ba viên. Ngắm giảm mỗi xung còn 70%. Chạy tăng giật dọc tới 1,8 lần.
- **Hồi tâm.** Sau một khoảng cách giữa hai phát bắn, phần giật còn dư giảm theo hàm mũ với hằng số thời gian 100 ms và độ bù 0,05°. Mốc 380 ms đặt lại chỉ số loạt và độ tản. Hai đồng hồ có thể kết thúc khác thời điểm.
- **Độ tản.** Ba viên đầu khi đứng có bán góc tản 0,25°. Từ viên thứ tư tăng 0,35° mỗi viên, phần tăng tối đa 3°. Khi ngắm, bán góc đứng của viên đầu còn 0,1575°. Sai số di chuyển tăng trong 60 ms sau khi qua ngưỡng 27,5% tốc độ chạy. Vẫn áp dụng riêng quy tắc nhảy, trượt và choáng trong RIFTLINE.
- **Các súng khác.** Operator dùng xung camera 3,75° rồi hồi trong khoảng 83 ms. Sheriff giữ đường giật Old West từ video đã cung cấp. Bảng Skirmish này chỉ liệt kê Vandal, Phantom và Ghost. Không gán thông số Ghost cho Sheriff.
- **Mạng.** Giữ mô phỏng 128 Hz. Gói chuyển động biểu diễn góc camera đã tính giật. Chỉ gửi thông tin ngoại hình khi vào phòng hoặc thay đổi. Host giữ kiểm tra tốc độ bắn và sát thương như trước.

## Kiểm tra

Chạy `bun run test:guns` để ghi lại `test-results/skirmish-25.csv`. [Bài kiểm tra](tests/skirmish.mjs) đối chiếu 50 xung với bảng đích độc lập, đo độ tản, thử ngắm giữa chừng và hai trường hợp ghì chuột. Chạy `copy(devMode().gunplay)` sau khi chơi để lấy góc camera, số viên trong loạt, độ tản phát gần nhất và phần giật còn lại. Các phép so sánh này kiểm tra bản triển khai RIFTLINE với các thông số đã đọc. Không có bản ghi đầu vào khớp từng khung từ hai game để chứng nhận trùng khít hình ảnh.
