# Bản giao việc cho agent soát độc lập (chỉ đọc, không sửa file nào trong repo)

Đọc `pixilui/drawing.md` và `doi-chieu.md`. KHÔNG đọc `nhat-ky*.md`, `dot-*.md`, `tien-do*.md`, lịch sử git.

Mỗi icon có hai bản: `motion/ky/<tên>.mjs` (không gì vượt khung 24 x 24) và `motion/ky-td/<tên>.mjs` (tự do: ra ngoài khung tối đa 4 đơn vị mỗi phía, khi làm nhắm khoảng 3,5; vật luôn còn nhìn thấy, không bay mất). Hình lúc nghỉ trùng `icons/<style>/<danh mục>/<tên>.svg`, đủ 4 style.

## Nhìn và đo
- Ảnh có sẵn trong thư mục được giao: `<tên>.png` (24 khung x 4 style, mỗi style 2 hàng: Outline, Outline Duo, Fill, Fill Duo), `-24`, `-nho` (16, 20 px), `-mau` (một màu, đúng mặc định trên web), `-lai` (rê chuột lại; ảnh rất dài, cắt ra xem từng đoạn). Mở bằng Read, nhìn từng khung cả 4 style, cả hai bản.
- Phóng to: `node --no-warnings scripts/motion-vat/phong.cjs <tên> <ms,ms> <ảnh.png, đường dẫn tuyệt đối trong thư mục nháp>`; thêm `TD=1` phía trước cho bản tự do.
- Hình nghỉ: `node --experimental-strip-types --no-warnings scripts/motion-vat/nghi.ts <tên,tên>` phải in "đạt". Tràn khung: `node --no-warnings scripts/motion-vat/tran.cjs <tên,tên>`.
- Đo khe dấu tới thân suốt lượt ở cả 4 style, cả hai bản: 0,7 đến khoảng 3 đơn vị. Một lệnh trình duyệt mỗi lúc.

## Soát từng icon
Người lạ nhận ra vật và động tác ở 24 px không; ba nhịp (lấy đà nhỏ hơn động tác chính, xong 10 đến 25%; động tác chính xong khoảng 60%, tối đa 72%); biên độ theo số; vật bị chạm phản ứng đúng lúc; khung nào vỡ, hở, dính khối ở một màu, nét dày mỏng, mẩu rời, gai; bộ phận biến mất; style nào yếu hẳn; bốn style cùng một động tác; Outline Duo lộ mép nhạt khi dấu đi xa; bản tự do có thật sự khác và tự nhiên hơn, không chỉ nhân số; anh em cùng họ có trùng nhau không.

## Báo, dưới 600 chữ, tiếng Việt, không dùng ký tự gạch ngang dài
Mỗi icon mỗi bản một kết luận (sẵn sàng / sửa nhỏ / làm lại), lỗi chắc chắn (ms, style, số đo), chỗ nghi, thấy được ở 24 px không, cách sửa gợi ý. Chỉ báo điều đã nhìn hoặc đo; không khen chung chung.
