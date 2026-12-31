# Phiếu giao việc chung của phiên 2

> Số đo trong file này viết trước 31/12/2026 theo khung 18 x 18. Khung nay là 24 x 24: quãng dịch và toạ độ nhân 4/3; góc, tỉ lệ, thời gian giữ nguyên.

Người điều phối chỉ gửi nhóm, thư mục ảnh và điều riêng; phần còn lại ở đây.

## Agent làm icon
1. Đọc `dieu-phoi.md` rồi đọc hết những gì nó yêu cầu (`pixilui/drawing.md`, `doi-chieu.md`, `nhat-ky.md`, `_dung.mjs` và icon mẫu); thêm `nhat-ky-2.md`, luật họ hình ở đầu `dot-100.md`, "Lỗi hay gặp" ở `phien.md`, ý của nhóm trong file `y-dot-*.md`.
2. Mở file của anh em cùng thân và cùng dấu đã có trong `motion/ky/` (chỉ đọc). Cùng dấu thì cùng động từ và nhịp; cùng thân thì cùng cách phản ứng. Vẫn viết số theo hình thật của từng icon.
3. Ảnh và script nháp chỉ ghi trong thư mục riêng được giao. Có agent khác đang mở trình duyệt: một lệnh trình duyệt mỗi lúc, chỉ dừng tiến trình do mình mở.
4. Đo khe hở giữa các phần (`NODE_PATH=$(npm root -g) node .claude/skills/icon-motion/khe.cjs <tên,tên>`, Outline, mỗi 10 ms, không tính mặt nạ) ở mọi lúc, kể cả lấy đà: dưới 1 đơn vị là dính ở 16 px (trừ khi hình gốc vốn hẹp hơn). Lấy đà nhỏ hơn động tác chính. Dấu tích luôn còn khuỷu, dấu nhân luôn còn chữ X.
5. Mỗi icon ít nhất hai lượt sửa. Sau lần sửa cuối, chạy lại `motion:ky` và `khung.cjs`, mở lại ảnh 4 style, `-nho`, `-mau`, `-lai`.
6. Chỉ tạo hoặc sửa file icon được giao trong `motion/ky/`. Không commit. Không dùng dấu gạch ngang dài. Báo về theo mẫu cuối `dieu-phoi.md`, dưới 350 chữ.

## Agent soát độc lập
1. Chỉ đọc trong repo. Đọc `pixilui/drawing.md`, `doi-chieu.md`. Không đọc `nhat-ky*.md`, `tien-do-2.md`, `y-dot-*.md`, `dot-*.md`, lịch sử git.
2. Mốc đã duyệt để so độ mạnh và độ sạch: trash, bell, lock, folder, download, envelope, clock, và anh em cùng họ dấu.
3. Tối đa 5 icon mỗi lệnh, một lệnh trình duyệt mỗi lúc: `npm run -s motion:ky -- <tên,tên> <thư mục ảnh>`; `NODE_PATH=$(npm root -g) node --no-warnings scripts/motion-vat/khung.cjs <tên,tên>`; nhìn từng khung `<tên>.png`, `-nho`, `-mau`, `-lai`; phóng to `NODE_PATH=$(npm root -g) node --no-warnings scripts/motion-vat/phong.cjs <tên> <ms,...> <ảnh.png>`.
4. Đối chiếu từng luật với số trong file: một ý đúng với vật, ba nhịp và mốc %, lấy đà nhỏ hơn động tác chính, vật bị chạm phản ứng đúng lúc, lắng quá một lần, thời lượng, biên độ, co giãn 0,8 đến 1,2, gốc xoay, bốn style cùng động tác và rõ như nhau, nét không dày mỏng, khe hở (dưới 1 đơn vị là đáng nghi), không vỡ hình, khung đầu cuối là hình tĩnh.
5. Lỗi sửa được bằng số hay path nhỏ: thử trên bản sao trong thư mục riêng, đo lại, để file đã thử ở `<thư mục riêng>/thu/motion/ky/<tên>.mjs` (chỉ file có đổi và đã chạy đủ `motion:ky`, `khung.cjs`).
6. Mỗi icon báo: lỗi chắc chắn (ms, style, số đo); chỗ nghi; câu tự tả động tác khi chỉ nhìn ảnh, đọc được ở 16 và 24 px không; kết luận sẵn sàng, sửa nhỏ, làm lại. Cuối: cặp nào giống nhau quá. Không bịa lỗi, không bỏ qua lỗi thật. Dưới 1.000 chữ, không dùng dấu gạch ngang dài.
