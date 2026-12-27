# RIFTLINE · Phân tích cảm giác bắn và bài luyện né flash

> Tài liệu này ghi lại bản thử nghiệm trước. Bản hiện tại đã bỏ bài luyện né flash. Trong trận, nhấn F để ném flash và bot sẽ phản ứng theo độ khó. Xem [hướng dẫn hiện tại](README.md).

**Phát hiện ảnh hưởng trực tiếp nhất đến trận đấu là tốc độ xả đạn phụ thuộc FPS.** Khi giữ chuột trái, băng Kite-25 từng mất 2,80 giây ở 60 FPS và 2,50 giây ở 144 FPS. Sau khi sửa, cả hai cùng mất 2,50 giây trong bài đo mô phỏng. Phần hiệu ứng cũng được chỉnh để nhìn rõ đạn chạm đâu, nhất là khi hạ bot cuối vòng.

## Thử bản mới trong một phút

1. Mở [Riftline.html](Riftline.html) bằng Chrome. Vào trận, bắn một loạt ngắn vào thùng hàng rồi bắn bot. So sánh dấu đạn, tiếng va chạm và phản ứng của bot.
2. Nhấn P, mở Cài đặt và chọn **Giảm chớp sáng và rung súng**. Bắn lại. Đường đạn và sát thương giữ nguyên.
3. Về sảnh, chọn **Thường → Luyện né flash**. Lượt đầu xoay khỏi lõi vàng đến khi có tín hiệu giữ góc. Lượt tiếp theo bắn vỡ lõi tím. Sau mỗi tín hiệu, quay lại hạ bot.
4. Thử bắn trong lúc chạy, dừng lại rồi bắn từng phát. So sánh hai thành phần độ tản trên biểu đồ. Cuối bài xem góc lệch và thời gian phản ứng, nhấn Enter để lặp lại.

## Phân tích ngược SpikeAtlas

