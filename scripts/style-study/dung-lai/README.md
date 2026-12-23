# Dựng lại hình mẫu để học style

Bộ công cụ dựng lại một hình 3D từ con số 0 trong Blender (bpy, Cycles) rồi so với hình mẫu, để biết chắc đã hiểu đúng tư thế, khối, vật liệu và ánh sáng của style. Hình mẫu, công thức dựng từng hình và kết quả không nằm trong repo này.

- `chuan_mau.py`: đưa mọi hình mẫu về cùng khung 1024 (và bản nét 2048).
- `khop.py`: đọc mốc trên ảnh (điểm, cạnh, elip, cung, viền) rồi giải tư thế vật; giải chung hai góc nhìn của cùng một vật.
- `lo.py`: dựng khối theo tư thế đã giải, vật liệu, sticker, nắn viền; dàn 4 hộp đèn (trái, phải, trên, dưới) trên nền đen; tự giải độ mạnh đèn, màu và độ bóng cho khớp mẫu.
- `lam.py <tên> khoi|nhap|cuoi`: xem khối, bản nháp có điểm so sánh, bản cuối. Máy chạy tối đa 2 hình cùng lúc.
- `toi_uu.py <bộ.kiểu.vật>`: tự thử các số đo trong bảng `THAM` của công thức và giữ số khớp mẫu nhất trên mọi góc nhìn, không cần nhìn bằng mắt.
- `me.sh <danh sách>`: dựng nháp rồi bản cuối cho nhiều hình.
- `can_dan.py`: đo dàn đèn của một bộ từ vài hình đã dựng xong. Kết quả đo nằm ở `den/`.
- `xem.py`, `soi.py`, `ghep3.py`, `bang_diem.py`: xem mẫu có lưới toạ độ, phóng to so sánh, ghép ba hình, bảng điểm.

Đặt biến `HOC` là thư mục làm việc (kết thúc bằng `/`), bên trong có `goc/` chứa các file này, `s1/` chứa `hl3d.py` và `chatlieu.py`, `z2/` chứa hình mẫu đã bung.
