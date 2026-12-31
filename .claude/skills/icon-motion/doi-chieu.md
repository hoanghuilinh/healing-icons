# Đối chiếu với drawing.md của PixilUI

Nguồn: https://github.com/pixilui/pixilui-icons/blob/main/skills/pixilui-icons/drawing.md (29/12/2026 trùng khít bản lưu `pixilui/drawing.md`). Kiểm **từng dòng, từng icon** trước khi gửi Linh.

## Bắt buộc theo

| Luật | Số (khung 24) |
|---|---|
| Vật tự làm việc của nó, một ý, không trùng icon khác | xem `nhat-ky.md` |
| Ba nhịp | lấy đà xong ở 10 đến 25%; động tác chính xong khoảng 60% (tối đa 72% khi phải quay đủ vòng); còn lại là lắng |
| Lắng | quá chỗ nghỉ một lần rồi dừng; ngoại lệ vật đu đưa và tim đập hai nhịp |
| Vật bị chạm phản ứng sau một chút | |
| Thời lượng | 600 đến 1.200 ms, mọi bộ phận chung một thời lượng |
| Biên độ | dịch 2 đến 8; nghiêng 8 đến 30 độ hoặc trọn vòng |
| Co giãn | 0,8 đến 1,2 tính trên cả vật, trừ phần hiện ra, biến mất hay lật |
| Đường cong | OUT, FALL (rơi, sập), GLIDE, POP |
| Chỉ động transform, opacity, stroke-dashoffset | |
| Gốc xoay đúng bản lề, mặt đất của vật | |
| Khung đầu và cuối là hình tĩnh | |
| Giảm chuyển động thì đứng yên | |
| Xem ở 16, 20, 24 px, sáng và tối, cạnh các icon khác; xem từng khung; sửa chỗ yếu nhất rồi xem lại | |

## Cố ý khác

| Luật PixilUI | Healing | Vì sao |
|---|---|---|
| Khung 24, được tràn khung | 24, không tràn | Linh chốt |
| Chỉ có nét, không mặt nạ, không `rect`, không vùng tô | 4 style, có mặt nạ | Bộ Healing có Fill và Duo |
| Cách vẽ, cỡ hình, bo góc | Theo hình gốc Healing | Không vẽ lại icon |
| Bốn đường cong | Thêm S (vào ra đều) cho vật đi vòng tròn hoặc răng lặp đều | GLIDE làm răng rung và vòng tròn bị gãy khúc; PixilUI cũng có ngoại lệ: `settings` dùng đường riêng khi rê chuột, vòng lặp của `search` dùng ease-in-out |
| CSS keyframe trong từng SVG | Dữ liệu và Web Animations API | Kiến trúc của web Healing |

## Chưa làm

- Chạy khi focus bằng bàn phím: phải có khi nối `motion/ky/` vào web.
- Trạng thái (`data-state`, `aria-expanded`), vòng lặp `data-working`, bốn trạng thái agent.
- Thử Chrome thật và Safari (phiên cloud chỉ có Chromium). Riêng Chrome thật: xem nét thẳng tuyệt đối tự xoay (ví dụ cạnh dải `bookmark-check`) có răng cưa không. Trong Chromium không GPU, bộ phận động thành một lớp riêng ôm sát nét nên mép bị cắt cứng; nới khung bao bằng đoạn phụ ở phần không vẽ (`V…h2h-2h-2`) thì hết. Chưa quét lại các icon cũ (31/12/2026).
- `trash` (nén 0,76), `folder` (mặt trước 0,7) thấp hơn 0,8: giữ nguyên vì Linh đã duyệt.