Mình mở [trang Trainer](https://spikeatlas.com/en-us/trainer/) và [Ascent · Anti-flash · Medium](https://spikeatlas.com/en-us/trainer/?map=ascent&mode=flash&difficulty=medium) trên Chrome. Mình thao tác qua giao diện, lấy mẫu chữ hiển thị, xem bảng kết quả và đối chiếu với các mô-đun JavaScript mà trình duyệt tải để chạy bài tập. Phạm vi phân tích gồm hành vi phía máy khách. Mã máy chủ và quy trình biên soạn bản đồ chưa được xác minh.

### Từ cấu hình đến một lượt đấu

| Điểm quan sát | Hành vi thấy được | Bài học UX |
| --- | --- | --- |
| Sảnh | Người chơi chọn vấn đề cần tập, bản đồ và độ khó. Trang có lối tiếp tục buổi trước và lịch sử. | Giúp vào đúng bài nhanh, giữ cài đặt giữa các lần chơi. |
| Liên kết trực tiếp | Ba tham số `map=ascent`, `mode=flash`, `difficulty=medium` mở thẳng cấu hình đó. | Đường vào bài tập ngắn giúp tái hiện một tình huống. |
| Trong bài | Lúc xuất phát, giao diện chỉ khu vực cần đến. Có đồng hồ 2 phút, bản đồ nhỏ, phím đặt lại và bảng trợ giúp mở rộng. | Ưu tiên mệnh lệnh hiện tại, giấu hướng dẫn dài khi đang ngắm. |
| A Site | Sau khi dùng Ctrl+3, bài tập chờ một khoảng ngẫu nhiên, phát tín hiệu, chấm phản ứng rồi chuyển sang đấu bot. | Tách phản xạ né khỏi khả năng đưa tâm về mục tiêu. |
| Kết quả | Có tỷ lệ trúng, tỷ lệ trúng đầu, bắn sau khi dừng, số lần xử lý flash, số mẫu và gợi ý lượt sau. | Mỗi buổi nên kết thúc bằng một việc người chơi có thể thử ngay. |

### Dữ liệu đo từ giao diện

Ở lần thử lại tại A Site, mình lấy mẫu trạng thái giao diện theo nhịp chờ khoảng 100 ms. Bảng ghi thời gian theo đồng hồ của trình kiểm thử, tính từ lúc bắt đầu quan sát. Có thêm độ trễ đọc giao diện và lịch chạy trình duyệt.

| Lượt | Thấy lời nhắc quay đi | Thấy xác nhận đã né | Khoảng cách hai mốc |
| --- | ---: | ---: | ---: |
| 1 | 1.834 ms | 2.420 ms | 586 ms |
| 2 | 10.342 ms | 10.929 ms | 587 ms |

Đây là **hai lần đổi trạng thái hiển thị**. Hai số này chưa đủ để kết luận giới hạn phản ứng cố định cho mức Medium. Vị trí ban đầu và hướng nhìn cũng có thể khiến người chơi đã quay khỏi nguồn flash trước khi lời nhắc xuất hiện.

Trong buổi 2 phút riêng, HUD từng ghi xử lý được 3/3 flash và hạ 0 bot. Bảng cuối ghi 1 lần hạ, trúng 1/7 phát, 0/3 lượt thắng và 0 mẫu phản ứng. Các chỉ số này có phạm vi khác nhau. Phần giải thích trong bảng xác nhận phát bắn trúng vật thể kỹ năng có thể được tính vào độ chính xác, trong khi thời gian phản ứng với bot dùng bộ mẫu riêng. Chưa đủ dữ kiện để gán nguyên nhân chênh lệch của hai bộ đếm hạ mục tiêu.

### Những gì xác minh được ở phía trình duyệt

Trong phiên kiểm tra, logic chính nằm trong mô-đun có tên bắt đầu bằng `viewer`. Tên tệp có hậu tố phiên bản nên có thể đổi khi website cập nhật. Các bước dưới đây diễn giải hành vi, không trích mã nguồn của trang.

- **Thời điểm kích hoạt.** Cơ chế tính thời gian chuẩn bị và độ trễ kích hoạt riêng. Tại thời điểm xét hiệu ứng, nó lấy hướng camera và vị trí cuối của quỹ đạo, kiểm tra đường nhìn qua hình học che khuất, rồi chiếu điểm đó lên khung hình. Điểm nằm trong khối nhìn khi ba tọa độ chuẩn hóa đều nằm giữa −1 và 1.
- **Flash cần quay đi.** Nếu không còn vật thể hoặc người chơi đã xử lý thành công, bộ xét có thể bỏ qua. Với nguồn flash bị che, nhánh flash thường không tạo hiệu ứng chói. Nếu có đường nhìn, nguồn nằm ngoài khung được ghi nhận là đã quay tránh và dùng hiệu ứng ngắn hơn. Bài tập này vì thế phụ thuộc hướng camera, thời điểm và vật cản.
- **Vật thể có thể bắn.** Nhánh gây hạn chế tầm nhìn còn kiểm tra mức độ hướng về vật thể. Khi bắn đúng vật thể đang hoạt động, hệ thống gỡ nó khỏi cảnh, xóa hiệu ứng và chỉ cộng điểm xử lý một lần. Việc vật thể tạm ra ngoài góc nhìn và việc phá hủy nó được lưu riêng.
- **Bot ló ra.** Vị trí ẩn, điểm ló, thời gian chờ và tốc độ di chuyển tách khỏi thông số flash. Có nhánh chỉ nhận bắn trúng bot sau khi sự kiện đã kích hoạt. Vì thế có thể chấm riêng việc tránh flash và việc thắng pha đấu.
- **Vũ khí.** Hướng bắn dùng để xét va chạm được giữ riêng với điểm đầu vệt sáng. Mô hình súng có camera riêng, vị trí nòng được quy đổi để hiển thị hiệu ứng trong cảnh. Cường độ ánh sáng ở nòng đi cùng chuyển động súng.
- **Thống kê.** Phần theo dõi mục tiêu có bước nhận một phát đầu cho mục tiêu vừa hiện ra. Trong nhánh luyện đặt tâm, nếu bắn trượt khi có nhiều mục tiêu khả dĩ, hệ thống có thể bỏ mẫu mơ hồ. Không nên suy từ nhánh đó rằng mọi chế độ dùng chung một công thức.

### Thiết kế bài tập riêng cho Cảng Mây

RIFTLINE dùng bản đồ, bot và mã tự viết. Bài tập tập trung vào 8 lượt ngắn, luân phiên 4 lần quay tránh và 4 lần phá lõi. Không cần tìm đường tới vị trí kích hoạt. Chế độ đấu 1v4 vẫn giữ riêng.

```text
Chờ tín hiệu → Xử lý lõi → Quay lại → Đấu bot → Chấm lượt
      ↑                                             │
      └──────────── còn lượt thì đặt lại ─────────────┘
```

| Mức | Lõi vàng | Lõi tím | Hạ bot |
| --- | ---: | ---: | ---: |
| Dễ | 1,25 s | 1,65 s | 4,50 s |
| Thường | 0,83 s | 1,20 s | 3,35 s |
| Khó | 0,60 s | 0,89 s | 2,55 s |

Đây là thông số thiết kế của RIFTLINE. Lõi vàng dùng góc 3D giữa hướng nhìn và hướng từ camera đến lõi. Ngưỡng 65° giữ yêu cầu xoay ổn định giữa các tỷ lệ màn hình. Lõi tím có vùng nhận phát bắn riêng. Hạ bot trước hạn và xử lý lõi thành công trong cùng lượt mới được 1 điểm.

Thời gian phản ứng tính từ lần đầu tâm mục tiêu bot nằm trong khung và có đường nhìn đến phát bắn tiếp theo trong pha đấu. Góc lệch là góc giữa hướng nhìn trước khi thêm độ tản và hướng đến đầu bot. Số liệu dùng thời gian mô phỏng. Không đo được độ trễ phần cứng của chuột hay màn hình. Nếu không có mẫu thì hiển thị dấu gạch ngang. Biểu đồ độ tản thể hiện mức bất định trước mỗi phát, nên một cột cao vẫn có thể đi cùng một viên trúng đích.

## Cảm giác bắn và UX

| Vấn đề cụ thể | Thay đổi trong game | Cách kiểm tra |
| --- | --- | --- |
| Giữ chuột cho nhịp bắn khác nhau ở mỗi FPS | Giữ phần thời gian đã vượt quá mốc phát tiếp theo. Ghi nhận cú nhấp sớm tối đa 41 ms trước khi súng sẵn sàng. | Đo viên đầu đến viên cuối trên 6 tốc độ mô phỏng. |
| Vệt sáng xuất phát từ vị trí ước lượng | Lấy vị trí nòng của mô hình trong khung nhìn súng, chiếu lại qua camera chính. Vệt sáng ngắn dần theo thời gian. | So sánh bắn ngang hông với ngắm qua kính. |
| Khó đọc phát cuối vòng | Giữ phản hồi trúng đạn qua thời điểm chuyển vòng. Điểm sáng bám đúng chỗ trúng bot khi bot ngã. | Hạ bot cuối bằng một phát vào đầu. |
| Cảm giác bắn vào mọi bề mặt giống nhau | Thêm vỏ đạn có quán tính, tia lửa, dấu đạn và âm va chạm. Dùng chung bộ nhớ cho mảnh văng và dấu đạn, tối đa 128 phần tử chuyển động và 48 dấu. | Bắn tường rồi bắn vào thùng kim loại. |
| Khó phân biệt nhả cò, trúng và hạ bot | Mẫu tiếng súng gốc phối với Web Audio. Âm trúng đầu, giáp và hạ mục tiêu khác nhau. Dấu trúng, huy hiệu và chữ xác nhận hỗ trợ khi tắt âm. | So sánh khi bật và tắt âm thanh. |
| Hiệu ứng lấn át tâm ngắm | Thêm mức giảm chuyển động và ánh chớp. Tắt ánh sáng động ở nòng, vỏ đạn và thay đổi góc nhìn khi lướt ở mức này. | Thử cùng mục tiêu ở cả hai mức. |

Cách tách kết quả va chạm và cách người chơi hiểu kết quả dựa trên [phân tích đăng ký phát bắn của Riot](https://playvalorant.com/en-us/news/dev/the-state-of-hit-registration/) và [thay đổi hiệu ứng trúng đạn trong bản 1.07](https://playvalorant.com/en-gb/news/game-updates/valorant-patch-notes-1-07/). Các lựa chọn về hình ảnh, tín hiệu âm thanh và chuyển động tham khảo [Xbox XAG 103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103), [Xbox XAG 117](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-117-visual-distractions-motion) và [hướng dẫn thiết kế FPS của Game Design Skills](https://gamedesignskills.com/game-design/fps/).

## Kết quả kiểm thử

Kite-25 bắn 25 viên với 24 khoảng cách, mỗi khoảng 104 ms. Mục tiêu lý thuyết là 2.496 ms. Mốc cuối được lấy tại cuối khung mô phỏng chứa phát cuối. Sai số vì thế có thể đến một khung.

| FPS mô phỏng | Trước sửa | Sau sửa |
| ---: | ---: | ---: |
| 30 | 2.800 ms | 2.500 ms |
| 60 | 2.800 ms | 2.500 ms |
| 90 | 2.667 ms | 2.500 ms |
| 120 | 2.600 ms | 2.500 ms |
| 144 | 2.500 ms | 2.500 ms |
| 240 | 2.500 ms | 2.500 ms |

Chạy `bun run test` để kiểm tra bản mới. [Kiểm thử thao tác](tests/play.mjs) chạy file HTML ngoại tuyến. [Mô phỏng trận](tests/simulation.mjs) chạy các ca thắng, thua, đạn bị chặn, va chạm và hết giờ. [Kiểm thử phản hồi](tests/feedback.mjs) kiểm tra kết quả luyện 8/8 và 0/8, bắn trúng 4 lõi cộng 8 bot nhưng chỉ có 8 mẫu phản ứng, chơi lại, trở về đấu thường và nhịp bắn qua 6 mức FPS.

Các phép đo trên kiểm tra tính nhất quán. Cảm giác súng nặng hay nhẹ, độ dễ đọc và mức độ thoải mái vẫn cần đánh giá bằng chơi thử với người thật.

## Nhịp súng khi chạy

[Ghi chú cập nhật của Valve ngày 25/4/2024](https://store.steampowered.com/news/app/730/view/4202497395513061959?l=english) xác nhận CS2 từng thay đổi chuyển động viewmodel. Tài liệu Total CS về hai thông số cũ của CS:GO mô tả biên độ [ngang](https://totalcsgo.com/commands/clbobamtlat) và [dọc](https://totalcsgo.com/commands/clbobamtvert) riêng biệt. Các hệ số đó không có đơn vị pixel.

Mẫu người chơi gửi có độ phân giải 1280 × 720, 30 khung hình/giây. Trong đoạn so sánh từ giây 31 đến trước giây 43, theo dõi đầu ruồi ở mỗi nửa màn hình bằng đối sánh mẫu qua 360 khung. Lấy chênh lệch giữa phân vị 95 và 5 để giảm ảnh hưởng của các khung ngoại lệ.

| Đoạn tham chiếu | Ngang | Dọc | Kiểu trong RIFTLINE | Dọc trong RIFTLINE |
| --- | ---: | ---: | --- | ---: |
| Bên trái, true | 30 px | 11 px | Hiện đại | 10,91 px |
| Bên phải, false | 18 px | 34 px | Cổ điển | 33,98 px |

Chỉ dùng khoảng dao động dọc làm mục tiêu. Đoạn tham chiếu có cả đổi hướng di chuyển và lia chuột. Trong game, [bài kiểm tra](tests/controls.mjs) chiếu đầu nòng Gaia lên màn hình ở 180 pha của một chu kỳ, giữ camera đứng yên, FOV vũ khí 58°, độ nhún 100%. Nhịp theo tốc độ chạy, mỗi bước dài 2,25 m ở thiết lập mặc định. Độ nhún bằng 0 khi ngắm hoàn toàn. Đây là phép so chuyển động hình ảnh, không đo độ trễ đầu vào hay FPS.

## Tham chiếu openVaim và các thay đổi đi kèm

[openVaim](https://github.com/unkwsr/open-aim) là aim trainer mã nguồn mở dùng chính mô hình viewmodel và bảng giật của Valorant. Đọc mã của họ cho ba điểm đáng bê về RIFTLINE:

1. **Giật tách khỏi camera.** openVaim giữ riêng `recoilYaw/Pitch` (hướng đạn) và `camRecoilYaw/Pitch` (camera nhìn thấy). RIFTLINE thử cộng thêm camera recoil (`camKick`) 2,4 lần cú giật rồi **bỏ**: tâm ngắm chính là tâm camera, nên mọi cú nảy thêm trên camera đều làm người chơi thấy tâm bị lắc khỏi hướng đạn. Hiện `Match.aimQuaternion()` chỉ dựng hướng đạn từ `pitch + kick` / `yaw - kickSide`, `syncCamera` dùng đúng hai góc đó, còn toàn bộ lực nảy dồn vào tay và súng (`viewPunch`/`viewRoll`). [Bài Skirmish](tests/skirmish.mjs) khoá lại: `camera.rotation.x` phải bằng `pitch + kick`, tia aim và tia camera trùng nhau, và `viewPunch` vẫn phải nảy.
2. **Lớp cộng thêm theo trạng thái.** Họ xếp lớp idle / walk / run / crouch riêng. RIFTLINE thêm lớp ngồi (`crouch`) vào `skirmishMotion` và `gunMotion`: hạ nòng và nghiêng nhẹ khi ngồi, cộng vào nhịp thở và nhịp bước sẵn có.
3. **Biểu đồ sai số bắn.** `app/shooting-error.js` của họ vẽ mỗi phát một cột: vàng là độ tản của loạt, xanh là phần do di chuyển. RIFTLINE làm lại bằng canvas nhỏ trong đấu trường luyện (`Range.strip`): `g.lastCone` là tổng sai số, `g.lastMove` là phần do đang chạy/nhảy, lấy từ `movementError()` trong [skirmish.js](src/skirmish.js) — cùng công thức mà `rifleSpread` dùng để tính đạn thật.

Ngoài ra, người trúng đạn giờ giật người 0,15 giây (`flinch`) để phản hồi đọc được trên thân nhân vật, không chỉ ở HUD.

