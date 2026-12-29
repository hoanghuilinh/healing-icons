---
name: icon-motion
description: Làm hoặc sửa chuyển động (animation) cho icon Healing Icons theo nguyên tắc "vật tự làm việc của nó" (học từ PixilUI Icons, MIT): viết ý, chọn bộ phận, ba nhịp, gán data-part, viết keyframe trong khung 18 x 18, đủ 4 style, kiểm tra. Dùng mỗi khi Linh nhờ làm, sửa, duyệt animation icon hoặc nhập icon mới cần chuyển động.
---

# Làm chuyển động cho icon Healing

Đọc trước: `docs/HANDOFF.md`, [ho-vat.md](ho-vat.md) (công thức theo họ vật), [so-do.md](so-do.md) (số đo từ 1.490 icon). Bản gốc tiếng Anh: [pixilui/drawing.md](pixilui/drawing.md). Tra ý theo tên: `y-tuong.json`.

Linh chốt 29/12/2026: áp dụng cách làm này cho toàn bộ icon. Chỗ nào skill này khác `docs/motion-rules.md` thì theo skill này.

## 0. Cách làm hiện hành (Linh chốt 29/12/2026): mỗi lượt 5 icon, làm kỹ

Làm hàng loạt cho cả bộ đã thử và không đạt: Linh thấy kém 5 icon đầu. Toàn bộ `motion/vat/` là **bản nháp**. Bản chính nằm ở `motion/ky/<tên>.mjs`, tự tay làm từng icon, không giao agent làm hàng loạt, không chép số từ icon khác.

1. **Tra trước khi viết**: `y-tuong.json` (theo tên), `ho-vat.md` (theo họ vật), file gốc PixilUI của mẫu gần nhất. Rồi đọc SVG cả 4 style, viết một câu tả vật làm việc của nó. Thử thay vật: nếu câu đó cũng đúng với một icon đã làm thì đổi ý (nhà bật mái giống thùng rác bật nắp: đã bị bỏ).
2. Tách hình theo bộ phận thật của vật. **Hình lúc nghỉ phải trùng hình gốc**, nhưng cách dựng bên trong được đổi: nhà tách mái và tường; phong bì tách nắp, mép, thân. Bản tô cho hai mảng chồng mép nhau 0,5 đến 1 đơn vị để không hở chỉ.
3. Dụng cụ ở `motion/ky/_dung.mjs`: `khoet` (mặt nạ, cho lỗ khoá, trục bánh răng, mũi tên khoét), `mo` (nhiều mảng mờ chung một lớp), `AN` (chi tiết chỉ hiện lúc động: vệt sáng, sóng đập), `spec` (mốc theo ms).
4. `node --experimental-strip-types scripts/motion-vat/xem.ts <tên,tên> <thư mục>`: dải 12 khung x 4 style, kèm đo hình nghỉ và đo vượt khung. Có thêm ảnh `-24` ở cỡ 24 px. Xem từng khung cạnh dải của 5 icon chuẩn, nói ra chỗ yếu nhất, sửa, xem lại: ít nhất hai lượt cho **mỗi** icon, xem dày 24 khung ở **cả 4 style** (Duo hay lộ sợi hở ở nếp gấp mà Outline không thấy), thêm cỡ 16 và 20 px nền sáng, tối.
5. Đặt cạnh 5 icon chuẩn (trash, bell, lock, folder, download) trên trang so sánh, cỡ lớn và 24 px. Chưa ngang thì làm lại. Chờ Linh duyệt rồi mới sang lượt sau.

Đã rút ra từ lượt 1 (làm hai lần):
- Không thêm chi tiết để cho sinh động (sóng trong tim, vệt sáng trên kính): vật tự động là đủ.
- Vật cứng không co cả khối (bánh răng). Muốn nén thì chỉ co đoạn giữa, giữ nguyên mái, nền, góc bo để nét không dày mỏng (nhà: mái, tường, nền).
- Bánh răng 8 răng: chỉ quay nửa vòng, tối đa khoảng 13 độ mỗi khung hình (đường S, 450 ms). Đường G ở cùng thời gian lên tới 22,5 độ, đúng nửa răng, nên răng trông như rung tại chỗ. Vật lặp đều (răng, nan, cánh) phải tính số này: dưới một phần ba bước lặp.
- Lật hay sập thì đoạn đổi chiều phải kéo ít nhất 5 đến 6 khung hình, ngắn hơn trông như nhảy hình.
- Vật liền khối thì lúc nào cũng liền khối; tách đôi ở giữa động tác trông như hình vỡ.

