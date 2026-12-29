# Tiến độ phiên 2

Trạng thái: giao (agent đang làm) > viết > soát > sửa > xong. Quy trình: `phien.md`.

| Nhóm | Icon | Trạng thái | Lệch luật, ghi chú |
|---|---|---|---|
| 100/11 | envelope-open, envelope-check, envelope-plus, paperclip, inbox | đã soát: envelope-plus sẵn sàng; đã sửa, đang soát lại envelope-open, envelope-check, paperclip, inbox | envelope-check giữ mẩu tích ngắn thay vì trống trơn |
| 100/12 | msg, msgs, chat-bubble, msg-writing, phone | xong | msg: đuôi trượt 0,75 vì hết khung; chat-bubble: quá đích hơn một lần (nhịp nói); phone: hồi hai kéo tới 75%. Sửa số nhỏ msgs, msg-writing sau soát, điều phối xem ảnh phóng to |
| 100/13 | magnifier-plus, magnifier-minus, eye-slash, filter, sliders | xong, trừ eye-slash (Outline Duo: làm mượt mép khe cạnh con ngươi) | sliders: chặng về dài ngang chặng đi |
| 100/14 | cart-shopping, bag-shopping, credit-card, wallet, gift | xong | sửa số nhỏ sau soát, điều phối xem lại; wallet khuy co giãn 0,65 đến 1,3, gift nơ 0,76; credit-card quẹt nghiêng về chiều dọc vì khung hẹp; wallet khe lấy đà 0,79 |
| 100/15 | circle-check, circle-xmark, circle-plus, circle-info, triangle-warning | xong (soát hai lần) | triangle-warning khe chấm với đáy 0,81 |
| 100/16 | check, xmark, plus, upload, refresh | xong | sửa số nhỏ sau soát, điều phối xem lại; plus xoay 180 độ thay vì 90 để màu hai nét trùng lúc nghỉ; refresh quay xong ở 72%; xmark lúc lấy đà vẫn hơi giống chữ V |
| 100/17 | arrow-right, arrow-left, arrow-up, arrow-down, share-right | viết, điều phối đã xem, đang soát | share-right: quãng lùi vào khay 8,5 đơn vị, có thể quá dài; bốn mũi tên dùng chung hàm `muiTen` xuất từ arrow-right.mjs, 94 mốc mỗi track |
| 100/18 | media-play, media-pause, volume-up, microphone, music | viết, điều phối đã xem, đang soát | microphone, music hai nhịp theo ý; volume-up sóng thu 0,6 khi ẩn hiện, một sóng luôn còn |
| 100/19 | image, video, headphones, bookmark, tag | viết, điều phối đã xem, chờ soát | bookmark lấy đà 2,4 lớn hơn đoạn vượt đích 0,75 vì hết khung; tag co ngang 0,68 lúc lật; video đèn 0,45 đến 1,5 |
| 100/20 | pin, map, globe, car, lock-open | giao | |
| 3/1 | users-plus, users-search, users-settings, users-shield, users-sparkle | giao | |

## Báo phiên 1
- `user-minus` ghép dấu trừ từ hai nửa nét chồng nhau như lỗi vừa sửa ở `magnifier-minus` (giữa nét đậm hơn hai đầu ngay lúc nghỉ ở 16 px). Chưa đo, phiên 1 nên kiểm.
- `_dung.mjs`: `net(..., 2, 'style="..."')` tạo hai thuộc tính `style`, trình duyệt bỏ cái sau. Phiên 2 không sửa, chỉ tránh.
