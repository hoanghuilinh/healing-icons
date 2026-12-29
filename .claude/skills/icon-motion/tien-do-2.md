# Tiến độ phiên 2

Trạng thái: giao (agent đang làm) > viết > soát > sửa > xong. Quy trình: `phien.md`.

| Nhóm | Icon | Trạng thái | Lệch luật, ghi chú |
|---|---|---|---|
| 100/11 | envelope-open, envelope-check, envelope-plus, paperclip, inbox | xong (soát hai lần) | envelope-check: thân gật 4 độ, hơn nữa thì chân phong bì chạm dấu; envelope-open: thư cắt nắp thành mảnh vụn khoảng một khung lúc 130 và 540 ms; inbox không vẽ vật rơi |
| 100/12 | msg, msgs, chat-bubble, msg-writing, phone | xong | msg: đuôi trượt 0,75 vì hết khung; chat-bubble: quá đích hơn một lần (nhịp nói); phone: hồi hai kéo tới 75%. Sửa số nhỏ msgs, msg-writing sau soát, điều phối xem ảnh phóng to |
| 100/13 | magnifier-plus, magnifier-minus, eye-slash, filter, sliders | xong, trừ eye-slash (Outline Duo: làm mượt mép khe cạnh con ngươi) | sliders: chặng về dài ngang chặng đi |
| 100/14 | cart-shopping, bag-shopping, credit-card, wallet, gift | xong | sửa số nhỏ sau soát, điều phối xem lại; wallet khuy co giãn 0,65 đến 1,3, gift nơ 0,76; credit-card quẹt nghiêng về chiều dọc vì khung hẹp; wallet khe lấy đà 0,79 |
| 100/15 | circle-check, circle-xmark, circle-plus, circle-info, triangle-warning | xong (soát hai lần) | triangle-warning khe chấm với đáy 0,81 |
| 100/16 | check, xmark, plus, upload, refresh | xong | sửa số nhỏ sau soát, điều phối xem lại; plus xoay 180 độ thay vì 90 để màu hai nét trùng lúc nghỉ; refresh quay xong ở 72%; xmark lúc lấy đà vẫn hơi giống chữ V |
| 100/17 | arrow-right, arrow-left, arrow-up, arrow-down, share-right | xong | sửa theo bản thử của người soát: thân một nét liền; share-right lùi thẳng tới miệng khay thay vì lượn cung (cung làm cánh quệt khay). Bốn mũi tên dùng hàm `muiTen` ở arrow-right.mjs |
| 100/18 | media-play, media-pause, volume-up, microphone, music | xong | media-pause thanh còn 0,74 lúc nhấn; volume-up sóng thu 0,6 khi ẩn hiện; music đu hai nhịp |
| 100/19 | image, video, headphones, bookmark, tag | viết, điều phối đã xem, đang soát | bookmark lấy đà 2,4 lớn hơn đoạn vượt đích 0,75 vì hết khung; tag co ngang 0,68 lúc lật; video đèn 0,45 đến 1,5 |
| 100/20 | pin, map, globe, car, lock-open | viết, điều phối đã xem, đang soát | map: gập lấy đà gần bằng nhịp mở; globe: kinh tuyến sát mép thành mảng dày vài khung; car: đèn nháy 0,35 đến 1,25 |
| 3/1 | users-plus, users-search, users-settings, users-shield, users-sparkle | xong | dùng bản đã thử và kiểm của người soát; dùng chung `haiNguoi` ở users-plus.mjs; đốm sparkle thu 0,5 (chấp nhận cho cả họ, ánh sáng tắt rồi bùng); bánh răng xong ở 71% |
| 3/2 | users-star, window-user, chat-bubble-check, chat-bubble-clock, chat-bubble-heart | xong | dùng bản đã thử và kiểm của người soát; chat-bubble-clock 1.050 ms vì kim đủ vòng; window-user hai chấm nháy ngoài mức co giãn, người nhích 0,18 về chỗ ở cuối |
| 3/3 | chat-bubble-lock, chat-bubble-pen, chat-bubble-plus, chat-bubble-sparkle, chat-bubble-star | viết, điều phối đã xem, chờ soát | star nhảy 1,2 vì chật; thân nhập từ chat-bubble-check.mjs |
| 3/4 | chat-bubble-user, envelope-alert, envelope-ban, envelope-clock, envelope-heart | giao | |
| 3/5 | envelope-minus, envelope-open-check, envelope-open-heart, envelope-pen, envelope-sparkle | giao | |

## Báo phiên 1
- `user-minus` ghép dấu trừ từ hai nửa nét chồng nhau như lỗi vừa sửa ở `magnifier-minus` (giữa nét đậm hơn hai đầu ngay lúc nghỉ ở 16 px). Chưa đo, phiên 1 nên kiểm.
- `_dung.mjs`: `net(..., 2, 'style="..."')` tạo hai thuộc tính `style`, trình duyệt bỏ cái sau. Phiên 2 không sửa, chỉ tránh.