Chưa làm: đưa `motion/ky/` vào web, gói npm, Animated SVG và Lottie (mỗi hình cần tên mặt nạ riêng).

## 1. Năm luật gốc

1. **Vật tự làm việc của nó.** Viết một câu tả vật và việc nó làm trước khi viết số: "Nắp thùng rác bật mở rồi sập xuống". Không viết được câu này thì chưa làm. Bộ phận chính phải động; chỉ một chi tiết nhỏ nhúc nhích là chưa đủ; cả icon phóng to, mờ dần hay rung là lười.
2. **Ba nhịp.** Lấy đà (ngược chiều, nhỏ) > làm (một động tác lớn, rõ) > lắng (lố một lần rồi nghỉ). Không nảy đi nảy lại; ngoại lệ là vật thật sự đu đưa (chuông, cây, lá cờ).
3. **Vật bị chạm thì phản ứng, trễ một chút.** Rơi thì mặt đất lún, nắp sập thì thùng lún, đầu gật thì vai nhún. Đây là thứ làm chuyển động có trọng lượng.
4. **Mỗi vật một ý.** Thử thay vật khác vào: nếu vẫn hợp thì đó chưa phải động tác của vật này. PixilUI có 1.448 cách tả khác nhau cho 1.490 icon.
5. **Bắt đầu và kết thúc đúng hình tĩnh.** Khung cuối trùng khung đầu.

## 2. Luật riêng của Healing (thắng PixilUI khi khác nhau)

| Việc | PixilUI | Healing |
|---|---|---|
| Khung | 24, `overflow: visible` | 18, **không vượt khung dù một chút** |
| Bay ra rồi quay lại | Có | **Không.** Thay bằng: lùi lấy đà rồi lao tới và dừng gấp; hoặc nét tự xoá rồi vẽ lại (`d`) |
| Style | Một (nét) | Bốn: outline, outline-duo, fill, fill-duo |
| Trạng thái (`data-state`), lặp `data-working` | Có | Chưa làm; chỉ một lượt khi rê chuột |
| Hình | Vẽ mới | **Không sửa hình gốc.** Chỉ gán bộ phận |

**Cách tạo chỗ trong khung.** Hình Healing thường chạm 1 tới 17, chỉ còn khoảng 1 đơn vị mỗi bên. Muốn động tác lớn thì tạo chỗ ngay trong nhịp lấy đà:
- Nén vật xuống đáy (`sy` 0,8 đến 0,88, gốc ở đáy): thùng rác, ổ khoá, hộp. Nắp hay càng có 2 đơn vị phía trên để bật mở.
- Thu cả vật 0,84 đến 0,9 quanh điểm treo khi đu đưa: chuông, túi.
- Dồn chuyển động vào trong: mũi tên co lại rồi lao, thay vì đi xa.

**Đổi số từ khung 24 sang 18:** quãng dịch nhân 0,75; góc, tỉ lệ, thời gian giữ nguyên; gốc xoay đặt lại theo hình Healing, không nhân 0,75.

## 3. Thông số

- **Thời lượng** 600 đến 1.200 ms, hay dùng nhất 850 đến 1.100. Mọi bộ phận dùng chung một thời lượng.
- **Nhịp:** lấy đà xong khoảng 15 đến 25%, đỉnh động tác khoảng 25 đến 45%, giữ 10 đến 20% nếu cần đọc được tư thế (nắp đang mở), lắng tới 80 đến 100%.
- **Biên độ (khung 18):** dịch 1,5 đến 6; nghiêng 8 đến 30 độ; hoặc xoay trọn vòng. Co giãn 0,8 đến 1,2, trừ khi bộ phận hiện ra hay biến mất. Phản ứng chỉ 0,4 đến 1 đơn vị.
- **Giữ thể tích:** nén một trục thì phình trục kia (`sy` 0,88 đi với `sx` 1,05).
- **Bốn đường cong**, đặt ở mốc bắt đầu đoạn:

