# Đợt 4 (phiên 1): 100 icon có dấu phụ, họ table, trash, window, filter, magnifier, link, calendar, input, shield, presentation, suitcase

> Số đo trong file này viết trước 31/12/2026 theo khung 18 x 18. Khung nay là 24 x 24: quãng dịch và toạ độ nhân 4/3; góc, tỉ lệ, thời gian giữ nguyên.

Đọc trước: luật họ hình ở đầu `dot-100.md`. Danh sách nhóm ở `ke-hoach.md`, mục "Đợt 4". Động từ dấu phụ: `dot-100.md`, `dot-2.md`. Ý viết từ hình thật, là điểm xuất phát; hình hợp hơn thì đổi và nói lý do.

## Cách thân phản ứng (một động tác nhỏ, đúng lúc dấu chạm; giữ y như icon đã xong của họ)
- `table-*`: như `table-download`, `table-lock`: đường kẻ dịch nhường chỗ ở phía dấu.
- `window-*`: như `window-download`, `window-refresh`, `window-user`: thanh tiêu đề giữ, khung lún, hai chấm nháy lần lượt.
- `calendar-*`: như `calendar-check`, `calendar-clock`, `calendar-heart`, `calendar-plus`: lịch đung đưa treo trên hai khoen.
- `suitcase-*`: như `suitcase-refresh`, `suitcase-search`...: vali và quai theo tính đã đặt ở đó, quai theo trễ.
- `magnifier-*`: như `magnifier-plus`, `magnifier-minus`: kính lia, dấu trong kính diễn khi kính dừng.
- `filter-*`: như `filter`: phễu nén rồi nở, đáy phễu nhả. `filter-2-*` gọn hơn, thân vuông.
- `link-*`: như `link`: hai mắt xích kéo nhau. `*-slash`: vạch chém, hai mắt văng nhẹ ra hai phía rồi khớp lại.
- `input-password-*`: các chấm nhấp nhô như đang gõ, rồi dấu ở góc trả lời; mỗi dấu một kết quả (đúng gật, sai lắc ngang).
- `shield-*`: như khiên ở `shield-user`: giơ lên chắn, dừng gấp; dấu ở trong chạy khi khiên đứng.
- `presentation-screen-*`: bảng treo trên một điểm giữa cạnh trên, đung đưa quanh điểm đó; chân đứng yên hoặc rung nhẹ.
- `bell-minus`, `clock-*`, `globe-*`, `lock-key`, `trash-*`, `image-*`: thân như `bell`, `clock`, `globe`, `lock`, `trash`, `image`.

## Ý riêng
- `table-user`: người trồi lên trước bảng, đường kẻ dạt.
- `trash-slash`: vạch chém, nắp bật rồi sập. `trash-xmark`: nắp nhấc, dấu nhân rơi vào thùng và xoay, nắp đóng, thùng nhún.
- `magnifier-alert`, `magnifier-check`, `magnifier-star`: dấu nằm ngay chỗ vành kính hở, nên dấu bật thì vành khép hoặc giật; `magnifier-check` nét tích vẽ xuyên ra ngoài vành. `magnifier-sparkle`: đốm bùng giữa kính như vừa soi thấy.
- `broom-sparkle`: chổi quét một nhát theo cung, đốm loé sau vệt quét. `eraser-sparkle`: tẩy chà ngang trên đường kẻ, đốm bùng ở góc. `paintbrush-sparkle`: cọ quệt, đốm loé lần lượt.
- `image-minus`, `image-plus`: núi trồi hoặc hụp, mặt trời nhích theo dấu.
- `paragraph-check`: các dòng chữ chạy ra lần lượt rồi nét tích đóng. `text-a-sparkle`, `text-sparkle`: chữ nhún, đốm loé quanh lần lượt.
- `calendar-dots`: ba chấm nhảy sóng. `calendar-pen`: bút viết một nét ở chỗ hở. `calendar-user`: người trồi lên.
- `circle-dashed-clock`, `circle-dotted-clock`: vòng nhích đúng bước lặp theo nhịp kim. `clock-minus`, `clock-plus`: kim lùi hoặc tiến một nấc theo dấu.
- `hourglass-clock`: đồng hồ cát lật nửa vòng (chỉ khi hình trùng lại), kim quét. `stopwatch-bolt`: nút bấm lún, tia sét giật. `hand-2-shield`: bàn tay đẩy tới, khiên giơ.
- `lock-key`: chìa vặn, vòng khoá bật rồi sập. `scan-lock`: bốn góc khung khép lại quanh ổ khoá, vòng khoá sập.
- `shield-alert`: khiên giơ, dấu than gõ. `shield-check`: khiên giơ, nét tích đóng. `shield-slash`: khiên bị chém, hai nửa rời nhẹ.
- `globe-lock`, `globe-search`: kinh tuyến quay trong quả cầu, dấu ở góc chốt lại hoặc soi.
- `lightbulb-sparkle` (trong bóng là tia sét): tia giật, bóng loé sáng (nở nhẹ), đui rung.
- `presentation-screen-play`: tam giác lao tới, bảng đung đưa. `presentation-screen-link`: xích giật căng kéo góc bảng.

