# RIFTLINE · bản Godot 4.8

Bản port sang Godot, tách khỏi bản web three.js. Mục tiêu trước mắt: giữ **đúng cảm giác súng** của RIFTLINE (bảng giật Vandal thật, hitscan, ADS) trên nền engine native, rồi mới mang dần map, đặc vụ, mạng vào.

## Chạy

```sh
Godot_v4.8-stable_win64.exe/Godot_v4.8-stable_win64.exe --path godot
```

Hoặc mở `godot/project.godot` bằng Godot 4.8.

Phím: **WASD** di chuyển, **Space** nhảy, **Ctrl** ngồi, **R** nạp, **Chuột trái** bắn, **Chuột phải** ADS, **Esc** nhả chuột.

## Đã có trong bản này

| Phần | Trạng thái |
| --- | --- |
| Bản đồ test | 60 × 60 m sàn + 2 tường, 4 bia hồi sinh |
| Người chơi | `CharacterBody3D`, đi/chạy/ngồi/nhảy, khóa chuột, FOV theo ADS |
| Súng | Hitscan Vandal: 9,75 phát/s, 25 viên, 2,5 s nạp, 160/40/34 sát thương |
| **Độ giật** | Lấy từ **đường cong thật** của Valorant (`FireModel`), không phải bảng xấp xỉ |
| HUD | Đạn, số bắn/trúng/đầu, tâm ngắm giãn theo di chuyển và ADS |

### Độ giật Vandal (dữ liệu thật)

`data/vandal.json` chứa hai đường cong **cộng dồn** theo số viên, lấy từ `FireModel` mà openVaim trích từ game:

- `pitchCurve`: 0 → 0,9° sau 2 viên → **7,6° sau 7 viên** → dao động 7,45–8,36° tới viên 22.
- `yawCurve`: 0 → 0,15° sau 3 viên → **2,0° sau 12 viên** rồi dao động ~1,92–2,12°.
- `yawSwitch`: 6 viên đầu **không đổi hướng**, sau đó mỗi viên có 10%/(0,6 s × 9,75 phát/s) đổi dấu → giật ngang ngẫu nhiên như game thật.
- `ads`: pitch/yaw × 0,7, tốc độ bắn × 0,9, zoom 1,25.

Bản web cũ dùng bảng rời (`0.6, 0.22, 0.4, …`, trần 4,6°, giật ngang hình răng cưa cố định) — tổng chỉ ~4,5° nên **thiếu một nửa** độ giật thật. Bản Godot dùng đường cong gốc.

## Kiểm thử

```sh
Godot_v4.8-stable_win64.exe/Godot_v4.8-stable_win64.exe --headless --path godot -- --check
```

Tự bắn 25 phát vào bia rồi kiểm tra: đủ 25 phát, hết băng, **tổng giật cộng dồn = 7,93°** (khớp đường cong), có trúng đích. In `PASS godot slice: recoil curves, hitscan, ammo`.

## Việc còn lại để bỏ hẳn bản web

1. **Map Cảng Mây**: port hình học + vật cản từ `src/harbor.js` / `src/arena.js` (hiện là ba.js dựng procedural; cần bake sang mesh hoặc dựng lại bằng CSG trong Godot).
2. **Đặc vụ & kỹ năng**: Jett/Neon (bay, lướt, khói, tường điện), hiện nằm trong `src/powers.js`, `src/abilities.js`.
3. **Viewmodel**: súng + tay hiện là mesh ba.js (`weapons.js`, `arms.js`); cần GLB + `AnimationPlayer` cho nạp/rút/giật.
4. **Mạng P2P**: `PeerJS`/WebRTC data channel → Godot `WebRTCDataChannel` + `WebSocketPeer` cho signaling; giữ nguyên Durable Object làm signaling.
5. **Thoại**: `WebRTCDataChannel` audio track trong Godot (API `WebRTC` hỗ trợ audio qua `MediaStream` native — cần kiểm chứng trên Windows).
6. **Chế độ luyện/Deathmatch/chấm điểm** và **overlay coach** (`window.riftline`).

Thứ tự đề xuất: viewmodel GLB → map → Deathmatch bot → mạng → kỹ năng → thoại. Mỗi bước có thể chơi được trước khi sang bước sau.
