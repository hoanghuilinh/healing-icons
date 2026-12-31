# Nhật ký phiên C

Đọc cùng `nhat-ky.md`, `nhat-ky-2.md`. Số theo khung 24 x 24.

## Bài học
- `nghi.ts` in "đạt" vẫn có thể sót: hai nét gối nhau trên cạnh thẳng để lại chấm đậm ngay lúc nghỉ, thấy ở 16 và 24 px (`note-4`). Lúc nghỉ, lấy đà và lắng dùng nét liền đúng path gốc, chỉ đổi sang mảnh ở quãng biến dạng; mảnh cắt đầu phẳng, chồng 0,4 đến 0,6, đặt sát góc bo. So thêm điểm ảnh ở 24 px với SVG gốc.
- Đổi nét liền sang nét ghép giữa chừng: đặt mốc lệch khung 60 fps, lúc hai hình gần trùng khít.
- Góc cuộn: đỉnh là hai nửa cung tiếp tuyến với hai cạnh, nếu không đỉnh vát thành hai mặt (`note-3`).
- Tấm giấy bị hất quanh mép trên: mép dưới rủ xong rồi góc mới qua 0, nếu không tờ giấy trông như bị bóp dẹt (`note-4`).
- Vạch là tờ giấy phía sau: tách xa quá khoảng 5 hoặc nghiêng quá 5 độ thì thành nắp bật (`notes`).
- Dòng chữ gõ lại: giữ dòng đầu còn khoảng 40%, đừng để mặt giấy trống (`note`).
- Vật mở ra lộ vật phía sau (`page-2`): vật trước giữ nguyên bề ngang tới đúng mốc viền vật sau hiện, rồi nhảy 1 ms sang dáng đã hé 3 đơn vị, mốc đặt ngay trước một khung 60 fps; mảng nhạt luôn nằm dưới, không bật tắt riêng.
- Đệm cạnh chữ đang bay (`report-file`): gạch co ngắn lúc chữ bật để giữ khe, dài đủ trước khi chữ đáp.
- Vật trượt tới sát vạch ở mép khung (`contacts`): vạch dạt ra và thấp xuống, đừng để bị trùm mất; thẻ thu nhẹ khoảng 0,9 để có chỗ.
- Đốm chạy trong khe khoét ở Fill Duo (`circle-user-sparkle-2`): đo cả đầu tới mép khuyết và đốm tới nền, bản nét đạt chưa chắc bản tô đạt.
- Khớp tay chân ở bản tô (`child`): đầu chi chui sâu vào thân, cùng tâm khớp với bản nét, thì không gờ.
- Tóc xoay quanh chân tóc (`child-head`): cắt lọn tóc theo đường giữa nét viền đầu, mép cắt nằm trong bề dày nét nên không gờ cả mép trong lẫn mép ngoài.
- Trước khi viết ý phải tìm icon cùng họ đã làm trong `motion/ky/`: `house-user-2` phải làm lại vì trùng `house-user`.

## Ý đã dùng
| Icon | Động tác |
|---|---|
| `note` | Giấy tụt xuống rồi nhích lên từng nấc như máy đánh chữ, mỗi nấc gõ ra một dòng |
| `note-2` | Nét ký vẽ ra một mạch, giấy xoay theo tay, đuôi vung |
| `note-3` | Góc keo cuộn sâu vào giữa rồi miết phẳng |
| `note-4` | Gió hất mép dưới, giấy đu quanh mép trên, hai dòng đi trễ |
| `notes` | Tờ sau nhô lên, tờ trước tụt, rồi gõ xấp giấy cho bằng mép |
| `page` | Khối ảnh tụt xuống rồi nhảy về góc trên, đẩy dòng ngắn dạt phải, dòng dài trượt trễ |
| `page-2` | Trang trên lật quanh gáy trái rồi khép phập |
| `report-file` | Chữ A nhảy lên, gạch chân quét ra đỡ rồi võng |
| `square-dashed-text` | Bốn góc khung khép vào như máy quét, hai dòng chữ hiện theo, khung bật mở |
| `tabs` | Hai thẻ phải thụt xuống rồi bật lên lần lượt như phím đàn |
| `address-book` | Hai thẻ chữ cái bị ấn lút lần lượt, sổ chao quanh gáy theo từng cú |
| `child` | Đòi bế: tay vung lên, chân đạp so le |
| `child-head` | Mím miệng rồi há to cười, đầu lắc hai bên, lọn tóc nảy trễ |
| `circle-user-sparkle-2` | Đốm kéo miệng hở chạy qua đỉnh đầu rồi vụt về bùng to, người ngoảnh theo |
| `contacts` | Lướt danh thiếp: thẻ giữa trượt, hai vạch dạt và cao thấp theo |
