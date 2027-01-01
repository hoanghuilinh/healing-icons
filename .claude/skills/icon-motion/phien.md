# Bản làm việc của một phiên điều phối

Linh muốn mọi icon được làm liên tục, chất lượng như 35 icon đã duyệt, theo trọn `pixilui/drawing.md`. Phiên điều phối chia việc cho agent, tự xem hình, giao người khác soát, lưu. Phần được giao: bảng trong `ke-hoach.md`.

## Chuẩn bị
- `npm ci`. Trình duyệt và Playwright có sẵn, không cài lại.
- Đọc hết: `ban-giao.md`, `SKILL.md`, `pixilui/drawing.md`, `doi-chieu.md`, `dieu-phoi.md`, `dot-100.md` (luật họ hình và ý), `nhat-ky.md`, `ke-hoach.md`. Xem vài file trong `motion/ky/`.
- Ảnh kiểm để ngoài repo (thư mục nháp), đường dẫn tuyệt đối.

## Vòng làm cho mỗi nhóm 5 icon
1. **Ý:** đọc hình thật, viết một dòng ý cho mỗi icon. Họ có dấu phụ dùng động từ chung trong `dot-100.md`; dấu chưa có động từ thì đặt một lần, ghi vào nhật ký, dùng cho mọi họ. Icon không phải dấu phụ: động tác từ chính vật, không lặp nhau.
2. **Làm:** một agent mới mỗi nhóm, giao theo `dieu-phoi.md`, nêu ý, 2 đến 4 icon đã duyệt gần nhất để làm mốc, thư mục ảnh, và các lỗi hay gặp bên dưới.
3. **Tự xem:** điều phối mở dải khung hình cả 4 style của từng icon (`gop.cjs` ghép nhiều dải), lưu nhóm bằng một commit rồi push.
4. **Soát độc lập:** một agent khác, chỉ đọc, 5 đến 10 icon mỗi lượt, đọc `drawing.md` và `doi-chieu.md`, không đọc nhật ký hay lịch sử git. Báo lỗi chắc chắn, chỗ nghi, giá trị đo, thấy được ở 24 px không, và kết luận: sẵn sàng, sửa nhỏ, làm lại. So cả anh em cùng họ.
5. **Sửa:** gửi lại đúng agent đã làm (SendMessage). Icon có sửa động tác thì soát lại lần hai; sửa số nhỏ thì điều phối tự xem ảnh phóng to.
6. Chỉ ghi "xong" khi: `motion:ky` in "đạt", `khung.cjs` trong khung cả 4 style, `giat.cjs` cuối dưới 0,33, `nhoe.cjs` sạch, đã soát độc lập, mọi lỗi chắc chắn đã sửa, điều phối đã nhìn. Còn chỗ không theo trọn luật thì ghi rõ.

Tối đa 3 agent mở trình duyệt cùng lúc mỗi máy, 5 icon mỗi lệnh kiểm. Chạy liền các nhóm, không chờ người duyệt giữa chừng.

## Lỗi hay gặp
Lấy đà mạnh hơn động tác chính; động tác chính xong sau 60 đến 65%; bộ phận biến mất làm vật khó nhận (dấu tích trống trơn cũng tính); vật phản ứng trước khi bị chạm; bóng nhoè khi rê lại; nét mỏng đi vì mặt nạ hay co giãn; hai phần dính thành khối ở một màu; một style yếu hẳn. Dấu phụ chạm x = 24 hay y = 24: trình duyệt vẽ rộng thêm 0,13 lúc chạy, giữ dấu vào trong 0,13 đến sát cuối như `folder-check.mjs`.