| Tên | Giá trị | Khi nào |
|---|---|---|
| OUT | `0.23,1,0.32,1` | Rời nhanh, đáp êm (mặc định) |
| GLIDE | `0.45,0,0.2,1` | Trượt từ chỗ này sang chỗ kia, đu đưa |
| FALL | `0.55,0,1,0.45` | Rơi, sập, lao đi |
| POP | `0.34,1.56,0.64,1` | Bật ra, lố một chút |

Lò xo `spring:bouncy` vẫn dùng được cho nhịp lắng, nhưng chỉ lố một lần. Rơi rồi chạm (FALL) phải nối ngay với phản ứng của vật bị chạm.

- **Đi trễ:** bộ phận treo hoặc gắn vào trễ 40 đến 160 ms, biên độ lớn hơn. Nhiều phần giống nhau (cột, dòng chữ, chấm) thì lần lượt, cách nhau 60 đến 110 ms.
- **Vẽ nét (`d`):** xoá từ đầu nét rồi vẽ lại từ đầu nét: `0 > -1`, nhảy sang `1`, rồi `1 > 0`. Vùng tô không vẽ nét được, bộ máy tự đổi thành hiện dần.

## 4. Bốn style

Cùng một ý, cùng thời lượng ở cả bốn style. Chỉ khác cách gán bộ phận.

1. Outline là bản chuẩn: làm trước, thường có đủ bộ phận.
2. Outline duo: lớp nền màu (`data-color="color-2"`, `data-stroke="none"`) đi cùng bộ phận nó tô.
3. Fill và fill-duo có thể gộp nhiều bộ phận vào một khối. Chọn theo thứ tự:
   a. Bộ phận chính vẫn tách được: gán bình thường, chấp nhận mất chi tiết phụ.
   b. Chi tiết là lỗ khoét (lỗ khoá, mũi tên trong khay): cần mặt nạ. Bộ máy chưa có; ghi vào danh sách chờ, tạm làm theo (a).
   c. Chỉ có một khối: cả khối làm phiên bản đơn giản của đúng ý đó (nén rồi bật, nghiêng quanh đúng gốc), không dùng mẫu chung.
4. Nhìn lại chỗ nối giữa bộ phận động và đứng yên: không hở khe lúc nghỉ, không lòi nét phía sau.

## 5. Quy trình một icon

1. **Tra ý** trong `y-tuong.json` (tên icon > mẫu gần nhất và câu tả). Đây là gợi ý ghép tự động, sai thì bỏ. Sau đó xem họ vật ở `ho-vat.md`.
2. **Viết câu tả** của icon Healing, theo đúng hình đang có.
3. **Đếm phần tử** từng style, gán bộ phận (mục 7 bước 1).
4. **Viết số** theo mục 3: bộ phận chính trước, phản ứng sau.
5. **Xem 10 khung hình** của cả 4 style. Tự hỏi: có một khoảnh khắc lớn, rõ không? Đọc được ở 24 px không? Có khung nào trông như hình hỏng không? Có giống động tác icon khác không?
6. **Nói ra chỗ yếu nhất, sửa, xem lại.** Ít nhất hai lượt.
7. Chạy kiểm tra ở mục 7.

**Icon ghép (vật + dấu)** như `folder-check`, `user-lock`: vật làm động tác ngắn của nó, dấu diễn trên đó, vật phản ứng khi dấu chạm. Không cho hai động tác lớn chạy cùng lúc.

## 6. Tránh

- Cùng một động tác cho cả họ mà không có lý do. Họ `circle-*` (127 icon) và `square-*` (117): khung chỉ phản ứng, **hình bên trong** mới là vật chính.
- Phóng to tới mức nét dính thành cục đen; động tác quá nhỏ, không thấy ở 20 px.
- Lật gương chữ, số, ký hiệu tiền ở tư thế dừng. Lật qua trục như đồng xu rồi về đúng mặt thì được.
- Logo thương hiệu: không thêm động tác làm biến dạng logo.

## 7. Kỹ thuật trong repo

