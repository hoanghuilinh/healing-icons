# Tiến độ phiên 2

Trạng thái: giao (agent đang làm) > viết > soát > sửa > xong. Quy trình: `phien.md`.

| Nhóm | Icon | Trạng thái | Lệch luật, ghi chú |
|---|---|---|---|
| 100/11 | envelope-open, envelope-check, envelope-plus, paperclip, inbox | đã soát: envelope-plus sẵn sàng; đã sửa, chờ soát lại envelope-open, envelope-check, paperclip, inbox | envelope-check giữ mẩu tích ngắn thay vì trống trơn |
| 100/12 | msg, msgs, chat-bubble, msg-writing, phone | xong | msg: đuôi trượt 0,75 vì hết khung; chat-bubble: quá đích hơn một lần (nhịp nói); phone: hồi hai kéo tới 75%. Sửa số nhỏ msgs, msg-writing sau soát, điều phối xem ảnh phóng to |
| 100/13 | magnifier-plus, magnifier-minus, eye-slash, filter, sliders | đã soát, đã sửa eye-slash, magnifier-minus, filter; đang soát lại 3 icon này | sliders: chặng về dài ngang chặng đi |
| 100/14 | cart-shopping, bag-shopping, credit-card, wallet, gift | đang soát | credit-card đã bỏ quãng ngắt; wallet khuy 0,65 đến 1,3 và gift nơ 0,76 vượt mức co giãn |
| 100/15 | circle-check, circle-xmark, circle-plus, circle-info, triangle-warning | đã soát: circle-plus, circle-info sẵn sàng; đã sửa, đang soát lại circle-check, circle-xmark, triangle-warning | |
| 100/16 | check, xmark, plus, upload, refresh | viết, điều phối đã xem, đang soát | plus xoay 180 độ thay vì 90 để màu hai nét trùng lúc nghỉ; refresh quay xong ở 72% |
| 100/17 | arrow-right, arrow-left, arrow-up, arrow-down, share-right | viết, điều phối đã xem, chờ soát | share-right: quãng lùi vào khay 8,5 đơn vị, có thể quá dài; bốn mũi tên dùng chung hàm `muiTen` xuất từ arrow-right.mjs, 94 mốc mỗi track |
| 100/18 | media-play, media-pause, volume-up, microphone, music | giao | |
| 100/19 | image, video, headphones, bookmark, tag | giao | |

## Báo phiên 1
- `user-minus` ghép dấu trừ từ hai nửa nét chồng nhau như lỗi vừa sửa ở `magnifier-minus` (giữa nét đậm hơn hai đầu ngay lúc nghỉ ở 16 px). Chưa đo, phiên 1 nên kiểm.
