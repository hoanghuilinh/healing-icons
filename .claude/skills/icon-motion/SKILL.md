---
name: icon-motion
description: Làm hoặc sửa chuyển động (animation) cho icon Healing Icons theo nguyên tắc "vật tự làm việc của nó" (học từ PixilUI Icons, MIT): viết ý, chọn bộ phận, ba nhịp, gán data-part, viết keyframe trong khung 24 x 24, đủ 4 style, kiểm tra. Dùng mỗi khi Linh nhờ làm, sửa, duyệt animation icon hoặc nhập icon mới cần chuyển động.
---

# Làm chuyển động cho icon Healing

Đọc trước: `docs/HANDOFF.md`, [nhat-ky.md](nhat-ky.md) (bài học, ý đã dùng), [ho-vat.md](ho-vat.md) (công thức theo họ vật), [so-do.md](so-do.md) (số đo từ 1.490 icon). Bản gốc tiếng Anh: [pixilui/drawing.md](pixilui/drawing.md). Tra ý theo tên: `y-tuong.json`.

Linh chốt 29/12/2026: áp dụng cách làm này cho toàn bộ icon. Chỗ nào skill này khác `docs/motion-rules.md` thì theo skill này.

## 0. Quy trình hiện hành (Linh chốt 29/12/2026): mỗi lượt 5 icon, làm kỹ

Làm hàng loạt cả bộ đã thử và Linh thấy không đạt. Lớp `motion/vat/` là **bản nháp**. Bản chính là `motion/ky/<tên>.mjs`: làm riêng từng icon, không chép số từ icon khác. Đang thử điều phối (Linh đồng ý 29/12/2026): người điều phối viết ý cho cả đợt để không trùng, 3 agent làm song song mỗi agent 5 icon ([dieu-phoi.md](dieu-phoi.md)), agent khác soát độc lập, người điều phối xem lại từng ảnh. Bài học và ý đã dùng của từng icon: [nhat-ky.md](nhat-ky.md), **đọc trước mỗi lượt, ghi thêm sau mỗi lượt**.

**Trước khi viết**
1. Đọc `nhat-ky.md`. Đọc hết [pixilui/drawing.md](pixilui/drawing.md), chuẩn duy nhất. Ý động tác nghĩ từ chính hình Healing: vật này là gì, ngoài đời nó làm việc gì.
2. Đọc SVG cả 4 style. Viết một câu tả vật làm việc của nó.
3. Phép thử thay vật: câu đó có đúng với icon nào trong `nhat-ky.md` không? Có thì đổi ý.

**Viết** (`motion/ky/<tên>.mjs`, mẫu gọn nhất: `heart.mjs`, đủ bộ phận nhất: `envelope.mjs`)

4. Tách theo bộ phận thật của vật. Được dựng lại bên trong, nhưng **hình lúc nghỉ phải trùng hình gốc**; không sửa file trong `icons/`. Hai mảng tô cạnh nhau chồng ít nhất 2,7 đơn vị, phần chồng lùi vào 1,3 đơn vị so với cạnh ngoài.
5. Dụng cụ ở `_dung.mjs`: `spec` (mốc theo ms, chữ O G F P S L là đường cong), `net`, `mang`, `mo` (nhiều mảng mờ chung một lớp, không sậm chỗ chồng), `khoet` + `den` (mặt nạ: lỗ khoá, lỗ bánh răng), `AN` (chi tiết chỉ hiện lúc động, hạn chế dùng).
6. Style nào có nếp gấp hay gốc xoay ở chỗ khác thì đặt bộ phận riêng cho style đó (`napt`, `napd`, `gapd` ở phong bì), không ép dùng chung.

**Rà soát, làm trọn trước khi gửi Linh**

7. `npm run motion:ky -- <tên,tên> <thư mục ảnh>`: phải in "đạt". Lệnh đo ở cả 4 style: hình nghỉ, vượt khung, nhảy hình, sọc hở ở chỗ nối, rê chuột lại giữa chừng, chạy xong, giảm chuyển động.
   **Bản tự do** (Linh duyệt 31/12/2026, từ đợt 6 mỗi icon có cả hai bản): `motion/ky-td/<tên>.mjs` dùng lại `ve` của bản trong khung, chỉ viết lại `spec`; được tràn khung tối đa 6 đơn vị mỗi phía, thường thì từ 4 trở xuống (Linh chốt 31/12/2026; đo nhanh bằng `scripts/motion-vat/tran.cjs`), nhưng vật luôn còn nhìn thấy. Kiểm bằng `--tu-do` ở cuối lệnh trên. Nét không co giãn quá 1,2 nếu là thân vật; chi tiết đi trễ (quả lắc, dây) lệch thân không quá khoảng 14 độ để không rời nhau.
