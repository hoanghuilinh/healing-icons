# Bản giao việc cho agent làm icon

Mỗi agent nhận 5 icon kèm ý (đợt đang làm: `dot-100.md`, đọc cả phần luật họ hình). Người điều phối viết ý, gom, giao agent khác soát, commit. Agent làm icon theo đúng bản này.

## Đọc trước, đọc hết
1. `pixilui/drawing.md`: chuẩn duy nhất về chuyển động. Theo từng luật.
2. `doi-chieu.md`: luật đó đổi sang khung 18 và chỗ Healing cố ý khác.
3. `nhat-ky.md`: ý đã dùng (không lặp), lỗi đã gặp (không lặp).
4. `motion/ky/_dung.mjs`, rồi `heart.mjs`, `lock.mjs`, `envelope.mjs`, `camera.mjs`, `star.mjs` để biết cách viết.

## Luật cứng
- Hình lúc nghỉ trùng khít `icons/<style>/<danh mục>/<tên>.svg` ở cả 4 style. Không sửa `icons/`.
- Không gì ra ngoài 18 x 18 ở bất kỳ lúc nào, kể cả khi rê chuột lại. Lấy chỗ bằng cách dời vật về phía còn trống trong nhịp lấy đà, không thu nhỏ cả vật.
- Mọi bộ phận chung một thời lượng 700 đến 1.000 ms và lắng xong gần cùng lúc.
- Động tác chính: dịch từ 1,5 đơn vị, hoặc nghiêng từ 8 độ, hoặc trọn vòng. Phải nhận ra ở 16 px. Co giãn 0,8 đến 1,2 trừ phần hiện ra, biến mất hay lật.
- Ba nhịp: lấy đà ngược chiều (10 đến 25%), một động tác lớn (đến khoảng 60%), lắng quá một lần rồi nghỉ. Vật bị chạm phản ứng đúng lúc chạm.
- Hình ghép từ nhiều mảnh, hay đổi bộ phận bằng `op` giữa chừng: thêm `{ tron: true }` làm tham số thứ ba của `spec(...)`. Rê chuột lại lúc đang chạy thì chạy nốt lượt đó, không nối ngang (nối ngang làm rách, nhoè). Icon một khối thì không cần.
- Không thêm chi tiết mà hình không có, trừ khi ý giao việc cho phép. Không khoét nét viền bằng mặt nạ. Hai mảng không dính thành khối ở một màu.
- Bốn style cùng một động tác, đọc rõ như nhau.
- Ý nghĩ từ hình Healing. Không mở SVG của PixilUI để lấy ý.

## Làm và tự kiểm từng icon
1. Đọc 4 SVG, tách bộ phận thật của vật, viết `motion/ky/<tên>.mjs` (có dòng `y` một câu tiếng Việt).
2. `npm run -s motion:ky -- <tên,tên> <thư mục ảnh, đường dẫn tuyệt đối>`: phải in "đạt". Tối đa 5 icon mỗi lần.
3. `NODE_PATH=$(npm root -g) node --no-warnings scripts/motion-vat/khung.cjs <tên,tên>`: mọi style "trong khung".
   Rồi `giat.cjs <tên,tên>` (cùng cách gọi): in cú giật ở 3 ms đầu và 3 ms cuối so với hình nghỉ. Cột "cuối" từ 0,25 đơn vị trở lên là phải sửa; 0,2 trở xuống là mức giữ mép đã chấp nhận. Cột "đầu" lớn là do cử động thật khởi hành nhanh thì được. Nguyên nhân hay gặp: nét vẽ bằng `d` trên cung dài bị Chromium vẽ hụt, chữa bằng cách chẻ cung thành khúc 10 độ trở xuống (hàm `chia(path)` ở `motion/ky/link-2-slash.mjs` làm sẵn), và máy chạy nhân `d` với 1,01 nên nét có `d` khác 0 lúc nghỉ phải chia `d` cho 1,01.
   Rồi `nhoe.cjs <tên,tên>` (cùng cách gọi): không in gì. In ở mốc 0,5 đến 1,5 hay các mốc âm là hình nhoè, chồng sậm hoặc nháy lúc đổi hình nghỉ và hình động; xem cuối `nhat-ky.md`.
4. Mở ảnh và nhìn từng khung: `<tên>.png`, `-nho`, `-mau`, `-lai`. Phóng to lúc nghi ngờ bằng `NODE_PATH=$(npm root -g) node --no-warnings scripts/motion-vat/phong.cjs <tên> <ms,ms,...> <ảnh.png>`.
5. Nói ra chỗ yếu nhất của icon, sửa, chạy lại 2 đến 4. Ít nhất hai lượt cho mỗi icon.

Chỉ tạo hoặc sửa file `motion/ky/<icon được giao>.mjs`. Cần đổi công cụ hay bộ máy thì báo, không tự sửa. Không commit. Chạy một lệnh trình duyệt mỗi lúc.

## Báo về, dưới 350 chữ
Mỗi icon: động tác cuối cùng và thời lượng; số lượt đã sửa; luật nào không theo trọn và vì sao; chỗ yếu nhất còn lại; mục nào chưa kiểm. Không ghi "đạt" cho việc chưa làm.
