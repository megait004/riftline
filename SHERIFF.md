# Sheriff · Neo Frontier Old West

Nhấn **2** để rút Sheriff, **R** để nạp lại và **Y** để xoay súng. Bấm bắn khi đang xem sẽ ngắt ngay động tác và âm thanh. Nếu đổi súng khi đang nạp, số đạn giữ nguyên. Muốn dùng lại kiểu dáng Arcane, vào **Cài đặt → Vị trí và chuyển động vũ khí → Sheriff → Kiểu Sheriff**. Các kiểu dùng chung thông số bắn, âm thanh và thời điểm sẵn sàng.

Có thể đổi giữa **Solstice**, **Old West** và **Arcane** ngay bên dưới thẻ súng trong menu **B**. Tất cả đều hỗ trợ Y khi súng đang rút. Ở chế độ giảm hiệu ứng vẫn có động tác xoay chậm. Hoạt ảnh ổ đạn dùng kiểu lật ngang cho Solstice và Old West, kiểu mở gập cho Arcane.

Ở chế độ đầy đủ, Y xoay 5 vòng thuận, 6 vòng ngược và 8 vòng thuận. Động tác và âm xoay chạy ở 1,25× nên đoạn 8,55 giây còn 6,84 giây và âm cao hơn. Chế độ giảm hiệu ứng dùng 10 vòng và tắt vệt sáng. Nạp đạn vẫn mất 2,25 giây.

## Xem từng khung

Mở [Sheriff-review.html](Sheriff-review.html) ngay trong thư mục dự án có video gốc. Nếu đã di chuyển video, bấm **Chọn video gốc**. Phím ← và → chuyển từng khung. Nút **Loạt nhanh** tới khung 433. Dùng các nút bên phải để nhảy tới mỗi lần nạp và nghe lại các âm đã tách.

[Chương trình phân tích](analyze-sheriff.py) giải mã 1.260 khung, đánh số từ 0 theo thời điểm trình chiếu trong bản MP4 1280 × 720, 60 FPS. [Bảng CSV](Sheriff-frames.csv) ghi mức âm, điểm ảnh sáng ở đầu nòng, độ thay đổi hình, dịch chuyển nền, tỷ lệ điểm theo dõi khớp và mốc hành động. Mốc động tác là phân đoạn theo quan sát. Thời điểm phát bắn được xác định bằng cả chớp nòng lẫn thay đổi vị trí nền.

| Hành động | Khung bắt đầu | Thời điểm trong video |
| --- | --- | --- |
| Rút và xoay | 1, 84 | 0,033 s và 1,417 s |
| Ba phát đơn | 170, 209, 247 | 2,850 s, 3,500 s và 4,133 s |
| Nạp lần đầu | 279 | 4,667 s |
| Ba phát nhanh | 433, 453, 474 | 7,233 s, 7,567 s và 7,917 s |
| Nạp lần hai | 525 | 8,767 s |
| Xoay và kiểm tra ổ đạn | 683 | 11,400 s |

## Độ giật và chuyển động

Video quay khi người chơi đứng yên. Phân tích dùng điểm đặc trưng trên nền đá và tường, theo dõi quang học từ mốc 4 giây và ước lượng phép chiếu qua RANSAC để đo độ dịch tại tâm. Khi nổ súng, nền dịch xuống và camera ngóc lên. Dịch ngang đo tại sáu đỉnh dưới 0,12 px nên không áp thêm lực giật ngang cố định.

[Đường hồi tâm](src/spray.js) lấy trung vị của ba phát đơn, gồm 24 mẫu cách nhau 1/60 giây. Đỉnh 34,68 px ở 720p tương ứng khoảng 4° theo góc nhìn dọc 72° lúc hiệu chỉnh. Hiện tại game giữ góc giật này và dùng FOV ngang 103°, vì vậy độ dịch pixel phụ thuộc màn hình. Tâm trở lại sau khoảng 0,38 giây. Mô phỏng nội suy theo bước 1/128 giây. Khi bắn nhanh, xung tiếp theo cộng vào phần chưa hồi.

| Đỉnh trong loạt nhanh | Video ở 720p | Mô phỏng 128 tick ở 720p |
| --- | ---: | ---: |
| 1 | 35,66 px | 34,68 px |
| 2 | 37,89 px | 37,60 px |
| 3 | 40,13 px | 40,16 px |

So sánh này đo **góc camera** theo đúng nhịp trong clip, khi đứng yên. Vị trí viên đạn còn phụ thuộc độ tản, vận tốc và tư thế. Clip chỉ có tối đa ba viên liên tiếp. Game giữ cơ chế bán tự động, tối đa 4 viên/giây, băng 6 viên và 24 viên dự trữ.

[Mô hình 3D](src/frontier.js) dựng bằng hình học Three.js, với ổ đạn, cò, búa và bộ nạp nhanh riêng. Sáu vỏ đạn dùng cùng một lưới instanced. [Hoạt ảnh](src/sheriff.js) xoay quanh cò, có động tác hất vỏ, đưa cả cụm đạn vào ổ và đóng ổ. Khi nhấn Y, viên lẻ chỉ phục vụ động tác kiểm tra. Số đạn thật không thay đổi. Người chơi khác thấy đúng kiểu súng và nghe tiếng nổ theo vị trí. Phòng gửi kiểu súng lúc kết nối và khi thay đổi, giữ nguyên kích thước gói chuyển động.

## Âm thanh

Nguồn là bản ghi stereo AAC 44,1 kHz do người chơi cung cấp. [Công cụ](analyze-sheriff.py) hạ về mono, lọc tần số dưới 32 Hz, cân mức và làm mờ hai mép mỗi đoạn. Game nhúng PCM ngay trong bản build. Tiếng nổ đầu tiên trong bản ghi bắt đầu ở khoảng 3,005 giây, muộn khoảng 155 ms so với chớp nòng. Game phát âm ngay tại lần bóp cò. Clip không có pha hạ gục nên Sheriff giữ âm xác nhận hạ gục chung.

| Mẫu | Khoảng cắt | Tần số mẫu |
| --- | --- | ---: |
| [Rút súng](Sheriff-draw.wav) | 0,197–0,997 s | 24 kHz |
| [Bắn](Sheriff-shot.wav) | 3,004–3,632 s | 48 kHz |
| [Nạp](Sheriff-reload.wav) | 8,914–11,164 s | 32 kHz |
| [Xoay](Sheriff-inspect.wav) | 11,550–20,100 s | 32 kHz |

Chạy `uv run analyze-sheriff.py` khi có video gốc để tạo lại CSV, dữ liệu trình xem và bốn WAV. Sau đó dùng `bun run test:guns` để kiểm tra [độ giật, âm thanh, ngắt động tác và đổi kiểu Sheriff](tests/sheriff.mjs). Video gốc chỉ lưu trên máy người dùng.
