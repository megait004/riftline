# RIFTLINE · bản Godot 4.8

Bản port sang Godot, tách khỏi bản web three.js. Chạy được thành trận: map Cảng Mây rút gọn, 3 bot, súng có **đường cong giật thật của Valorant**, kỹ năng Jett, LAN và P2P WebRTC qua đúng Durable Object đang chạy.

## Cài đặt

Cần Godot 4.8 và plugin WebRTC native (bắt buộc cho mọi nền tảng native):

```sh
curl -L -o webrtc.zip https://github.com/godotengine/webrtc-native/releases/download/1.2.2-stable/godot-extension-webrtc_native.zip
python -c "import zipfile;zipfile.ZipFile('webrtc.zip').extractall('godot')"
```

Plugin nằm ở `godot/addons/webrtc_native/` (DLL trong `lib/` đã được gitignore, tải lại bằng lệnh trên).

## Chạy

```sh
# chơi đơn
Godot_v4.8-stable_win64.exe/Godot_v4.8-stable_win64.exe --path godot

# LAN (ENet, không cần plugin)
… -- --host
… -- --join 192.168.1.20

# P2P qua Cloudflare Worker đang chạy (WebRTC + signaling của bản web)
… -- --webrtc-host <32 ký tự hex>
… -- --webrtc-join <cùng mã>
```

Phím: **WASD** di chuyển, **Space** nhảy, **Ctrl** ngồi, **R** nạp, **Chuột trái** bắn, **Chuột phải** ADS, **Esc** nhả chuột.
Kỹ năng Jett: **Q** bật lên, **E** lướt, **C** khói (bot không nhìn xuyên), **X** 8 dao (150 sát thương).

## Đã port

| Phần | Trạng thái |
| --- | --- |
| **Độ giật** | Đường cong `FireModel` thật: pitch cộng dồn **7,93°** sau 25 viên, yaw 2° đổi dấu ngẫu nhiên sau 6 viên bảo vệ, ADS ×0,7 |
| Súng | Hitscan 9,75 phát/s, 25 viên, nạp 2,5 s, 160/40/34, dao 150 |
| Viewmodel | Súng dựng procedural + tay, nhún theo bước, sway theo chuột, giật khi bắn, nòng nảy + đèn chớp, pose hip/ADS |
| Map | Cảng Mây rút gọn: sàn, tường, cổng giữa có vòm, 7 container, 6 điểm hồi sinh |
| Địch | 3 bot: giữ khoảng cách, strafe, kiểm tra LOS (bị khói chặn), bắn có falloff, hồi sinh |
| Vòng đấu | Điểm hạ gục, HP, đồng hồ 5 phút, HUD đạn/trúng/đầu, tâm ngắm giãn |
| Kỹ năng | Jett Q/E/C/X với hồi chiêu |
| Mạng LAN | ENet, host/join, ghost đồng bộ vị trí 20 Hz |
| **Mạng P2P** | WebRTC data channel, signaling qua `wss://valorant-pha-ce.joy1m.store/dm/{create,join}/<code>`, offer do bên id nhỏ gửi |

## Kiểm thử

```sh
Godot … --headless --path godot --quit-after 900 -- --check
CHECK recoil=7.93°/7.93° hits=25 shots=25 hp=100 kills=1 dash=8.7
PASS godot slice: recoil, hitscan, bots, damage, dash, score
```

P2P (hai tiến trình, signaling thật trên Cloudflare):

```sh
Godot … --headless --path godot --quit-after 3000 -- --webrtc-host <code> &
Godot … --headless --path godot --quit-after 1500 -- --webrtc-join <code>
# mỗi bên in RTC GHOST <id> khi nhận được gói vị trí đầu tiên
```

## Chưa có

- **Thoại**: GDExtension webrtc-native chỉ mở data channel, không có audio track API → muốn thoại trong Godot phải tự dựng capture/mix (hoặc quay lại WebView cho phần voice).
- **Chống lag compensation** như bản web (`seen` tick, rewind 40 tick) — bản Godot đang bắn hitscan tức thời.
- **Đồng bộ bot/điểm giữa các máy**: mỗi máy đang tự chạy bot riêng.
- Skin vũ khí, hiệu ứng va chạm, âm thanh.

Thứ tự làm tiếp: lag compensation → đồng bộ bot/score → viewmodel GLB thật → âm thanh → thoại.

## Bản đồ dựng bằng Blender

`godot/assets/harbor.blend` là file nguồn (mở bằng Blender 5.3), `harbor.glb` là bản xuất sang Godot. Dựng bằng bpy qua Blender MCP: sàn đá 60×60 m, tường kem có pilaster + phào vàng, cổng giữa với huy hiệu phát sáng, 7 container (sọc, tay vịn, cửa), 5 bồn cây + cọ, lan can hai đầu spawn, đèn tường, dải sáng đánh dấu spawn, thùng gỗ làm cover.

Sửa map: mở `harbor.blend`, chỉnh, rồi

```sh
python -c "import bpy,sys; bpy.ops.wm.open_mainfile(filepath=r'godot/assets/harbor.blend'); bpy.ops.export_scene.gltf(filepath=r'godot/assets/harbor.glb', export_format='GLB', export_apply=True, export_cameras=False, export_lights=False)"
```

hoặc trong Blender: File → Export → glTF 2.0 (.glb), tắt Camera/Light. Godot tự import lại, `scripts/map.gd` nạp `harbor.glb`, tạo collision trimesh cho từng mesh và trả về 6 điểm spawn.

Ánh sáng nằm ở `scripts/main.gd` (DirectionalLight + WorldEnvironment ACES, exposure 0.62) chứ không lấy từ Blender, để chỉnh được lúc chạy.


## Model thật (Telegram Downloads)

Đã copy từ `C:\Telegram Downloads` vào `godot/assets/models/`:

| Tệp | Dùng cho | Số liệu |
| --- | --- | --- |
| `jett__valorant.glb` | bot (2 con) | 27k verts, 43k tris, có armature |
| `neon__valorant.glb` | bot (1 con) | skinned |
| `gaia_vandal_red.glb` | viewmodel | 5k verts, 5,2k tris |
| `arcane_sheriff.glb`, `operator.glb` | chưa gắn | 7k / 12k verts |

`scripts/model_util.gd` chuẩn hoá: đo AABB trong hệ của root (an toàn với transform của exporter), scale theo trục mong muốn, dời tâm về gốc. Bot dùng Jett/Neon cao 1,8 m (đặt `position.y = 0.9` để chân chạm đất), viewmodel dùng Gaia Vandal dài 0,62 m xoay `(0, -90, -25)`.

**Còn lệch:** pose tay cầm súng chưa khớp trục nòng của model (model ở tư thế nghỉ bị nghiêng), chưa có animation nạp/rút/chạy, súng giữ nguyên tư thế khi ADS.

Khi cần chỉnh nhanh hướng súng, sửa `vandal.rotation_degrees` trong `scripts/viewmodel.gd`.

## Blender

`blender/harbor.blend` là file nguồn của map (đặt ngoài thư mục Godot để Godot không cố import .blend). Xuất lại:

```sh
python -c "import bpy; bpy.ops.wm.open_mainfile(filepath=r'blender/harbor.blend'); bpy.ops.export_scene.gltf(filepath=r'godot/assets/harbor.glb', export_format='GLB', export_apply=True, export_cameras=False, export_lights=False)"
```

Texture (đá lát, thạch cao, kim loại, gỗ) được sinh procedural bằng bpy và nhúng thẳng vào GLB, không có tệp ảnh rời.

