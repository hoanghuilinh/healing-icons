# Bản giao việc cho agent làm icon

> Từ đợt 6 (Linh duyệt 31/12/2026) mỗi icon có **hai bản**: bản trong khung `motion/ky/<tên>.mjs` và bản tự do `motion/ky-td/<tên>.mjs`. Khung 24 x 24, nét 2. File `motion/ky` đã ở khung 24; số trong nhật ký và phiếu ý viết trước ngày này theo khung 18 (quãng dịch, toạ độ nhân 4/3).

Mỗi agent nhận 5 icon kèm ý (đợt đang làm: `dot-100.md`, đọc cả phần luật họ hình). Người điều phối viết ý, gom, giao agent khác soát, commit. Agent làm icon theo đúng bản này.

## Đọc trước, đọc hết
1. `pixilui/drawing.md`: chuẩn duy nhất về chuyển động. Theo từng luật.
2. `doi-chieu.md`: số cần theo và chỗ Healing cố ý khác.
3. `nhat-ky.md`: ý đã dùng (không lặp), lỗi đã gặp (không lặp).
4. `motion/ky/_dung.mjs`, rồi `heart.mjs`, `lock.mjs`, `envelope.mjs`, `camera.mjs`, `star.mjs` để biết cách viết.

## Luật cứng
- Hình lúc nghỉ trùng khít `icons/<style>/<danh mục>/<tên>.svg` ở cả 4 style. Không sửa `icons/`.
- Không gì ra ngoài 24 x 24 ở bất kỳ lúc nào, kể cả khi rê chuột lại. Lấy chỗ bằng cách dời vật về phía còn trống trong nhịp lấy đà, không thu nhỏ cả vật.
- Mọi bộ phận chung một thời lượng 700 đến 1.000 ms và lắng xong gần cùng lúc.
- Động tác chính: dịch từ 2 đơn vị, hoặc nghiêng từ 8 độ, hoặc trọn vòng. Phải nhận ra ở 16 px. Co giãn 0,8 đến 1,2 trừ phần hiện ra, biến mất hay lật.
- Ba nhịp: lấy đà ngược chiều (10 đến 25%), một động tác lớn (đến khoảng 60%), lắng quá một lần rồi nghỉ. Vật bị chạm phản ứng đúng lúc chạm.
- Hình ghép từ nhiều mảnh, hay đổi bộ phận bằng `op` giữa chừng: thêm `{ tron: true }` làm tham số thứ ba của `spec(...)`. Rê chuột lại lúc đang chạy thì chạy nốt lượt đó, không nối ngang (nối ngang làm rách, nhoè). Icon một khối thì không cần.
- Không thêm chi tiết mà hình không có, trừ khi ý giao việc cho phép. Không khoét nét viền bằng mặt nạ. Hai mảng không dính thành khối ở một màu.
- Bốn style cùng một động tác, đọc rõ như nhau.
- Ý nghĩ từ hình Healing. Không mở SVG của PixilUI để lấy ý.

## Bản tự do (`motion/ky-td/<tên>.mjs`)
Làm sau khi bản trong khung đã sạch. Đọc `motion/ky-td/_td.mjs` và `trash.mjs`, `star.mjs`, `gift.mjs`, `user-lock.mjs` cùng thư mục.
- Dùng lại `ve` của bản trong khung (`import goc from "../ky/<tên>.mjs"`, `ve: goc.ve`), chỉ viết lại `spec` và câu `y`. Cùng ý, cùng câu chuyện; không phải chỉ nhân số lên, mà cho vật làm trọn động tác khi không còn vướng khung: nhấc cao, văng rộng, mở hẳn. Số trong `drawing.md` dùng thẳng: đi 2 đến 8 đơn vị, nghiêng 8 đến 30 độ hoặc trọn vòng, co giãn 0,8 đến 1,2.
- Được tràn khung, tối đa 4 đơn vị mỗi phía (Linh chốt 31/12/2026), khi làm nhắm khoảng 3,5; đo bằng `node --no-warnings scripts/motion-vat/tran.cjs <tên,tên>`. Vật lúc nào cũng còn nhìn thấy, không bay mất rồi bay lại. Bỏ các mẹo lấy chỗ của bản trong khung (thu nhỏ, giữ lùi ở mép).
- Mặt nạ (`khoet`) chỉ phủ từ -12 đến 36: phần động không ra quá vùng đó. Khoảng hở trong mặt nạ phải đi theo dấu như bản trong khung.
- Vật vốn không cần chỗ (nét tự vẽ, kim quay tại chỗ) thì vẫn viết file, chỉ nới phần nào thật sự được lợi; nói rõ trong báo cáo.
- Kiểm: `npm run -s motion:ky -- <tên,tên> <thư mục ảnh khác> --tu-do` phải in "đạt" (dòng "ra ngoài khung nhiều nhất" chỉ là số đo), rồi `TD=1 node --no-warnings scripts/motion-vat/giat.cjs <tên,tên>` và `nhoe.cjs` cũng vậy (biến `TD=1` là đo bản tự do, `phong.cjs` cũng nhận), rồi nhìn ảnh cả 4 style như bản trong khung.

