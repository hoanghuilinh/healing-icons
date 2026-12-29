# Trang so sánh animation

Trang "Animation Healing Icons" (riêng tư): https://claude.ai/artifact/2aaSrXAb8XMQEpvMvJ44Mo . Bên trái là chuyển động đang chạy trên web, bên phải là bản mới. Icon làm kỹ đứng đầu, có nhãn Đã duyệt, Lượt N chờ duyệt, hoặc Bản nháp.

1. Lấy bản cũ một lần cho mỗi phiên (12 MB, không commit): tạo worktree ở `origin/main`, chạy `node --experimental-strip-types scripts/icons-build.ts`, rồi chép `src/generated/icons.json` thành `<cu>/icons.json` và file `public/data/motion.<hash>.json` thành `<cu>/motion.json`.
2. Sang lượt mới: thêm 5 tên vào mảng `LUOT` ở `trang.js`. Linh duyệt lượt nào thì chuyển các tên đó sang `CHUAN`.
3. `node --experimental-strip-types scripts/motion-compare/dung.ts <cu> <ra>`.
4. Thử: `thu.mjs` (xem đầu file).
5. Cập nhật artifact bằng `publish_files`: chỉ gửi file đã đổi, `base_version` là bản đang chạy. Không tạo trang mới.