## Tiến độ
- Nhóm 1, 2: xong (sau soát sửa `trash-xmark`: dấu nhân xoay một phần tư vòng thay vì nửa vòng để không hai lần thành dấu cộng). Biết mà để: `table-rows-plus` Fill có vệt mảnh ở mép phải hàng dưới một khung hình (305 và 535 ms); thân bốn icon table còn lại phản ứng gần giống nhau, khác nhau nhờ dấu. Nhóm 3 đã viết (phễu dùng chung: `pheu` ở `filter-minus.mjs`, `pheu2` ở `filter-2-minus.mjs`), nhóm 4 đã viết (vành kính hở `vanhHo` ở `magnifier-check.mjs`); cả hai nhóm xong. Nhóm 7, 8 xong (thân lịch `lich`, `treo` ở `calendar-alert.mjs`). Nhóm 14 đã viết (khiên `thanKhien`, `gioLen` ở `shield-alert.mjs`). Nhóm 14, 15 xong. Để sau khi làm lại họ khoá: `calendar-lock` (khe móc khoá 0.3 đến 0.4), `file-lock` cần đo khe đầu móc với thân khoá (ảnh `ky100/soat-d4-1415`). Nhóm 10, 11 xong. Nghi ngờ, để sau: `calendar-plus` fill-duo có dải mảnh dưới đầu lịch lúc 210 đến 420 ms. Nhóm 12 đã viết (mặt đồng hồ `matDongHo` ở `clock-minus.mjs`). Nhóm 17 đã viết (bảng `veBang`, `giaBang` ở `presentation-screen-check.mjs`). Nhóm 17 xong. Nhóm 12 xong. Nhóm 19 xong. Nhóm 18 xong (ảnh `ky100/soat-d4-1819`) (`giua`, `chuan` ở `suitcase-alert.mjs`). Nhóm 20 đã sửa sau soát; `suitcase-plus` đổi động tác nên soát lại cùng nhóm 16 (`giuaDang` ở `suitcase-plus.mjs`; pen, pin nhập từ đó). Nhóm 16, 20 xong (ảnh `ky100/soat-d4-16`, `ky100/d4-16b`) (quả cầu `quayCau`, `veKinh` ở `globe-lock.mjs`). Đổi chỗ: `presentation-screen-sparkle` chuyển sang nhóm 20, `suitcase-clock` sang nhóm 18, `suitcase-lock` sang nhóm 19. Nhóm 13 đã viết (ô mật khẩu `oNhap`, `goCham` ở `input-password-alert.mjs`). Nhóm 9 đã viết (nhấc trang `nhac` ở `calendar-cloud.mjs`). Nhóm 9, 13 xong (ảnh `ky100/soat-d4-913`). Nhóm 6 xong. Nhóm 5 xong (thân ảnh `veTranh` ở `image-minus.mjs`, thân xích `veXich` ở `link-minus.mjs`, vạch cắt `chemXich` ở `link-2-slash.mjs`). Hết đợt 4 thì dừng chờ Linh duyệt (mốc 100 nhóm)..