## Lỗi phải tránh (soát hay bắt được)
Lấy đà mạnh hơn động tác chính, hoặc giật ngay khung đầu; động tác chính xong trễ hơn 60 đến 65%; bộ phận biến mất làm vật khó nhận; vật phản ứng trước khi bị chạm; bóng nhoè khi rê lại; nét mỏng đi vì mặt nạ hay co giãn; hai phần dính thành khối ở một màu; một style yếu hẳn; khe dấu tới thân dưới 0,7 hoặc quá 3 suốt lượt, ở cả 4 style; `rut` của nét bắt đầu sau khi dấu đã nhúc nhích (dấu đâm vào nét ngay 60 ms đầu); Outline Duo lộ mép nhạt khi dấu đi xa (dùng `lienNet` ở `pin-pen.mjs`); miếng khoét không trùm dư qua mép làm sót sợi mờ; bản sao chờ ngoài khung lọt sang icon bên cạnh (ẩn bằng `op`); nét mực quá ngắn chỉ thành đốm ở 24 px; càng khoá mở cách thân dưới 0,8; dấu sát mép 24 không giữ lùi 0,13 đến 0,2 lúc động ở bản trong khung. Bộ phận của dấu không trùng tên với bộ phận của thân.

Ảnh để ở thư mục nháp do điều phối giao, mỗi bản một thư mục riêng; ảnh cuối cùng của cả 5 icon phải nằm ở đó. 1 đến 3 icon mỗi lệnh `motion:ky`, giới hạn thời gian 200 giây trở lên; hết giờ hay trình duyệt sập thì chạy lại trước khi nghi icon. Hàm dùng chung thì nhập lại, đừng chép.

## Làm và tự kiểm từng icon
- Hình nghỉ: `node --experimental-strip-types --no-warnings scripts/motion-vat/nghi.ts <tên,tên>` phải in "đạt" (vài giây; nhất là lớp mờ của Outline Duo).
1. Đọc 4 SVG, tách bộ phận thật của vật, viết `motion/ky/<tên>.mjs` (có dòng `y` một câu tiếng Việt).
2. `npm run -s motion:ky -- <tên,tên> <thư mục ảnh, đường dẫn tuyệt đối>`: phải in "đạt". Tối đa 5 icon mỗi lần.
3. `NODE_PATH=$(npm root -g) node --no-warnings scripts/motion-vat/khung.cjs <tên,tên>`: mọi style "trong khung".
   Rồi `giat.cjs <tên,tên>` (cùng cách gọi): in cú giật ở 3 ms đầu và 3 ms cuối so với hình nghỉ. Cột "cuối" từ 0,33 đơn vị trở lên là phải sửa; 0,27 trở xuống là mức giữ mép đã chấp nhận. Cột "đầu" lớn là do cử động thật khởi hành nhanh thì được. Nguyên nhân hay gặp: nét vẽ bằng `d` trên cung dài bị Chromium vẽ hụt, chữa bằng cách chẻ cung thành khúc 10 độ trở xuống (hàm `chia(path)` ở `motion/ky/link-2-slash.mjs` làm sẵn), và máy chạy nhân `d` với 1,01 nên nét có `d` khác 0 lúc nghỉ phải chia `d` cho 1,01.
   Rồi `nhoe.cjs <tên,tên>` (cùng cách gọi): không in gì. In ở mốc 0,5 đến 1,5 hay các mốc âm là hình nhoè, chồng sậm hoặc nháy lúc đổi hình nghỉ và hình động; xem cuối `nhat-ky.md`.
   Rồi `node --experimental-strip-types --no-warnings scripts/motion-vat/dam.ts <tên,tên> --khe60 0.05` (thêm `--tu-do` cho bản tự do; không mở trình duyệt): không in ca nào. In ra là vật đâm vào vật khác, hoặc chỉ ở 75, 90, 120, 144 Hz, hoặc ở cả 60 Hz (từ sâu 0,15); khoảng một phần ba là báo nhầm (chạm theo ý), phóng ảnh mà xem. Không đo Fill, Outline Duo. Sửa: `tenNe` ở `open-external.mjs`, `deo` ở `obj-size-increase-x.mjs`.
4. Mở ảnh và nhìn từng khung: `<tên>.png`, `-nho`, `-mau`, `-lai`. Phóng to lúc nghi ngờ bằng `NODE_PATH=$(npm root -g) node --no-warnings scripts/motion-vat/phong.cjs <tên> <ms,ms,...> <ảnh.png>`.
5. Nói ra chỗ yếu nhất của icon, sửa, chạy lại 2 đến 4. Ít nhất hai lượt cho mỗi icon.

Chỉ tạo hoặc sửa file `motion/ky/<icon được giao>.mjs` và `motion/ky-td/<icon được giao>.mjs`. Cần đổi công cụ hay bộ máy thì báo, không tự sửa. Không commit. Chạy một lệnh trình duyệt mỗi lúc.

## Báo về, dưới 400 chữ
Mỗi icon: động tác cuối cùng và thời lượng; số lượt đã sửa; luật nào không theo trọn và vì sao; chỗ yếu nhất còn lại; mục nào chưa kiểm. Không ghi "đạt" cho việc chưa làm.
