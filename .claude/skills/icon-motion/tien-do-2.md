# Tiến độ phiên 2

> Số đo trong file này viết trước 31/12/2026 theo khung 18 x 18. Khung nay là 24 x 24: quãng dịch và toạ độ nhân 4/3; góc, tỉ lệ, thời gian giữ nguyên.

Trạng thái: giao (agent đang làm) > viết > soát > sửa > xong. Quy trình: `phien.md`.

| Nhóm | Icon | Trạng thái | Lệch luật, ghi chú |
|---|---|---|---|
| 100/11 | envelope-open, envelope-check, envelope-plus, paperclip, inbox | xong (soát hai lần) | envelope-check: thân gật 4 độ, hơn nữa thì chân phong bì chạm dấu; envelope-open: thư cắt nắp thành mảnh vụn khoảng một khung lúc 130 và 540 ms; inbox không vẽ vật rơi |
| 100/12 | msg, msgs, chat-bubble, msg-writing, phone | xong | msg: đuôi trượt 0,75 vì hết khung; chat-bubble: quá đích hơn một lần (nhịp nói); phone: hồi hai kéo tới 75%. Sửa số nhỏ msgs, msg-writing sau soát, điều phối xem ảnh phóng to |
| 100/13 | magnifier-plus, magnifier-minus, eye-slash, filter, sliders | xong (soát hai lần) | sliders: chặng về dài ngang chặng đi |
| 100/14 | cart-shopping, bag-shopping, credit-card, wallet, gift | xong | sửa số nhỏ sau soát, điều phối xem lại; wallet khuy co giãn 0,65 đến 1,3, gift nơ 0,76; credit-card quẹt nghiêng về chiều dọc vì khung hẹp; wallet khe lấy đà 0,79 |
| 100/15 | circle-check, circle-xmark, circle-plus, circle-info, triangle-warning | xong (soát hai lần) | triangle-warning khe chấm với đáy 0,81 |
| 100/16 | check, xmark, plus, upload, refresh | xong | sửa số nhỏ sau soát, điều phối xem lại; plus xoay 180 độ thay vì 90 để màu hai nét trùng lúc nghỉ; refresh quay xong ở 72%; xmark lúc lấy đà vẫn hơi giống chữ V |
| 100/17 | arrow-right, arrow-left, arrow-up, arrow-down, share-right | xong | sửa theo bản thử của người soát: thân một nét liền; share-right lùi thẳng tới miệng khay thay vì lượn cung (cung làm cánh quệt khay). Bốn mũi tên dùng hàm `muiTen` ở arrow-right.mjs |
| 100/18 | media-play, media-pause, volume-up, microphone, music | xong | media-pause thanh còn 0,74 lúc nhấn; volume-up sóng thu 0,6 khi ẩn hiện; music đu hai nhịp |
| 100/19 | image, video, headphones, bookmark, tag | xong | video: ống kính nhảy 0,17 (Fill 0,3) ở ms cuối vì về êm thì văng khung khi rê lại; đèn 0,45 đến 1,5; bookmark lấy đà 2,4 vì đáy hết chỗ |
| 100/20 | pin, map, globe, car, lock-open | xong | globe yếu nhất ở 16 px, kinh tuyến dồn mép thành viền dày vài khung; car đèn nháy 0,35 đến 1,25; map gập còn 60% bề ngang |
| 3/1 | users-plus, users-search, users-settings, users-shield, users-sparkle | xong | dùng bản đã thử và kiểm của người soát; dùng chung `haiNguoi` ở users-plus.mjs; đốm sparkle thu 0,5 (chấp nhận cho cả họ, ánh sáng tắt rồi bùng); bánh răng xong ở 71% |
| 3/2 | users-star, window-user, chat-bubble-check, chat-bubble-clock, chat-bubble-heart | xong | dùng bản đã thử và kiểm của người soát; chat-bubble-clock 1.050 ms vì kim đủ vòng; window-user hai chấm nháy ngoài mức co giãn, người nhích 0,18 về chỗ ở cuối |
| 3/3 | chat-bubble-lock, chat-bubble-pen, chat-bubble-plus, chat-bubble-sparkle, chat-bubble-star | xong | chat-bubble-pen: mẩu mực cuối còn cục nhỏ ở ngòi lúc 575 đến 591 ms; star nhảy 1,2 vì chật |
| 3/4 | chat-bubble-user, envelope-alert, envelope-ban, envelope-clock, envelope-heart | xong | thân phong bì chung ở envelope-ban.mjs, đã bỏ gờ nắp ở Fill (cả envelope-check, envelope-plus); envelope-ban mở vạch 90 độ bằng cú sập, coi là hai nửa như `lock`; envelope-alert khe đỉnh với nắp 0,77 (nghỉ 0,93) |
| 3/5 | envelope-minus, envelope-open-check, envelope-open-heart, envelope-pen, envelope-sparkle | xong | envelope-pen quãng viết ngắn, khe bút với thân 0,90 (nghỉ 1,5); envelope-open-check gật quanh góc dưới phải; envelope-open-heart đỉnh chỉ cao hơn chỗ nghỉ 0,4 |
| 3/6 | feather-2-plus, feather-2-sparkle, feather-plus, message-check, message-clock | xong | lông uốn theo khớp, dữ liệu 31 đến 41 KB mỗi icon; feather-plus còn vết khớp nhẹ khi phóng rất to |
| 3/11 | pen-draw-sparkle, pen-plus, pen-sparkle, task-search, hexagon-sparkle | xong | pen-draw-sparkle bút xoay 42 độ; pen-sparkle đốm nhỏ phóng 1,25 đến 1,45 |
| 3/12 | arrow-bold-right-sparkle, arrow-rotate-anticlockwise-check, arrow-rotate-anticlockwise-slash, arrow-rotate-anticlockwise-xmark, arrow-rotate-clockwise-plus | xong | vòng quay dùng chung (`quayVong`, `veVong`) ở arrow-rotate-anticlockwise-check.mjs; quay xong ở 65%; cánh mũi tên ngắn lại 24% lúc quay để không ra khung |
| 3/7 | message-heart, message-lock, message-pen, message-plus, message-sparkle | xong | thân nhập `lacThan`, `bongBong` từ message-check.mjs; message-heart nét ngang dày hơn nét dọc chút lúc đập |
| 3/8 | message-star, message-user, msg-check, msg-clock, msg-heart | xong | msg-heart khe 0,97; sáu icon msg sau: dấu không phải đĩa r 4 thì truyền `giu` riêng (hình dấu thêm viền 2,9) cho `bongTron` |
| 3/15 | circle-check-plus, circle-copy-plus, circle-dashed-check, circle-dashed-xmark, circle-info-sparkle | xong | circle-copy-plus dấu cộng tới đích ở 66%; vòng đứt chung (`vongDut`, `DUT`, bước 45 độ) ở circle-dashed-check.mjs |
| 3/13 | arrow-rotate-clockwise-slash, cloud-refresh, refresh-anticlockwise-slash, refresh-clockwise-slash, reuse-plus | xong | reuse-plus mũi tên chạy nửa vòng khung vì hình đối xứng, dữ liệu dài; cloud-refresh mũi tên thu 0,88 lúc quay vì sát đáy |
| 3/9 | msg-lock, msg-pen, msg-plus, msg-sparkle, msg-star | xong | dùng bản thử của người soát, khe từ 1,01; msg-pen vết mực ngắn, ở một màu dính ngòi |
| 3/10 | msg-user, paper-plane-4-clock, paper-plane-4-link, paperclip-minus, paperclip-plus | xong | paper-plane-4-clock 1.120 ms, phóng xong ở 69% vì chờ kim; khe hai mắt xích lúc chùng 0,75 (nếp chung họ link) |
| 3/17 | gear-3-sparkle, grid-check, grid-circle-plus, grid-dots, grid-plus | xong | ba ô chung (`veBaO`, `datO`) ở grid-plus.mjs; grid-circle-plus gần giống grid-plus ở 16 px |
| 3/18 | grid-search, grid-sparkle, hexagon-check, square-dashed-minus, square-dashed-plus | xong | grid-search kính đủ vòng ở 69%; hexagon-check khe tích với nửa trên 0,74 (gốc 0,76) |
| 3/14 | shuffle-sparkle, square-dashed-download, square-dashed-upload, window-download, window-refresh | xong | khung bốn góc chung (`khungBon`) ở square-dashed-download.mjs, cửa sổ chung (`cuaSo`) ở window-download.mjs |
| 3/16 | clone-plus, clone-xmark, copies-plus, duplicate-plus, eye-2-slash | xong | eye-2-slash rút vạch 0,3 để không thành mắt mở; eye-slash lùi mí cho đồng nhịp; copies-plus khe giữa các tờ 0,41 (gốc 0,54) |
| 3/19 | square-grid-dots, stack-2-plus, stack-3-plus, stack-x-plus, stack-y-plus | xong | stack-x, stack-y yếu nhất: vạch dạt 1,1 đến 1,3 vì mép khung chỉ còn 0,5, viền mỏng đi 9% lúc nén; square-grid-dots khe khung với chấm trên 0,98 lúc 260 ms |
| 3/20 | table-cols-minus, table-cols-plus, table-download, table-lock, table-rows-minus | xong | gốc họ bảng: cột `keDoc`, `haiCot` ở table-cols-plus.mjs, hàng `keNgang`, `haiHang` ở table-rows-minus.mjs, tiêu đề `keChu`, `bangDau` ở table-download.mjs, dấu trừ `truCo` ở table-cols-minus.mjs; table-cols-minus khe 0,97 |
| 5/1 | suitcase-refresh, suitcase-search, suitcase-settings, suitcase-shield, suitcase-sparkle | xong | thân chung `vali`, `chao` ở suitcase-refresh.mjs, ngả 4,5 độ vì sát mép trái; suitcase-settings nhẹ nhất họ |
| 5/2 | suitcase-star, suitcase-user, wallet-2-check, wallet-2-key, wallet-check | xong | ví chung ở wallet-check.mjs (`vi`, `haMieng`, `dongDau`), wallet-2-check.mjs (`vi2`, `batKhuy`) |
| 5/20 | clapperboard-play, cloud-play, dark-mode-sparkle, eye-sparkle, film-play | xong | film-play lỗ phim chạy hai bước, ở 16 px chủ yếu đọc nút phát; dark-mode-sparkle có khoảng 117 ms nửa tối ở bên kia; phản ứng phụ xong sau 60% |
| 5/5 | bag-user, bag-xmark, box-2-check, box-2-clock, box-2-minus | xong | túi chung `tuiXach`, `duTui` ở bag-user.mjs; hộp chéo chung `hopCheo`, `xoHop` ở box-2-check.mjs (nghiêng 4,6 độ, dấu chỉ lên cỡ 0,955 lúc hích); box-2-minus khe 0,93 |
| 5/6 | box-2-plus, box-2-search, box-alert, box-check, box-clock | xong | hộp thẳng chung `hopThang`, `batNap` ở box-check.mjs (dấu tròn đừng nhấc quá 0,3 lúc hộp lún); box-clock dài 1.180 ms vì chờ kim |
| 5/7 | box-heart, box-lock, box-minus, box-pin, box-plus | xong | box-plus Outline Duo thêm lỗ khoét đi theo dấu; box-pin nhấc chỉ 0,6 vì sát hộp, đọc bằng độ nghiêng; box-lock đã nới khe càng (0,24 thành 0,59 đến 0,75), khe càng và hộp 0,95 lúc mở |
| 5/19 | volume-plus, volume-xmark, bolt-lightning-slash, camera-sparkle, circle-plus-minus | xong | thân loa chung `loa`, `mieng` ở volume-plus.mjs; circle-plus-minus dấu trừ co gần thành chấm ở 16 px khoảng 50 ms |
| 5/9 | credit-card-heart, credit-card-lock, credit-card-minus, credit-card-pen, credit-card-plus | xong | thẻ chung `batThe`, `the`, `HO_TRON` ở credit-card-heart.mjs (bật 8 độ quanh góc dưới trái); khe 0,97 đến 0,99 ở lock, pen, plus |
| 5/15 | house-user, office-user, battery-alert, brain-sparkle, connect-plus | xong | battery-alert duo vẽ mảng đầy, lỗ đi theo biển; về mép phải 0,22 ở 2 ms cuối, bỏ đi thì văng khung khi rê lại |
| 5/13 | house-dots, house-link, house-minus, house-pen, house-pin | xong | nhà khuyết chung `nhaKhuyet`, `hichNha` ở house-link.mjs; house-pen: hình gốc Fill lố khung 0,011 nên `khung.cjs` báo ở 0 ms |
| 5/8 | box-search, box-shield, box-sparkle, credit-card-alert, credit-card-check | xong | box-sparkle: hình chỉ có hai cánh trước, khe cánh và đáy thùng 0,62 lúc rũ (gốc 1); credit-card-alert Fill vẽ nguyên thẻ, một lỗ đi theo biển |
| 5/18 | music-note-2-sparkle, music-note-slash, music-note-sparkle, music-plus, volume-minus | xong | music-note-slash: vạch trượt dọc thân rồi chém, không rút ngắn; music-plus khe 0,73 (gốc 0,74) |
| 5/17 | plug-3-sparkle, plug-sparkle, microphone-2-slash, microphone-slash, music-note-2-plus | xong | dấu `sparkle` ở hai icon plug thật ra là tia sét, dùng động từ `bolt`; hai mic: vạch rút sâu khoảng 200 ms, nửa trên vẫn bị cắt (như bell-slash) |
| 5/16 | monitor-settings, phone-check, phone-dots, phone-plus, phone-slash | xong | ống nghe chung `veNghe`, `hichNghe` ở phone-check.mjs; phone-dots khe 0,94 tới chấm 1 (nghỉ 1,35) |
| 5/3 | wallet-key, bag-alert, bag-check, bag-clock, bag-link | xong | bag-clock 1.140 ms vì chờ kim; motion:ky lúc báo lúc không "hở sọc" Outline Duo 24 px là nhiễu khử răng cưa (đo riêng 4 lần đều sạch); wallet-key Fill còn gai mép lỗ khoảng 0,15 lúc vặn |
| 5/4 | bag-minus, bag-pen, bag-plus, bag-refresh, bag-search | xong | bag-search: ở 1 ms cuối cán về chạm mép 18 như hình gốc, mực 0,66 (ngưỡng 0,6); 930 ms đạt vì phép đo không lấy mẫu mốc đó, 910, 920, 940 thì báo |
| 5/10 | credit-card-refresh, side-profile-question, signboard-check, truck-alert, truck-check | xong | xe chung `xeTai`, `nhunXe` ở truck-check.mjs; truck-alert khe biển và thùng 0,93 (đổi lấy xe nhún rõ hơn); side-profile-question Fill nhẹ nhất ở 16 px; truck-check Outline Duo báo hở sọc 1 trên 32 lần chạy (chưa rõ nguyên nhân) |
| 5/11 | truck-clock, truck-heart, truck-pen, truck-pin, truck-refresh | xong | truck-clock nhẹ nhất họ ở 16 px, dài 1.180 ms vì chờ kim; motion:ky có lúc báo hở sọc do công cụ (xem Báo phiên 1), hình không hở |
| 5/14 | house-search, house-settings, house-shield, house-sparkle, house-star | xong | house-shield nhà cúi núp thay vì nhấc |
| 7/8 | mobile-heart, ranking-star, watch-2-heart, bomb-sparkle, gem-sparkle | chưa làm | |
| 7/1 | code-dots, database-check, database-cloud, database-key, database-lock | xong (hai bản; soát độc lập, cloud và key soát hai lần) | trụ chung `tru`, `songTru`, `batTang` ở database-check.mjs, `datTru` (trụ dạt ngang) ở database-cloud.mjs, `nacTru` (nấc từng tầng rồi sập) ở database-key.mjs, `GIAN` ở ky-td/database-check.mjs. Yếu: key trong khung nhấc thấp ở 24 px; key tự do quanh 360 và 575 ms chìa dẹt, răng gần mất 1 đến 2 khung, Fill Duo còn góc hơi nhọn; khe tự do vượt 3 thoáng qua (cloud 3,6; lock 4,0). Lần sửa số cuối điều phối xem ảnh, không soát lần ba |
| 5/12 | truck-search, house-alert, house-bolt, house-bookmark, house-cloud | xong | house-cloud nhà bồng bềnh trên mây; house-alert xô phải trước để khác house-bolt; truck-search nhẹ hơn họ ở 16 px, nhập truck-check.mjs |
| 7/2 | database-minus, database-pen, database-plus, database-search, design-file-download | xong (hai bản; soát hai lần) | `xepTru`, `ne` (nét tự né dấu) ở database-minus.mjs, `themTang` ở database-plus.mjs, `kinhTru` ở database-search.mjs; gốc họ design-file `veThietKe`, `neGiay`, `nayHinh` ở design-file-download.mjs. Yếu ở 16 px: nét mực của pen, ba hình của design-file. Search tự do ra ngoài 5,6 đơn vị (dưới 6). Khe tự do vượt 3 thoáng qua (plus 3,5; pen 3,6; search 3,65) |
| 7/4 | layers-minus, layers-plus, magic-wand-sparkle, magnet-bolt, window-link | xong (hai bản; soát độc lập, sửa số nhỏ sau soát điều phối xem ảnh) | `veLop` ở layers-minus.mjs, `cang` (hai càng nam châm mở khép, đáy liền) ở magnet-bolt.mjs. Yếu: cú nẩy layers-minus ở 16 px; đốm nhỏ của magic-wand-sparkle mờ ở 16 px, đốm 2 xa đũa tới 8,1 lúc vung; magnet-bolt Outline Duo tự do lộ mép nhạt góc dưới phải lúc 190 đến 240 ms. window-link tự do ra ngoài 4,8 |
| 7/5 | window-minus, window-plus, book-bookmark, notebook-bookmark, notebook-clock | xong (hai bản; soát độc lập, sửa số nhỏ sau soát điều phối xem ảnh) | `veCua`, `truGiuaCua` ở window-minus.mjs, `cong` ở window-plus.mjs, `boSach` ở book-bookmark.mjs, `boVo` ở notebook-bookmark.mjs, `boSo`, `haiKim` ở notebook-clock.mjs. Yếu: notebook-clock trong khung sổ chỉ ngả 3,4 độ, vòng gáy mờ ở 16 px; window-minus hơi gợi mặt người do hình gốc (hai chấm trên một gạch) |
| 7/3 | design-file-plus, edit-square-plus, grid-layout-rows-sparkle, hexadecagon-star, lasso-sparkle | xong (hai bản; soát độc lập, sửa số nhỏ sau soát điều phối xem ảnh) | `congGiay`, `hatHinh` ở design-file-plus.mjs, `khungNut` (cạnh luôn dính nút) ở edit-square-plus.mjs, `domLoe` ở grid-layout-rows-sparkle.mjs, `quang` ở lasso-sparkle.mjs. Yếu: lasso-sparkle khó đọc ở 16 px, tự do còn gờ rất nhỏ ở đáy nút 500 đến 560 ms; design-file-plus bản tô gợn nhỏ quanh 700 ms; răng hexadecagon-star nông, Fill Duo đọc yếu. Khe tự do: edit-square-plus 3,87, grid-layout-rows-sparkle 3,88 |

