# Học một style từ file mẫu

Dùng khi Linh gửi zip mẫu (mỗi zip một style). Mẫu chỉ để học hình khối, vật liệu, ánh sáng, màu; icon mới vẽ từ bản 2D của mình, không chép lại hình trong mẫu. Mẫu và ảnh chụp mẫu không đưa vào repo.

## Các bước
1. **Mở và đo.** `python -I scripts/style-study/hoc.py hoc <file.zip> <thư mục ngoài repo>`: mở zip an toàn, kiểm kê, xếp bảng xem nền sáng và tối, đo hướng sáng, chuyển sắc, mép, đốm bóng, bóng đổ, độ trong, hạt, bo góc, độ dày, bảng màu; với SVG thì đọc cả cấu trúc lớp. File 3D (.blend .glb .fbx .obj .stl .usdz): `python scripts/style-study/ba-chieu.py <file> <thư mục ra>`, lấy đúng thông số vật liệu, đèn, máy quay.
2. **Nhìn.** Xem hết bảng xem, mở to ít nhất 10 hình khác loại, nhất là hình trong thư mục `thich-nhat`.
3. **Viết phiếu style** (mẫu ở dưới). Mỗi mục kèm số đo hoặc tên hình làm chứng.
4. **Chọn máy dựng.**
   - Vector nhiều lớp chuyển sắc: bộ vẽ 2.5D (`scripts/icon-2-5d/`).
   - Vật liệu thật (kính, kim loại, lông, đất sét): Blender, bắt đầu từ chất gần nhất trong `vat-lieu.py`.
   - Hình đã có trong bộ 3D: lấy khối bằng `xuat-khoi.mjs` rồi thay chất liệu, không dựng lại. Khối `clay` có mắt và miệng, khối `armor` thì không.
5. **Dựng 12 hình mẫu**, đúng danh sách dưới, để mọi style so được với nhau.
6. **So.** Đo hình mình bằng cùng công cụ rồi `hoc.py so <mẫu> <mình>`; mục nào LỆCH thì sửa, hoặc ghi lý do. Sau đó đặt cạnh mẫu ở 256, 48 và 24 px, nền sáng và tối. Hai vòng sửa rồi mới gửi.
7. **Gửi Linh** một trang riêng: mỗi style một cột, 12 hàng, kèm phiếu style, có chỗ đánh dấu hình chưa ưng.
8. **Linh chọn rồi mới nhân rộng:** 48 hình, sau đó từng danh mục theo bộ 2D. Chưa chọn thì không đụng tới bộ 2.5D và 3D đang có.

## 12 hình mẫu
| Icon | Thử cái gì |
|---|---|
| `gift` | mặt phẳng, cạnh bo, hai màu |
| `trophy` | mặt cong, kim loại |
| `cat` | con vật, mắt, lông |
| `user` | người, tối giản |
| `hand-wave` | bàn tay, ngón tay |
| `scooter-delivery` | nhiều chi tiết nhỏ |
| `sun-cloud` | khối mềm, hai lớp chồng |
| `face-grin` | nét mặt |
| `magnifier` | phần trong suốt |
| `gear` | lỗ giữa, răng đều |
| `calendar-plus` | ô nhỏ, ghép huy hiệu |
| `arrow-up-right` | ký hiệu giao diện |

## Phiếu style
- **Một câu tả style**, và 3 thứ làm nên style đó (bỏ đi là mất chất).
- **Hình khối:** bo góc, dày mỏng, phóng đại phần nào, lược phần nào.
- **Góc nhìn:** thẳng, nghiêng 3/4 hay isometric; độ xoay; có phối cảnh không.
- **Vật liệu từng phần:** nhám, bóng, trong, phản chiếu, vân, gợn.
- **Ánh sáng:** hướng, cứng hay mềm, màu đèn, sáng viền, đốm bóng (hình gì, ở đâu).
- **Bóng:** bóng đổ xuống nền, bóng giữa các phần; hướng, màu, độ nhoè.
- **Màu:** bảng màu, số màu mỗi hình, tỉ lệ chính và phụ, cách chuyển sắc.
- **Viền và nét:** có hay không, dày bao nhiêu trên khung 24.
- **Mức chi tiết:** số mảng, phần mảnh nhất, cách vẽ mắt, mặt, tay.
- **Nền và lề:** trong suốt hay có đĩa nền; lề quanh hình.
- **Không bao giờ làm:** 3 đến 5 điều chưa thấy trong mẫu nào.

## Thời gian đo được (23/12/2026, máy 4 nhân)
- Mở và đo 717 SVG: 25 giây. Xuất 6 khối 3D: 4 giây.
- Blender 1024 px: nhựa, kim loại khoảng 35 giây một hình, kính trong hơn 2 phút. Cả bộ 988 hình thì chia ra nhiều máy GitHub Actions, đừng chạy trên một máy.
- `gear` lấy từ bộ 3D còn răng cưa nhẹ ở cạnh gắt: chất bóng thì phải làm mịn lưới trước.
- Nhồi bông: 50 đến 120 giây một hình 432 px, chậm nhất trong 10 chất.
- Khối lấy từ bộ 3D: nhựa bóng, kim loại, đất sét, nhồi bông ra đúng chất ngay. Kính mờ chưa ra chất kính (trông gần giống nhựa), phải tách vỏ và ruột rồi chỉnh thêm.
- 42 hình 2.5D tự vẽ so với bộ 2.5D: khớp 17 trên 18 mục, lệch ở phần mảnh nhất (4,4 so với 3,7 trên khung 24).

Cần: `pip install pillow numpy scipy bpy` (thêm `pillow-heif`, `psd-tools` nếu mẫu có HEIC, PSD), Node với Playwright. Không đọc được `.fig`: xin link Figma.
