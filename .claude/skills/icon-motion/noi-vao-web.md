# Nối chuyển động mới vào web, SVG động, Lottie: kết quả thử 20 icon (01/01/2027)

Linh duyệt thử trước khi làm tiếp hàng trăm icon. Thử 20 icon x 4 style x 12 thời điểm, chạy trên bản chép. **Icon không phải sửa; bộ xuất phải sửa trước khi nối (đã sửa, còn mục 5).** Bản vá thử (chạy đúng cả 20 icon): `noi-vao-web-va-thu.txt`, chỉ để tham khảo.

## Đã sửa (01/01/2027, mục 1, 2, 3, 4, 6 ở cuối file)
- Chuyển động cũ không đổi: 14.012 SVG động và 14.012 Lottie giống từng byte. `motion-core.ts`, `motion-runtime.ts` không sửa nên gói npm không đổi.
- Kết quả 31 icon mẫu (có 9 icon lớp gộp có `transform`, `follow-obj-down`, `follow-obj-right`) và 40 icon ngẫu nhiên x 4 style x 13 thời điểm: SVG động lệch tối đa 0,55%, Lottie trung vị 1,2%; ca quá 10% duy nhất là `conversion`, lỗi thật, đã sửa (gạch đầu dòng dưới). Bản tự do, 20 icon: SVG tối đa 0,96%.
- `follow-obj-down`, `follow-obj-right`: ở 60, 120, 144 Hz không khung nào trống hay có hai hình chồng, cả SVG động và Lottie.
- Sửa thêm sau khi so 200 icon đợt 10, 11 (`motion-lottie.ts`): (a) lớp bị khoét có thêm một khung trong suốt phủ kín, vì lottie-web tính vùng mặt nạ theo hộp bao không kể bề dày nét, nét ngang mất hẳn và nét sát mép bị xén (`arrow-through-circle-right`); (b) đường cong phải khớp cả ở giữa hai mẫu 60 khung/giây, trước đó vọt tới 1,5 đơn vị (`arrow-dot-rotate-anticlockwise`, `conversion`). 200 icon trong khung: Lottie trung vị khoảng 1%, tối đa 9,8%.
- `so-xuat.ts` báo LỆCH vài phần trăm mà dáng vẫn đúng: nét ngang hoặc dọc nằm sát ranh nấc răng cưa, cả mép đổi một nấc (64/255) dù lệch dưới 0,01 đơn vị (`ascending-sorting`, `arrows-expand-diagonal-3`, `arrow-triangle-line-expand-diagonal-3`, `arrow-up-to-line`, `aspect-ratio-vertical`).
- So lại: `node --experimental-strip-types scripts/motion-vat/so-xuat.ts <tên,tên> [--tu-do] [--ngau 40] [--anh <thư mục>]`, không cần build.
- Khi nối: chọn bản bằng `artFor({ ky, td }, "inline" | "img" | "lottie")`, bản tự do nhúng thẳng thì gọi `animatedSvg` với `free: true`.
- Còn lưu ý: hai bản chép y hệt của cùng một file trên một trang vẫn chung id mặt nạ (kiểu hover thì mặt nạ của bản thứ hai chạy theo bản đầu).

## Lỗi bộ xuất (lúc thử, nay đã sửa)
| Lỗi | Icon dính | Chỗ trong mã |
|---|---|---|
| Animated SVG: phần nằm trong `g[data-lop]` và `mask` đứng yên, có khi mất hình | 16/20 | `src/lib/motion-export.ts:36`, `motion-css.ts:22,49`, `scripts/icons-build.ts:261` |
| Lottie: mất mask, lớp gộp đứng yên, chi tiết `data-an` không hiện | 18/20 | `src/lib/motion-lottie.ts:296,432,491` |
| Lottie rỗng vì SVG viết nháy đơn | `trash`, `bell`, `download`, `folder`, `lock` | `svg-node.ts:10` |
| Bản tự do bị cắt ở khung 24 | 19/20 | thẻ `<svg>` cuối `motion-export.ts` |

900 trên 990 icon có `data-lop`, 772 có mask. Sau vá thử: SVG động lệch tối đa 0,3% (riêng `page-2` 3,7% trong 1 ms đổi hình); Lottie trung vị 3%, tối đa 10,4%, phóng to chỉ thấy khác răng cưa. Còn 9 icon `earth-*` có `transform` ngay trên `g data-lop`, vá thử chưa xử lý (`earth-alert` Fill lệch 36%).

## Máy yếu (từ lúc gọi tới khung đầu, lần đầu)
- Một icon 24 px, CPU chậm 4 lần: 33 đến 170 ms; `page-2` 118 đến 191 ms (chậm 6 lần: 174 đến 374). Khi đã chạy: rớt 0 đến 2 khung. Rê lại gần như tức thì.
- 20 icon cùng lúc: 0,55 đến 0,97 giây mới hiện khung đầu. Khoảng 60% là lấy mẫu (`samplePlan`, `motion-core.ts:300-313`).
- Nặng hơn `page-2`: `filter`, `user-globe`, `person-dress-arrow-down`. Số đo nhiễu, các lượt lệch nhau 2 đến 3 lần.

## Dung lượng (một file, gzip)
SVG động trung vị 3,7 KB, lớn nhất 15,7; Lottie 3,4 và 15. Cả 990 icon thô: 88 MB và 114 MB. Bớt mốc 0,02 đơn vị không lợi cho SVG; nới `TOL` của Lottie giảm khoảng 24%.

## Thứ tự sửa khi nối
1. **Xong.** SVG động: duyệt phần tử bằng `movers()` (`motion-runtime.ts:18`), chọn bằng class thay `:nth-child`, độ mờ gốc của `data-an` là 1, thay `ID` bằng mã riêng từng file; `icons-build.ts` cần bản `movers` cho `XNode`.
2. **Xong.** Lottie: mỗi `g[data-lop]` thành một precomp mang độ mờ và `transform` của nó; mỗi mask thành precomp luma matte (`td:1`, `tt:3`).
3. **Xong.** `svg-node.ts`: nhận nháy đơn.
4. **Xong.** Bản tự do: `overflow:visible` cho SVG nhúng; ảnh `<img>` và Lottie dùng bản trong khung.
5. Khởi động: sửa `samplePlan` (nhớ kết quả, tìm mốc nhị phân), tính sẵn lúc trình duyệt rảnh.
6. **Xong.** `motion:verify`: so theo `movers` hoặc điểm ảnh (nay chỉ so con trực tiếp của `<svg>`), thêm icon có mask.

Chưa kiểm: Safari, Firefox, điện thoại thật, Lottie ngoài lottie-web, SVGO có giữ `mask` và `data-lop` không, kiểu hover.
