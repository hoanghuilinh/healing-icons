# Trang so sánh animation

Trang "Animation Healing Icons" (riêng tư): https://claude.ai/artifact/2aaSrXAb8XMQEpvMvJ44Mo (tài khoản cũ; tài khoản mới tạo trang riêng, xem `ban-giao.md` của skill icon-motion, rồi ghi link vào đây). Bên trái là chuyển động đang chạy trên web, bên phải là bản mới. Icon làm kỹ đứng đầu, có nhãn Đã duyệt, Lượt N chờ duyệt, hoặc Bản nháp.

1. Lấy bản cũ một lần cho mỗi phiên (12 MB, không commit): `scripts/motion-compare/lay-cu.sh <cu>`.
2. Sang đợt mới: thêm một mảng tên vào `LUOT` và tên đợt vào `TEN` ở `trang.js`. Linh duyệt lượt nào thì chuyển các tên đó sang `CHUAN`.
3. `node --experimental-strip-types scripts/motion-compare/dung.ts <cu> <ra>`.
4. Thử: `thu.mjs` (xem đầu file).
5. Cập nhật artifact bằng `publish_files`: chỉ gửi file đã đổi, `base_version` là bản đang chạy. Không tạo trang mới.

## Trang hai bản: trong khung và tự do

`node --experimental-strip-types --no-warnings scripts/motion-compare/tu-do.ts <ra>` dựng trang từ `motion/ky-td/` (khung trang: `tu-do.html`). Trang đang dùng: https://claude.ai/artifact/78GYoDFvnMt8AFNLBzrD9M (riêng tư).