8. Mở **từng ảnh** và nhìn từng khung, cả 4 style: `<tên>.png` (24 khung), `<tên>-24.png` (24 px), `<tên>-nho.png` (16 và 20 px, nền sáng và tối), `<tên>-mau.png` (**một màu**, đúng mặc định trên web), `<tên>-lai.png` (rê chuột lại giữa chừng). Tìm: khung như hình vỡ, sợi hở ở chỗ nối, nét dày mỏng bất thường, mảnh lòi ra, động tác không nhận ra ở cỡ nhỏ. Số đo "đạt" không thay được bước này.
9. Đối chiếu từng dòng [doi-chieu.md](doi-chieu.md) (luật của PixilUI) với số của từng icon. Đặt cạnh ảnh của 5 icon chuẩn (trash, bell, lock, folder, download). Nói ra chỗ yếu nhất của **mỗi** icon, sửa, chạy lại bước 7 và 8. Ít nhất hai lượt; sửa một style thì xem lại cả 4.
   Icon PixilUI cùng tên (`scripts/motion-vat/so-pixil.cjs`) chỉ để tham khảo **độ mạnh và nhịp** khi soát. Không lấy ý, không bắt buộc (Linh chốt 29/12/2026: `drawing.md` là chuẩn duy nhất).
   Chạy thêm `scripts/motion-vat/khung.cjs` (mỗi 4 ms, bắt được cả lệch 0,03 đơn vị mà `motion:ky` bỏ sót).
10. **Soát độc lập**: giao một agent mới (chỉ soát, không sửa), chỉ đưa hình, mã và luật (`pixilui/drawing.md`, luật khung 24, 4 style, 5 icon chuẩn), dặn không đọc `nhat-ky.md`, `doi-chieu.md`, lịch sử git, không nói đã sửa gì. Tự kiểm chứng từng lỗi nó báo rồi mới sửa. Sửa bất kỳ chỗ nào thì chạy lại từ bước 7.
11. Đưa lên trang so sánh (`scripts/motion-compare/README.md`), nhãn "Lượt N, chờ duyệt". Ghi `nhat-ky.md`, `docs/HANDOFF.md`, commit, push.

**Báo Linh:** bảng icon và động tác, kèm bảng đã kiểm, chưa kiểm. Không nói "đã rà soát" hay "đạt" cho mục chưa làm. Chờ Linh duyệt rồi mới sang lượt sau.

**Chưa kiểm được trong phiên cloud:** cảm giác khi chạy thật, Safari, Firefox.
**Chưa làm:** nối `motion/ky/` vào web, gói npm, Animated SVG, Lottie. Mỗi hình trên trang cần tên mặt nạ riêng (chữ `ID` trong `ve` là chỗ giữ), và phần tử động có thể nằm trong `mask` hay `g[data-lop]` (`movers` ở `motion-runtime.ts` đã xử lý; `motion-export.ts`, `motion-css.ts`, `motion-lottie.ts` thì chưa).

## 1. Năm luật gốc

1. **Vật tự làm việc của nó.** Viết một câu tả vật và việc nó làm trước khi viết số: "Nắp thùng rác bật mở rồi sập xuống". Không viết được câu này thì chưa làm. Bộ phận chính phải động; chỉ một chi tiết nhỏ nhúc nhích là chưa đủ; cả icon phóng to, mờ dần hay rung là lười.
2. **Ba nhịp.** Lấy đà (ngược chiều, nhỏ) > làm (một động tác lớn, rõ) > lắng (lố một lần rồi nghỉ). Không nảy đi nảy lại; ngoại lệ là vật thật sự đu đưa (chuông, cây, lá cờ).
3. **Vật bị chạm thì phản ứng, trễ một chút.** Rơi thì mặt đất lún, nắp sập thì thùng lún, đầu gật thì vai nhún. Đây là thứ làm chuyển động có trọng lượng.
4. **Mỗi vật một ý.** Thử thay vật khác vào: nếu vẫn hợp thì đó chưa phải động tác của vật này. PixilUI có 1.448 cách tả khác nhau cho 1.490 icon.
5. **Bắt đầu và kết thúc đúng hình tĩnh.** Khung cuối trùng khung đầu.

## 2. Luật riêng của Healing (thắng PixilUI khi khác nhau)

