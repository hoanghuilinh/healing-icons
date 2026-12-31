# Đợt 2 (phiên 1): 100 icon có dấu phụ, họ archive, clipboard, file, folder, text, user, users

> Số đo trong file này viết trước 31/12/2026 theo khung 18 x 18. Khung nay là 24 x 24: quãng dịch và toạ độ nhân 4/3; góc, tỉ lệ, thời gian giữ nguyên.

Đọc trước: luật họ hình ở đầu `dot-100.md`. Danh sách nhóm ở `ke-hoach.md`, mục "Đợt 2". Ý là điểm xuất phát, hình thật hợp hơn thì đổi và nói lý do.

## Cách thân phản ứng, giữ y như icon gốc của họ
- `archive-*`: như `archive.mjs`: khay lún và nắp nhấc hé một chút khi dấu chạm. Không bật nắp trọn.
- `clipboard-*`: như `clipboard-check.mjs`: bảng nghiêng, kẹp nảy.
- `file-*`: dùng chung trang giấy trong `file.mjs`, như `file-plus`, `file-check`, `file-search`, `file-pen`: trang ngả, góc gập hé.
- `folder-*`: như `folder-plus`, `folder-check`, `folder-download`: nắp hé hoặc cả thư mục gật.
- `user-*`: như `user-plus`, `user-check`, `user-lock`, `user-search`: vai ngả, đầu nối theo sau.
- `users-*`: người trước phản ứng như `user-*`, người sau trễ hơn 60 đến 90 ms, yếu hơn.
- `text-*`, `square-dashed-text-*`: khung nén nhẹ, các dòng chữ dồn sang nhường chỗ dấu.

## Động từ dấu phụ
Đã có ở `dot-100.md`: plus, minus, check, xmark, search, pen, lock, clock, heart, download. Phiên 2 đặt, dùng y vậy:
- `settings` bánh răng quay một nấc lớn hay trọn vòng rồi khựng (`user-settings`); `sparkle` thu còn 0,5 rồi bùng, xoay một phần tư vòng; `star` nhún, nhảy xoay 72 độ, đáp; `shield` lùi rồi giơ lên chắn, dừng gấp, thân núp sau; `user` đầu cúi rồi ngẩng, vai hạ khi đầu lên; `alert` dấu than gõ xuống, tam giác lắc quanh đáy; `ban` vạch chéo xoay một phần tư vòng sập vào vị trí chặn, vòng giật; `link` hai mắt xích dồn vào rồi giật căng; `refresh` lùi lấy đà rồi quay trọn vòng; `slash` vạch chém dọc theo chính nó, vật khựng.
Đặt mới ở đợt này:
- `bookmark` dải kéo xuống dài ra rồi co bật lên, đuôi chữ V tới sau; `cloud` phồng bên này rồi bên kia, trôi ngang một đoạn; `key` chìa cắm tới rồi vặn một nấc, thân giật khi vặn; `play` tam giác lùi rồi lao tới theo mũi nhọn; `bolt` rút lên rồi đánh xuống, giật thêm một cái nhỏ; `dots` ba chấm nhảy lần lượt như sóng; `pin` nhấc lên rồi cắm xuống, rung quanh mũi.

## Ý riêng cho icon không theo khuôn
- `archive-sparkle`, `file-sparkle`, `folder-sparkle`, `user-sparkle`: đốm bùng, thân né nhẹ.
- `box-archive-download`: mũi tên rơi, nắp hộp ngoài nhún; `box-archive-2-download`: mũi tên ở trong hộp rơi xuống đáy, hai nắp bập bênh hé ra.
- `clipboard-slash`: vạch chém dọc, bảng khựng, kẹp nảy. `clipboard-user`: người trong bảng cúi rồi ngẩng, bảng ngả theo.
- `folder-dots`: ba chấm nhảy sóng, thư mục hé nắp theo chấm cuối.
- `square-dashed-text-*`: khung nét đứt nở ra rồi siết lại khi dấu bật.
- `tabs-plus`, `tabs-minus`: tab nhấc lên như mở thêm, `minus` thì tab tụt xuống.
- `circle-dotted-user`: vòng chấm quay một nấc trong lúc người trồi lên; `hexagon-user`, `shield-user`: khung giật lên khi người ngẩng, mỗi khung một tính (lục giác xoay một nấc, khiên giơ lên chắn); `circle-user-*`: dấu dẫn, người trong vòng phản ứng như `circle-user` thu nhỏ.
- `people-alert`: dấu than gõ, hai người giật ra hai bên.
- `side-profile-heart`, `side-profile-sparkle`: đầu gật tới, tim đập hoặc đốm loé bên trong trễ theo.
- `square-user-*`: dấu ở góc dẫn, người trong khung ngẩng nhìn lên phía dấu.
- `user-laptop-sparkle`: máy tính mở nắp, đốm loé lần lượt, đầu cúi nhìn.
- `users-*`: dấu dẫn, hai người đáp lần lượt.

