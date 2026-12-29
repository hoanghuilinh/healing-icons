# Số đo từ 1.490 icon PixilUI (đo 29/12/2026, bản 1.0.0)

Đo từ các file `svg/*.svg` trong repo công khai của họ, không tính 163 logo.

| Mục | Kết quả |
|---|---|
| Số keyframe riêng mỗi icon | 2 hoặc 3 ở 72% icon; 1 ở 8%; 4 trở lên ở 20% |
| Cách tả động tác | 1.448 cách khác nhau: gần như không lặp |
| Thời lượng hay gặp | 0,95 s, 0,9 s, 1,0 s, 1,05 s, 1,1 s, 0,85 s |
| Đường cong | OUT 4.638 lần, GLIDE 3.749, FALL 1.869, POP 99 |
| Thứ được animate (trên 4.154 keyframe) | co giãn 55%, dịch 53%, xoay 28%, độ mờ 23%, vẽ nét 10%, nghiêng xiên 2% |
| Đặt gốc xoay riêng theo vật | 1.004 icon (67%) |
| Chạy lần lượt (`--i`) | 261 icon (18%) |
| Vẽ nét | 276 icon (19%) |
| Đỉnh của động tác xoay | thường ở 19 đến 36% thời lượng, giữa là 24% |
| Xoay có lố sang chiều ngược lại | 624 trên 779 keyframe xoay dưới 60 độ (80%) |
| Số mốc mỗi keyframe | thường 5 |

Rút ra:
- POP gần như không dùng: độ nảy được viết thẳng bằng một mốc lố nhỏ, nên kiểm soát được và chỉ lố một lần.
- Co giãn nhiều nhất, nhưng thường là phản ứng (nén, phình) đi kèm động tác chính, không phải động tác chính.
- Đỉnh đến sớm, phần lắng dài: vì vậy trông nhanh mà vẫn êm.
- File mẫu của họ vượt khung và bay ra ngoài khá nhiều, nên không chép nguyên keyframe được.