| Việc | PixilUI | Healing |
|---|---|---|
| Khung | 24, `overflow: visible` | 24, **không vượt khung dù một chút** |
| Bay ra rồi quay lại | Có | **Không.** Thay bằng: lùi lấy đà rồi lao tới và dừng gấp; hoặc nét tự xoá rồi vẽ lại (`d`) |
| Style | Một (nét) | Bốn: outline, outline-duo, fill, fill-duo |
| Trạng thái (`data-state`), lặp `data-working` | Có | Chưa làm; chỉ một lượt khi rê chuột |
| Hình | Vẽ mới | **Không sửa hình gốc**, hình lúc nghỉ phải trùng. Được dựng lại bên trong để từng bộ phận động riêng |

**Cách tạo chỗ trong khung.** Hình Healing thường chạm 1,3 tới 22,7, chỉ còn khoảng 1,3 đơn vị mỗi bên. Muốn động tác lớn thì tạo chỗ ngay trong nhịp lấy đà:
- Nén vật xuống đáy (`sy` 0,8 đến 0,88, gốc ở đáy): thùng rác, ổ khoá, hộp. Nắp hay càng có 2,7 đơn vị phía trên để bật mở.
- Thu cả vật 0,84 đến 0,9 quanh điểm treo khi đu đưa: chuông, túi.
- Dồn chuyển động vào trong: mũi tên co lại rồi lao, thay vì đi xa.

**Cùng khung 24 với PixilUI (từ 31/12/2026):** số trong `drawing.md` dùng thẳng, không nhân; gốc xoay vẫn đặt theo hình Healing. Số trong nhật ký, phiếu ý viết trước ngày này theo khung 18: quãng dịch và toạ độ nhân 4/3, góc, tỉ lệ, thời gian giữ nguyên.

## 3. Thông số

- **Thời lượng** 600 đến 1.200 ms, hay dùng nhất 850 đến 1.100. Mọi bộ phận dùng chung một thời lượng.
- **Nhịp:** lấy đà xong khoảng 15 đến 25%, đỉnh động tác khoảng 25 đến 45%, giữ 10 đến 20% nếu cần đọc được tư thế (nắp đang mở), lắng tới 80 đến 100%.
- **Biên độ:** dịch 2 đến 8; nghiêng 8 đến 30 độ; hoặc xoay trọn vòng. Co giãn 0,8 đến 1,2, trừ khi bộ phận hiện ra hay biến mất. Phản ứng chỉ 0,5 đến 1,3 đơn vị.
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
   b. Chi tiết là lỗ khoét (lỗ khoá, mũi tên trong khay, lỗ bánh răng): dùng mặt nạ `khoet`, để lỗ động riêng trên khối đặc.
   c. Chỉ có một khối: cả khối làm phiên bản đơn giản của đúng ý đó (nén rồi bật, nghiêng quanh đúng gốc), không dùng mẫu chung.
4. Nhìn lại chỗ nối giữa bộ phận động và đứng yên: không hở khe lúc nghỉ, không lòi nét phía sau.

## 5. Icon ghép

**Icon ghép (vật + dấu)** như `folder-check`, `user-lock`: vật làm động tác ngắn của nó, dấu diễn trên đó, vật phản ứng khi dấu chạm. Không cho hai động tác lớn chạy cùng lúc.

## 6. Tránh

- Cùng một động tác cho cả họ mà không có lý do. Họ `circle-*` (127 icon) và `square-*` (117): khung chỉ phản ứng, **hình bên trong** mới là vật chính.
- Phóng to tới mức nét dính thành cục đen; động tác quá nhỏ, không thấy ở 20 px.
- Lật gương chữ, số, ký hiệu tiền ở tư thế dừng. Lật qua trục như đồng xu rồi về đúng mặt thì được.
- Logo thương hiệu: không thêm động tác làm biến dạng logo.

## 7. Kỹ thuật trong repo

Bộ máy (`src/lib/motion-core.ts`) có: `tx ty r s sx sy k op d` cho bộ phận và cả icon, `up` (bộ phận mang bộ phận khác, một cấp), gốc `vb x y` hoặc `fb x% y%`, `tint`, `styles`, `fit`, `spin`. Sửa bộ máy thì chạy `motion:verify` (sau `npm run build`).

Các lớp khi build: `auto` < `custom` < `inward` < `springs` < `remade` < `vat` (nháp, đè tất cả). `motion/ky/` chưa vào build. Cú pháp bản nháp: `cu-phap.md`. Trước khi commit: `npm run lint`, `npm run typecheck`.

Không gộp vào `main` (Vercel tự deploy) cho tới khi Linh bảo.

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
