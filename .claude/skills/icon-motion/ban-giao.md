# Bàn giao: làm tiếp animation từ nhóm 101 (31/12/2026)

Linh làm tiếp bằng tài khoản Claude khác. Hai phiên cũ đã dừng, lịch tự chạy đã tắt, mọi thứ đã push. Phiên mới không thấy hội thoại cũ, artifact cũ hay máy cũ: chỉ dựa vào repo.

## Đang ở đâu
- Xong 100 nhóm (500 icon, đợt 100 và đợt 2 đến 5) cộng 35 icon duyệt từ trước. Cả 500 đã qua `motion:ky`, soát độc lập và đo lại sau lần sửa chung cuối.
- Còn khoảng 600 nhóm: đợt 6 đến 35 trong `ke-hoach.md`. Ý đã viết sẵn cho đợt 6 (`dot-6.md`) và đợt 7 (`y-dot-7.md`); đợt 8 trở đi điều phối tự viết ý.
- Nhóm 7/1 (`code-dots`, `database-check`, `database-cloud`, `database-key`, `database-lock`) đã có bản đầu, chưa soát độc lập: việc đầu tiên của phiên B.
- `claude/motion-theo-vat` là nhánh gốc, chứa đủ cả phần của `claude/motion-phien-2`. Chưa vào `main`, chưa lên web.

## Phiên nào làm phần nào
| Phiên | Nhánh | Đợt | File ghi riêng |
|---|---|---|---|
| A (chính: giữ công cụ, gộp nhánh, trang so sánh, báo Linh) | `claude/motion-theo-vat` | 6, 8, 10... (chẵn) | `dot-6.md`, `dot-8.md`..., `nhat-ky.md` |
| B (chỉ khi Linh mở thêm) | `claude/motion-phien-2` | 7, 9, 11... (lẻ) | `tien-do-2.md`, `nhat-ky-2.md`, `y-dot-7.md`... |

Phiên B bắt đầu bằng `git merge origin/claude/motion-theo-vat` vào nhánh của mình để lấy công cụ mới. Chỉ có phiên A thì A làm hết theo thứ tự đợt. Mỗi nhánh chỉ một phiên được sửa.
Môi trường không cho push hai nhánh trên thì tạo nhánh mới từ `claude/motion-theo-vat`, push nhánh đó và báo Linh tên nhánh.

## Chuẩn bị máy
1. `git fetch origin && git checkout claude/motion-theo-vat && git pull && npm ci`. Playwright và Chromium có sẵn trong máy cloud, không cài lại. Thư mục ảnh để ngoài repo.
2. Đọc theo thứ tự ở mục "Chuẩn bị" của `phien.md`, thêm `nhat-ky-2.md` và ý của đợt sắp làm.
3. Thử công cụ bằng một icon đã xong: `npm run -s motion:ky -- bell-minus <thư mục ảnh>` phải in "đạt".

## Công cụ, theo thứ tự dùng (`N="NODE_PATH=$(npm root -g) node --no-warnings"`)
| Lệnh | Phải ra |
|---|---|
| `npm run -s motion:ky -- <tên,tên> <thư mục ảnh tuyệt đối>` | "đạt" |
| `$N scripts/motion-vat/khung.cjs <tên,tên>` | "trong khung" cả 4 style |
| `$N scripts/motion-vat/giat.cjs <tên,tên>` | cột "cuối" dưới 0,33 |
| `$N scripts/motion-vat/nhoe.cjs <tên,tên>` | không in gì |
| `$N scripts/motion-vat/phong.cjs <tên> <ms,ms> <ảnh.png>`, `gop.cjs <ra> <ảnh...>` | phóng to, ghép ảnh để nhìn |
| `node scripts/motion-vat/nhap-tu.cjs <commit>` | danh sách icon phải kiểm lại khi sửa file dùng chung |
| `scripts/motion-vat/kiem-lo.sh <danh sách> <thư mục ảnh>` | kiểm nhiều icon, chạy nền |

Báo giả đã biết: năm `*-bookmark` báo "văng khỏi khung" lúc 858 ms (viền mờ ở khung cuối).

## Trang so sánh trên tài khoản mới
Trang cũ riêng tư của tài khoản cũ, tài khoản mới không mở được. Phiên A tạo một trang mới, riêng tư, một lần:
1. `scripts/motion-compare/lay-cu.sh <cu>` rồi `npm run -s motion:compare -- <cu> <ra>`.
2. Thêm mỗi đợt xong thành một mảng trong `LUOT` và tên trong `TEN` ở `trang.js`.
3. Thử bằng `thu.mjs`, rồi tạo artifact từ thư mục `<ra>` (`publish_files`). Ghi link mới vào `scripts/motion-compare/README.md`. Các lần sau chỉ gửi file đổi vào đúng trang đó.

## Ghi nhớ của Linh (tài khoản mới không có sẵn)
- Trả lời tiếng Việt, ngắn; không dùng dấu gạch ngang dài (U+2014) ở bất kỳ đâu. Người chưa nêu đại từ thì gọi trung tính.
- `pixilui/drawing.md` là chuẩn duy nhất, theo 100%; ý lấy từ hình Healing. Đủ 4 style, xem bằng mắt, soát độc lập.
- Tuyệt đối không vượt khung 24 x 24, không dùng `overflow: visible`, không cho icon bay ra rồi bay lại, không để icon gần như đứng yên.
- Không sửa, không xoá `icons/`. Sáu icon `loader` đến `loader-6` để trống có chủ đích, không làm. 11 icon mới ở nhóm More trong Figma chưa đưa lên web.
- Icon giao diện chỉ dùng bộ Healing (`<UiIcon>`), không thư viện khác, không emoji.
- Không merge vào `main`, không mở PR, không deploy, không đăng npm khi Linh chưa bảo (merge là tự deploy).
- Không commit file mẫu Linh gửi hay `references/`.
- Không ghi nói quá: chưa kiểm thì nói chưa kiểm.

## Việc còn treo
- `user-lock`: khe càng khoá với thân chỉ 0,53 lúc 370 ms (chuẩn 0,8): nới như `box-lock`.
- Bản nới khe của 7 icon ổ khoá và các sửa cuối ở nhóm 16 (quả cầu, `window-shield`, `lightbulb-sparkle`) chưa có agent độc lập soát lại.
- Yếu ở 16 px, nên làm mạnh hơn nếu Linh góp ý: `users-link`, `users-key`, `user-key`, `table-search`, `people-alert`, `calendar-link`, `globe-lock`, `globe-search`, `truck-clock`, `truck-search`, `box-pin`, `suitcase-settings`, `side-profile-question` (Fill).
- Hỏi Linh: `hexagon-sparkle` đốm lệch tâm, `house-pen` Fill bút sát mép dưới (hình gốc, đang giữ nguyên).
- Chưa kiểm: Safari, Firefox, cảm giác rê chuột thật.
- Để sau khi Linh bảo: nối `motion/ky/` vào web, gói npm, Animated SVG, Lottie; đưa bản sửa lỗi rê chuột lại lên web.

## Kinh nghiệm về tốc độ
Một agent làm 5 icon mất 10 đến 32 phút, soát 10 icon mất 7 đến 18 phút; một phiên 3 agent song song được khoảng 25 icon mỗi giờ. Hạn mức tuần của gói thường hết trước. Hết hạn mức 5 giờ thì agent dừng giữa chừng: nhắn tiếp đúng agent đó, không làm lại từ đầu.