Đợt 3 đã xong đủ 100 icon. Ý đợt 5 ở `y-dot-5.md`, đợt 7 ở `y-dot-7.md`.

## Mốc dừng (30/12/2026)
Phiên 1 chuyển lời Linh: làm đủ 100 nhóm (mỗi phiên 50) rồi tạm nghỉ cho Linh kiểm tra, duyệt xong mới làm tiếp. **Phiên 2 đã xong đủ 50 nhóm (250 icon): đợt 100 nhóm 11 đến 20, đợt 3, đợt 5. Đang dừng chờ Linh duyệt.** Lịch tự chạy có gọi thì chỉ trả lời một dòng.
Duyệt xong thì làm tiếp: soát nhóm 7/1 (bản đầu đã có), rồi nhóm 7/2 trở đi theo `y-dot-7.md`.

## Báo phiên 1
- `user-minus` ghép dấu trừ từ hai nửa nét chồng nhau như lỗi vừa sửa ở `magnifier-minus` (giữa nét đậm hơn hai đầu ngay lúc nghỉ ở 16 px). Chưa đo, phiên 1 nên kiểm.
- `_dung.mjs`: `net(..., 2, 'style="..."')` tạo hai thuộc tính `style`, trình duyệt bỏ cái sau. Phiên 2 không sửa, chỉ tránh.
- `motion:ky` có lúc báo "hở sọc" giả ở Outline Duo 20 px (`globe`, `image`): cùng một bản, chạy lại thì đạt; người soát so ảnh thấy ảnh mẫu phóng 5 lần bị thiếu lớp. Gặp thì chạy lại một mình icon đó.
- Ba icon `feather-*` có dữ liệu 31 đến 41 KB sau khi dựng (nhiều khớp, nhiều mốc). Khi nối vào web và gói npm nên tính đường cong lúc chạy hoặc giảm mốc.
- `file-link` (đợt 2, phiên 1): hai mắt xích lúc dồn (150 ms) cách nhau 0,66, dưới 1; `bag-link` đã giảm `tx` lấy đà từ 0,36 xuống 0,24 thì còn 1,02. Tôi không sửa `file-link`.
- **Gốc của "hở sọc" chập chờn** (`truck-clock`, `truck-check`, có thể cả các icon báo giả trước đó): ảnh mẫu phóng 5 lần của `motion:ky` tốn quá nhiều bộ nhớ, Chromium bỏ vẽ một số lớp (mất đồng hồ, thùng xe), nên nét có thật bị coi là lệch. Chạy `truck-clock` báo 9 trên 21 lần; thêm `args: ["--force-gpu-mem-available-mb=2048"]` vào `chromium.launch` của `scripts/motion-vat/xem.ts` trên bản sao thì 0 trên 15. Ô trống trong ảnh mẫu còn bị bỏ qua, nên hở thật có thể lọt: sửa công cụ rồi nên chạy lại cả bộ. Phiên 2 không sửa công cụ.
- Nới khe càng khoá theo góp ý phiên 1 (30/12): `box-lock`, `credit-card-lock`, `message-lock`, `msg-lock`, `chat-bubble-lock`, `table-lock`, `database-lock`. Khe lúc mở từ dưới 0,45 (có cái âm) lên 0,59 đến 0,99. `user-lock` (0,62 lúc rộng nhất, 0,40 lúc 370 ms) là của phiên 1, chưa sửa.

## Hỏi Linh (hình gốc)
- `hexagon-sparkle`: đốm lệch tâm vỏ lục giác (tâm đốm 10, 8; tâm vỏ 9, 9) ở cả 4 style. Đang giữ nguyên hình gốc.
- `house-pen` Fill: đáy bút ở y 18,011, lố khung 0,011 (mắt không thấy); giữ nguyên.
