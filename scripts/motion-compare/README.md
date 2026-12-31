# Trang so sánh animation

Trang "Animation Healing Icons" (riêng tư): https://claude.ai/artifact/2aaSrXAb8XMQEpvMvJ44Mo (tài khoản cũ; tài khoản mới tạo trang riêng, xem `ban-giao.md` của skill icon-motion, rồi ghi link vào đây). Bên trái là chuyển động đang chạy trên web, bên phải là bản mới. Icon làm kỹ đứng đầu, có nhãn Đã duyệt, Lượt N chờ duyệt, hoặc Bản nháp.

1. Lấy bản cũ một lần cho mỗi phiên (12 MB, không commit): `scripts/motion-compare/lay-cu.sh <cu>`.
2. Sang đợt mới: thêm một mảng tên vào `LUOT` và tên đợt vào `TEN` ở `trang.js`. Linh duyệt lượt nào thì chuyển các tên đó sang `CHUAN`.
3. `node --experimental-strip-types scripts/motion-compare/dung.ts <cu> <ra>`.
4. Thử: `thu.mjs` (xem đầu file).
5. Cập nhật artifact bằng `publish_files`: chỉ gửi file đã đổi, `base_version` là bản đang chạy. Không tạo trang mới.

## Trang duyệt (từ 31/12/2026, thay hai trang trên)

https://claude.ai/artifact/78GYoDFvnMt8AFNLBzrD9M (riêng tư, slug `319a9eca-b960-4c6d-9ab3-cbdf0a44214c`). Chia theo đợt, mỗi 25 icon một file dữ liệu, chỉ tải phần đang xem. Linh bấm Đạt / Cần sửa và ghi chú: đọc bằng `db_list`, collection `danh-gia` (mỗi icon một tài liệu `{ kq: "dat" | "sua", ghi }`), không sửa hay xoá dữ liệu đó.

1. Nhóm mới xong: thêm số nhóm vào `duyet.json`.
2. `node --experimental-strip-types --no-warnings scripts/motion-compare/duyet.ts <ra>`
3. `node scripts/motion-compare/duyet-thu.cjs <ra> <thư mục ảnh>`: không in lỗi, chiều rộng bằng 1280 / 375.
4. `publish_files` vào đúng slug trên, chỉ gửi file đã đổi. Không tạo trang mới.