## Tiến độ
- Nhóm 1 (archive): xong (soát độc lập, đạt cả 5; chỉnh nhẹ `archive-download`, `archive-minus`). Khay dùng chung nằm trong `archive-bookmark.mjs`.
- Nhóm 2, 3: xong (soát độc lập; điều phối sửa `box-archive-2-download`, chỉnh nhẹ `clipboard-user`). Bảng dùng chung nằm trong `clipboard-user.mjs`; mẫu dấu `alert` ở `file-alert.mjs`. `clipboard-link` yếu nhất ở 16 px vì khung hết chỗ.
- Nhóm 4 (file-*): xong. Mẫu dấu: `ban` ở `file-ban.mjs`, `bookmark` (`dai`) ở `file-bookmark.mjs`, `cloud` (`troi`) ở `file-cloud.mjs`. `ban` quay nửa vòng, không phải một phần tư, vì vạch chéo phải trùng hướng cũ. Dải đánh dấu ở `file-*` chỉ dài thêm được 0,7 vì chạm đáy khung; họ nào còn chỗ thì kéo dài 2 như `archive-bookmark`.
- Nhóm 5, 6 (file-*): xong (sau soát sửa `file-key`, `file-shield`; 8 icon còn lại đạt ngay). Mẫu dấu: `key` ở `file-key.mjs`, `play` ở `file-play.mjs`, `refresh` ở `file-refresh.mjs`, `shield` ở `file-shield.mjs`, `star` ở `file-star.mjs`.
- Nhóm 7, 8 (file-*, folder-*): xong sau khi soát (sửa `folder-dots`, `file-xmark`, `folder-bookmark`, mép cuối của `file-cloud`). Thân thư mục đủ 4 style (`thuMuc`): `folder-bookmark.mjs` (nhóm 8 dùng) và `folder-bolt.mjs` (nhóm 7 dùng); sửa file nào thì kiểm lại các folder-* nhập từ nó. Mẫu dấu: `dots` (`baCham`) ở `folder-dots.mjs`, `bolt` (`danh`) ở `folder-bolt.mjs`.
- Nhóm 9, 10 (folder-*): đã soát độc lập, `folder-key`, `-link`, `-minus`, `-play`, `-settings`, `-shield`, `-sparkle` xong. `folder-search`, `folder-refresh` đã sửa sau soát. `folder-pen` đã sửa: nét mực dài hơn, thu hết dưới ngòi rồi mới ẩn.
- Nhóm 11, 12: xong (soát độc lập; điều phối sửa `tabs-minus`: thẻ đóng lâu hơn rồi mới hiện lại, `text-plus`: dòng dưới co rồi mới dài ra). Dùng chung: khung nét đứt ở `square-dashed-text-plus.mjs`, thẻ cửa sổ (`the`, `veTabs`) ở `tabs-plus.mjs`, tờ chữ (`chuTrang`, `veTrang`) ở `text-plus.mjs`. Nhóm 13, 15: xong (sau soát sửa `square-user-sparkle`, `circle-user-ban`; đầu nghiêng `gat`, `veDau` ở `side-profile-heart.mjs`, khung vuông `veO` ở `square-user-plus.mjs`; vòng tròn và người dùng chung `veVong` ở `circle-user-check.mjs`; `circle-user-ban` chém dọc vạch như `bell-slash` vì vạch dài hết khung). Nhóm 14, 16: xong (sau soát sửa `circle-user-plus`, chỉnh nhẹ `user-clock`; thân người 4 style dùng chung: `nguoi` ở `user-alert.mjs`). Nhóm 17, 19: xong (sau soát sửa `user-link`, `users-check`, `users-cloud`, `users-heart`; thân hai người `haiNguoi` ở `users-bookmark.mjs`). Nhóm 18 đã viết (cách rút đầu nét vai khi dấu đi ngang: `nguoiRut`, `vaiRut` ở `user-pin.mjs`; ghim: `camGhim`, `veGhim`, `hoGhim`), nhóm 20 đã viết; đã soát (ảnh `ky100/soat-d2-1820`): sửa `users-lock`, `user-sparkle`; tác giả sửa mép vai `user-pin`, `user-refresh` kiểu Fill. ĐỢT 2 XONG, đủ 100 icon. Biết mà để: đầu nét vai dưới của `users-key`, `users-link`, `users-pin` ngắn đi 0,17 lúc chạy (nét `d` dài đúng 1), không thấy ở 48 px. Đợt 4: xem `dot-4.md`.
- Việc riêng: `normalizeSvg` làm vòng Fill của `circle-user-ban` lệch khoảng 0,2 so với SVG gốc (gộp cung tròn). Lỗi có sẵn trên web, xem lại sau, đừng đổi khi đang làm chuyển động.
- Bài học: đổi hình bằng `op` phải cách mốc trước ít nhất 1 ms (`0L 0, 1L 1`). Mốc cách dưới 0,5 ms bị bỏ khi lấy mẫu, nên hai hình mờ chồng nhau tới 16 ms.
- Bài học: `key` lúc vặn chỉ dẹt tới 0,60, dẹt hơn thì ở 16 px thành gạch xiên. Dấu ngả quá khoảng 6 độ thì mép vòng hở và góc khuyết vốn có của thân lệch nhau, để lại mũi nhọn mỏng: xem kỹ Fill và hai kiểu Duo lúc lấy đà.
- Bài học: dấu sát mép khung giữ lùi 0,12 đến 0,15 là đủ; lùi 0,2 thì cuối lượt dấu giật về chỗ thấy được. `motion:ky` mất khoảng 40 giây một icon: đặt giới hạn thời gian từ 100 giây trở lên, ngắn hơn thì bị ngắt và báo lỗi như trình duyệt sập.
- Bài học: vai xoay vẽ bằng hai đường cong lộ một bậc nhỏ ở đỉnh trong Chromium; vẽ bằng một cung tròn (`A4 4`) thì hết.
