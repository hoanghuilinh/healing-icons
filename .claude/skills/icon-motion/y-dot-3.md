# Ý cho đợt 3 (viết từ hình thật, 29/12/2026)

> Số đo trong file này viết trước 31/12/2026 theo khung 18 x 18. Khung nay là 24 x 24: quãng dịch và toạ độ nhân 4/3; góc, tỉ lệ, thời gian giữ nguyên.

Dấu phụ dùng động từ chung (`dot-100.md`, `nhat-ky-2.md`, `dot-2.md`) và là nhân vật chính. Phần dưới ghi cách **thân phản ứng** (mỗi thân một tính, chỉ một động tác nhỏ, đúng lúc dấu chạm) và chỗ cần chú ý.

**Tính của từng thân**
- `users-*`: hai người, người sau chỉ là một cung đầu. Người trước nhích vai nhường hoặc giật, đầu người sau ló theo trễ 60 đến 80 ms (xem `users.mjs`, `user-*.mjs`).
- `chat-bubble-*` (bong bóng vuông, đuôi ở góc dưới trái): bật nghiêng quanh đỉnh đuôi.
- `message-*` (đuôi giữa dưới): lắc quanh chân đuôi, tức gốc xoay ở giữa đáy.
- `msg-*` (bong bóng tròn): lăn nhẹ: xoay quanh tâm, đuôi vẫy theo.
- `envelope-*`: thân gật, nắp hé nhẹ trễ hơn.
- `window-*`: thanh tiêu đề giữ, khung lún, hai chấm nháy nhẹ lần lượt.
- `table-*`: đường kẻ dịch nhường chỗ ở phía dấu.
- `grid-*`: ba ô còn lại dạt ra rồi dồn về, lần lượt theo khoảng cách tới dấu.

**Nhóm**
1. `users-plus`, `users-search`, `users-settings`, `users-shield`, `users-sparkle`: theo động từ dấu, thân `users`.
2. `users-star`; `window-user` người trồi lên trước cửa sổ; `chat-bubble-check`, `chat-bubble-clock`, `chat-bubble-heart`.
3. `chat-bubble-lock`, `-pen`, `-plus`, `-sparkle`, `-star`.
4. `chat-bubble-user`; `envelope-alert`, `envelope-ban`, `envelope-clock`, `envelope-heart`.
5. `envelope-minus`; `envelope-open-check` như `envelope-open` nhưng thân chỉ gật; `envelope-open-heart` trái tim trồi lên khỏi miệng thư rồi đập một nhịp; `envelope-pen`, `envelope-sparkle`.
6. `feather-2-plus`, `feather-plus` lông vũ mềm: ngọn uốn theo khi dấu bật, gốc bút đứng yên; `feather-2-sparkle` hai đốm và chấm loé lần lượt, lông phẩy một cái; `message-check`, `message-clock`.
7. `message-heart`, `-lock`, `-pen`, `-plus`, `-sparkle`.
8. `message-star`, `message-user`, `msg-check`, `msg-clock`, `msg-heart`.
9. `msg-lock`, `-pen`, `-plus`, `-sparkle`, `-star`.
10. `msg-user`; `paper-plane-4-clock` máy bay lùi chờ, kim quét xong thì nhích tới (hẹn giờ gửi); `paper-plane-4-link` xích giật căng kéo đuôi máy bay; `paperclip-minus`, `paperclip-plus` kẹp nẩy như lò xo.
11. `pen-draw-sparkle` bút chạy theo đường vẽ, đốm loé; `pen-plus`, `pen-sparkle` bút viết một nét rồi đốm loé (khác `pencil`); `task-search` kính lia, dấu nhắc nhấp nháy; `hexagon-sparkle` đốm bùng trong lục giác, vỏ xoay nhẹ một góc rồi khớp lại.
12. `arrow-bold-right-sparkle` mũi tên lao sang phải, đốm bật ra phía sau như vệt; `arrow-rotate-anticlockwise-check`, `-slash`, `-xmark`, `arrow-rotate-clockwise-plus`: vòng quay đúng chiều mũi tên, dấu diễn ở giữa; với `slash` vòng bị khựng giữa đà rồi về.
13. `arrow-rotate-clockwise-slash`, `refresh-anticlockwise-slash`, `refresh-clockwise-slash`: vòng quay bị vạch chém chặn đứng; khác nhau ở chiều và ở một hay hai mũi tên; `cloud-refresh` mũi tên quay trọn vòng, mây bị hút nhẹ theo; `reuse-plus` hai mũi tên chạy đuổi quanh khung vuông theo cạnh, dấu cộng xoay.
14. `shuffle-sparkle` hai mũi tên phóng tới lệch nhịp, đốm loé; `square-dashed-download`, `square-dashed-upload` mũi tên đi theo hướng, bốn góc khung nới ra rồi ôm lại; `window-download`, `window-refresh`.
15. `circle-check-plus` dấu cộng bật, nét tích vẽ nhanh trước đó là phụ (một động tác lớn); `circle-copy-plus` vòng sau trượt ra rồi khớp; `circle-dashed-check`, `circle-dashed-xmark` các đoạn đứt chạy quanh một nấc đúng bước lặp; `circle-info-sparkle`.
16. `clone-plus`, `clone-xmark` tờ sau trượt ra dưới phải; `copies-plus` các tờ sau xoè lên lần lượt; `duplicate-plus` tờ sau nghiêng ngả ra thêm; `eye-2-slash` mí cong sụp theo vạch.
17. `gear-3-sparkle` hoa sáu cánh quay một cánh (60 độ), đốm bùng; `grid-check`, `grid-circle-plus`, `grid-plus`; `grid-dots` sóng nhún chạy chéo qua chín chấm.
18. `grid-search`, `grid-sparkle`; `hexagon-check` nét tích đóng, vỏ nhún theo cạnh đáy; `square-dashed-minus` khung khép theo chiều ngang; `square-dashed-plus` khung nở ra bốn phía.
19. `square-grid-dots` năm chấm toả từ giữa ra rồi về; `stack-2-plus` thẻ sau trồi từ trên; `stack-3-plus` thẻ sau trồi từ dưới; `stack-x-plus` hai thẻ bên dạt ngang; `stack-y-plus` hai thẻ dạt lên xuống.
20. `table-cols-minus` cột phải hẹp lại rồi về; `table-cols-plus` đường dọc dịch chừa cột; `table-download`, `table-lock`; `table-rows-minus` hàng dưới thấp lại rồi về.
