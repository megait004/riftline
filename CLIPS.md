# Clip tham chiếu (tải từ wiki VALORANT)

8 clip chính thức tải từ `cmsassets.rgpub.io` (đều là H.264, 30 hoặc 60 fps). File gốc nằm ở `clips/` (gitignore); số đo từng khung nằm ở `clips/csv/<hash>.csv` với cột `frame,seconds,luma,motion,cyan`.

Đo bằng `analyze-clip.py` (PyAV + numpy, chạy qua `uv run --with av --with numpy`): mỗi khung ghi độ sáng trung bình, `motion` = chênh lệch tuyệt đối so với khung trước, `cyan` = tỉ lệ điểm ảnh xanh bão hoà ở nửa dưới bên phải (dao/hiệu ứng).

| Clip | Phân giải | fps | Khung | Nội dung | Mốc chuyển động lớn (khung → giây) |
| --- | --- | ---: | ---: | --- | --- |
| `33535978…` | 1280×720 | 30 | 312 | Dao + vệt chém (Neon) | 25 → 0,83 s (15,6); nhịp chém lặp 4,4–6,2 s |
| `4cbc968f…` | 1280×720 | 30 | 73 | Khói/tường triển khai | 30 → 1,00 s (67,5) |
| `66777057…` | 1280×720 | 30 | 245 | Nhặt vật phẩm / orb | 200 → 6,67 s (33,2); 79 → 2,63 s |
| `917de7be…` | 1920×1080 | 30 | 195 | Neon (găng tay điện) | 10 → 0,33 s (38,9); 79 → 2,63 s |
| `a1c82c1a…` | 1920×1080 | 30 | 160 | Neon chạy/lướt | 101 → 3,37 s (26,6) |
| `c1ba9d2e…` | 1920×1080 | 30 | 138 | Tường điện Fast Lane | 32 → 1,07 s (55,2) |
| `db28dddd…` | 1920×1080 | 30 | 88 | Sheriff + finisher vàng | 12 → 0,40 s (45,2); 10–15 → 0,33–0,50 s |
| `ec6b3cf1…` | 1920×1080 | 60 | 563 | Sheriff: bắn, nạp, xem, chém | 162 → 2,70 s (25,4); 375–395 → 6,25–6,58 s |

## Đối chiếu với game

- **Dao**: cú chém trong `33535978` kéo dài ~7 khung = **0,23 s** (khung 21→28), tay quét ngang ~90 px trong vùng theo dõi. RIFTLINE đang dùng strike 0,05→0,28 s = **0,23 s** — khớp thời lượng; khác biệt còn lại là hình dáng vệt chém (procedural) chứ không phải nhịp.
- **Sheriff**: clip `db28dddd` có hiệu ứng finisher bắt đầu ở 0,23 s và đạt đỉnh 0,40 s; `ec6b3cf1` cho thấy pha nạp/xem súng ở 2,7 s và cú chém ở 6,25–6,58 s. Các mốc này dùng để canh lại `sheriffTempo` nếu cần.
- **Neon**: tường điện triển khai 1,07 s (`c1ba9d2e`), chạy 3,37 s (`a1c82c1a`), găng tay 0,33 s (`917de7be`) — dùng để canh `neon.wall.deploy` / `neon.sprint.windup`.

Chạy lại:

```sh
uv run --with av --with numpy --with pillow python analyze-clip.py clips/<hash>.mp4
```