## Ba phiên cùng làm (Linh duyệt 31/12/2026: làm thẳng các đợt, không chờ duyệt giữa đợt)
| Phiên | Nhánh | Đợt | File ghi riêng |
|---|---|---|---|
| A (điều phối chính, giữ công cụ, gộp nhánh, trang so sánh, báo Linh) | `claude/motion-theo-vat` | 6, 9, 12, 15... | `dot-6.md`, `dot-9.md`..., `nhat-ky.md` |
| B | `claude/motion-phien-2` | 7, 10, 13, 16... | `y-dot-7.md`, `y-dot-10.md`..., `tien-do-2.md`, `nhat-ky-2.md` |
| C | `claude/motion-phien-3` (tạo từ `claude/motion-theo-vat`) | 8, 11, 14, 17... | `y-dot-8.md`, `y-dot-11.md`..., `tien-do-3.md`, `nhat-ky-3.md` |

- **Linh quyết định 01/01/2027: rút còn hai phiên** vì ba phiên luôn hết hạn mức 5 giờ. C làm trọn đợt 11 rồi dừng; B làm xong đợt 10, sửa `folder-2`, `folder-send`, `license`, `lasso-sparkle` (đợt 7), rồi đợt 13, 15, 17... (số lẻ); A làm 12, 14, 16... (số chẵn). Bảng trên chỉ còn đúng tới đợt 13.
- Mỗi nhánh chỉ một phiên push. B và C bắt đầu, và trước mỗi đợt mới, chạy `git fetch origin claude/motion-theo-vat && git merge --no-edit FETCH_HEAD`. Phiên A gộp nhánh B, C về sau mỗi đợt.
- Mỗi icon hai bản, giao theo `dieu-phoi.md`, soát theo `soat.md`; ghép ảnh nhiều icon bằng `scripts/motion-vat/dai.py`.
- Nhóm đầu tiên của B và C: xong thì push, nhắn phiên A, chờ A xem rồi mới coi cách làm là đạt; trong lúc chờ thì viết ý và làm nháp nhóm kế tiếp.
- Xong mỗi đợt: push, nhắn phiên A một tin ngắn (nhóm đã xong, icon còn yếu, chỗ lệch luật, mục chưa kiểm), rồi sang đợt kế tiếp của mình. Báo Linh là việc của A.
- Hàm dùng chung: chỉ phiên có icon chứa hàm được sửa. Cần đổi hàm hay công cụ của phiên khác thì nhắn A.
- Hết hạn mức: không dùng phần tính thêm tiền. Mỗi phiên có một lịch nhắc mỗi giờ (phiên A đã đặt cho cả ba, Linh duyệt 31/12/2026: phút 19, 31, 43) để tự làm tiếp sau khi hạn mức đặt lại; được nhắc mà việc vẫn đang chạy thì bỏ qua. Xong hết phần được giao thì tắt lịch.

## Giới hạn
- Chỉ sửa `motion/ky/<icon được giao>.mjs`, `motion/ky-td/<icon được giao>.mjs` và file ghi riêng của phiên. Không sửa `icons/`, bộ máy, công cụ, web, gói npm. Thấy cần thì báo phiên 1.
- Chỉ push nhánh của mình. Không merge, không mở PR, không deploy.
- Không dùng dấu gạch ngang dài ở bất kỳ đâu.
- Trước mỗi nhóm mới, xem `get_session` (không tham số): `rate_limit_info.isUsingOverage` là true thì không giao thêm việc, vì phần đó có thể tính tiền ngoài gói; ghi tiến độ và chờ lần đặt lại. Hết hạn mức giữa chừng: khi được đánh thức thì đọc file tiến độ và `git log`, làm tiếp chỗ dở.
- Ghi tiến độ sau từng nhóm để phiên khác hoặc lần sau tiếp được.

## Mốc duyệt
Từ 31/12/2026 Linh cho làm thẳng: xong đợt này sang đợt kế tiếp, không dừng chờ duyệt. Linh góp ý lúc nào thì sửa lúc đó. Mọi giới hạn khác giữ nguyên (không merge `main`, không mở PR, không deploy, không đăng npm).

**31/12/2026:** phiên A đã xem và duyệt cách làm nhóm 7/1 (phiên B) và 8/1 (phiên C); hai phiên đi thẳng tới hết đợt, xong đợt thì nhắn A gộp nhánh. Để cuối đợt nếu dư thời gian: `database-cloud`, `notes` trong khung còn nhẹ ở 24 px.