Bộ máy (`src/lib/motion-core.ts`) có: `tx ty r s sx sy` cho bộ phận và cả icon, `d` (vẽ nét), `op` (chỉ ở cả icon), gốc `vb x y` hoặc `fb x% y%`, `tint`, `styles`, `fit`. **Chưa có:** nghiêng xiên (skew, cần cho thư mục mở, cây trong gió), độ mờ riêng từng bộ phận, mặt nạ. Muốn thêm phải sửa đủ 4 nơi xuất (web, Animated SVG, Lottie, gói npm) và chạy `motion:verify`.

Các bước lệnh:
1. Đếm phần tử từng style sau `npm run icons`:
   `grep -oE '<(path|circle|line|rect|polyline|polygon|ellipse)\b' public/svg/<style>/<tên>.svg | wc -l`
   rồi xem đường vẽ để biết phần tử thứ i là bộ phận nào. Fill thường gộp nhiều bộ phận vào một path: gán cho bộ phận chính, không tách path (tách path là việc của Linh trong Figma).
2. Thêm `icon("<tên>", dur, root=..., parts=..., partMap=...)` vào `scripts/motion-springs/gen.py`, nhóm theo chủ đề, một dòng chú thích tiếng Việt mô tả vật động thế nào. Sửa con số `assert len(ICONS) == N`.
3. `python3 scripts/motion-springs/gen.py` (ghi `motion/<tên>.json` và `motion/keyframes/springs.json`; không sửa tay hai file này).
4. `npm run icons`, rồi `npm run motion:check`: phải "0 nghi gán sai nhãn". Lệch thì xem lại thứ tự phần tử; style gộp bộ phận thì gán cả path cho một bộ phận.
5. `npm run motion:sheet -- <tên,tên> --styles outline,fill-duo --out reports/<tên>.png`, mở ảnh xem từng cột: hướng xoay đúng (SVG y hướng xuống, góc dương = xoay theo chiều kim đồng hồ), bộ phận đi theo trễ thấy rõ, khung cuối giống khung đầu, không cắt mép.
6. `npm run motion:clip -- <tên,tên>`: 0 icon vượt khung.
7. `npm run build` rồi `npm run motion:verify`: phải in "đạt" (web, Animated SVG, Lottie khớp nhau).
8. `npm run lint`, `npm run typecheck`, PR nháp nhánh `claude/<chủ đề>`.

**Thứ tự ưu tiên khi build**
Build gộp: `auto.json` (tự sinh cả khối) < `custom.json` (số đo Iconly) < `inward.json` (icon chạm mép, chỉ nhấn vào trong) < `springs.json` (làm tay). Icon có mẫu Iconly mức Sát nhất / Trung bình: bám sát nhịp, biên độ, easing của mẫu (quyết định 10/12/2026), file và đường vẽ Iconly không bao giờ vào repo. Icon khác: làm theo nguyên tắc mục 1.

## 8. Bản quyền

- PixilUI Icons: MIT, Copyright (c) 2026 PixilUI. Được dùng, sửa, phân phối lại, kể cả trong gói npm, miễn là kèm dòng bản quyền và giấy phép: `THIRD_PARTY_NOTICES.md` ở gốc repo. Khi keyframe chuyển từ PixilUI vào `motion/` thì gói npm phát hành cũng phải kèm file này.
- 163 logo của họ (`brand-*`) không thuộc MIT: không dùng.
- Iconly, Jiggicons: vẫn chỉ tham khảo, không chép dữ liệu vào repo.

## 9. Những lỗi đã gặp
- Gốc xoay sai chiều làm bộ phận văng ra ngoài khung (pendulum 15/12/2026: quả phải cần góc dương để vào trong).
- Xoay trọn vòng cả icon (spin): góc của hình vuông 16 x 16 ra tới bán kính 11,3, vượt khung 9; đừng thu góc (15/12/2026: 360 x 0,8 = 288°, icon dừng nghiêng).
- Bộ phận ở mép icon (quả lắc trái) chỉ được lệch khoảng 5°: gain lớn làm văng khỏi khung, xem cột 380 ms trên `motion:sheet`.
- Bộ phận ở Outline Duo là bản tô của bộ phận chính, không phải `tint` (anchor, umbrella): gán đúng bộ phận để nó động cùng.
- Fill Duo gộp móc và thanh (clothes-hanger), gộp vòng và thân (anchor): gán một bộ phận cho cả path.
