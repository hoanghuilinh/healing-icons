# Nhật ký các lượt làm kỹ

Đọc trước mỗi lượt để không lặp ý và không lặp lỗi. Cuối mỗi lượt ghi thêm: icon, ý, ý đã bỏ và lý do, bài học.

## Ý đã dùng

| Icon | Trạng thái | Động tác | Đã bỏ, vì sao |
|---|---|---|---|
| `trash` | Chuẩn, Linh duyệt | Thùng nén lấy đà, nắp bật quanh bản lề rồi sập, thùng lún | |
| `bell` | Chuẩn, Linh duyệt | Đu quanh điểm treo, quả lắc đi trễ và văng xa hơn | |
| `lock` | Chuẩn, Linh duyệt | Càng bật mở, lỗ khoá xoay 90 độ, sập lại | |
| `folder` | Chuẩn, Linh duyệt | Mặt trước ngả ra (nghiêng xiên) rồi gập lại | |
| `download` | Chuẩn, Linh duyệt | Mũi tên co lấy đà rồi rơi, khay lún đỡ | |
| `house` | Lượt 1, Linh duyệt | Nhún, nhảy khỏi mặt đất, nền chạm trước, mái sụp theo, tường đẩy mái về | Mái bật nghiêng: trùng ý `trash`, giữa chừng như nhà vỡ đôi |
| `gear` | Lượt 1, Linh duyệt | Vặn ngược một nấc, quay trọn một vòng, quá một chút rồi khớp lại, trục siết rồi nhả | Cả bánh co nhỏ: vật cứng không co. Quay bằng đường G: răng rung tại chỗ. Quay nửa vòng: trái luật "trọn vòng" |
| `heart` | Lượt 1, Linh duyệt | Bóp vặn lại, một nhịp mạnh, một nhịp nhẹ | Vòng sóng từ giữa ra: chi tiết thừa, mất nhịp đập, ăn mất mép ở bản tô |
| `envelope` | Lượt 1, Linh duyệt | Nắp lật mở toang rồi sập, phong bì bẹp rồi bật lại | |
| `magnifier` | Lượt 1, Linh duyệt | Đảo một vòng nhỏ để tìm, dừng gấp, phóng vào nhìn | Lia hai bên: như gạt nước. Vệt sáng trên kính: thừa |
| `user` | Lượt 2, chờ duyệt | Hơi rụt cổ rồi vươn thẳng, ngẩng đầu ngó sang một bên, vai ngả theo | Lấy đà to hơn động tác chính: sai luật "wind up nhỏ" |
| `calendar` | Lượt 2, chờ duyệt | Tờ trên cùng bị bóc từ một góc rồi kéo lên khuất sau đầu lịch, vòng treo nhấc lần lượt | Lật bằng co chiều dọc: nét đáy mảnh thành sợi, viền dày đôi |
| `camera` | Lượt 2, chờ duyệt | Ấn xuống, màn trập khép và đèn tắt, đèn loé, máy giật lên, ống kính bật mở | Đèn to 1,7 lần: dính vào viền ở 16 px |
| `cloud` | Lượt 2, chờ duyệt | Lùi lại gom gió, trôi vút sang phải, ngọn đi trễ rồi ngả theo | Nhún rồi nhảy: trùng `house`, `star` |
| `star` | Lượt 2, chờ duyệt | Nhún, nhảy lên xoay đúng một cánh (72 độ) rồi đáp | Nhảy góc giữa chừng: có khung sai góc. Xoay trọn vòng: trùng `gear`, lấp lánh ở 16 px |

## Bài học

**Ý**
- Không thêm chi tiết cho sinh động. Vật tự động là đủ; công thức trong `ho-vat.md` thường đã đúng.
- Vật liền khối thì lúc nào cũng liền khối, trừ khi vật thật mở ra được (nắp, càng khoá).

**Hình**
- Vật cứng không co cả khối. Muốn nén thì chỉ co đoạn giữa; mái, nền, góc bo giữ nguyên để nét không dày mỏng (`house`).
- Nét bị co giãn thì độ dày cũng đổi: trục `gear` nảy quá 1,16 là nét thành cục.
- Chi tiết mờ dần trông bẩn. Cho nó nhập vào nét rồi tắt.
- Lật nắp: gốc lật đặt đúng chỗ nắp rộng nhất, riêng cho từng style, nếu không góc thân sẽ lòi ra. Mảnh nối phải thu về đúng nếp gấp, nếu không để lại một sợi mảnh (`envelope` Fill Duo).
- Hai mảng tô nối nhau phải chồng ít nhất 2 đơn vị, phần chồng lùi vào 1 đơn vị so với cạnh ngoài. Chồng 0,6 thì hở sọc mờ ở 16 đến 24 px trên màn hình thường (`house`, lệch 37/255); không lùi vào thì cạnh ngoài có khấc. Nhìn cỡ lớn không thấy lỗi này, `motion:ky` đã tự đo.
- Mặc định trên web, màu 2 trùng màu chính. Vật mở ra ở Fill phải chừa khoảng trống để thấy các mảng tách nhau; lót kín thì thành khối đặc (`envelope` Fill, soát độc lập tìm ra). Đừng chỉ xem ảnh có màu xanh.
- Track `s` lúc nghỉ là 1, `op` lúc nghỉ là 0: chi tiết không bắt đầu ở mức đó thì phải ghi mốc `0L`.

- Tờ giấy, nắp, tấm phẳng bị kéo đi: dịch và nghiêng rồi cắt bằng mặt nạ trong lòng vật, đừng co, để nét giữ độ dày (`calendar`). Mặt nạ mang `data-part` của thân để đi cùng thân; đầu nét chui hẳn dưới viền.

**Nhịp**
- Vật lặp đều (răng, nan, cánh): mỗi khung quay dưới một phần ba bước lặp. Bánh 8 răng: tối đa 15 độ mỗi khung, tức trọn vòng trong 680 ms bằng đường S.
- Đoạn lật hay sập kéo ít nhất 5 đến 6 khung hình (khoảng 100 ms), nắp phong bì hiện là 190 ms bằng đường FALL.
- Hai vật chạm nhau: vật bị chạm phản ứng đúng lúc chạm.

- Lấy đà phải nhỏ hơn động tác chính (`user`). Trước khi viết, so ý với mọi icon đã làm: "nhún rồi nhảy" rất dễ lặp.
- Hình đều (sao 5 cánh) được kết thúc ở một bước lặp, khai `deu: 72` ở bộ phận để rê chuột lại nối theo góc gần nhất; không nhảy góc giữa chừng.

**Rà soát** (các lần mình đã bỏ sót, Linh phải hỏi lại 4 lần)
- Bỏ bước tra công thức nên 4 trên 5 ý phải làm lại.
- Chỉ xem một lượt rồi để nguyên.
- Xem dày Outline và Fill, xem thưa Duo: lỗi còn sót nằm đúng ở Fill Duo.
- 12 khung là thưa: nhảy hình và răng rung chỉ lộ khi đo từng khung 60 fps.
- Chưa đối chiếu từng con số với `pixilui/drawing.md` nên lệch 4 chỗ (co quá 0,8, quay nửa vòng, đường cong, mốc 60%). Từ nay làm theo `doi-chieu.md`.
- Soát độc lập lượt 1 tìm ra 2 lỗi nặng mà mình không thấy: bánh răng văng khỏi trục khi rê chuột lại (lỗi bộ máy, đã sửa bằng `mixPose`), phong bì Fill thành khối đen.
- Soát lần hai thấy mái `house` lệch tường khi rê chuột lại (0,79 đơn vị): các bộ phận nối dáng xong khác thời điểm. Đã cho dùng chung một mốc (`blendEnd`) và chung tâm khi cả khối nghiêng.
- Soát độc lập lượt 2 (3 lần): `calendar` nét mảnh, `star` văng 0,5 đơn vị khi rê chuột lại ở nửa sau. Lệnh kiểm cũ chỉ thử 9 thời điểm ở 24 px nên sót; nay 19 thời điểm ở 40 px. Sửa nhịp sau khi soát thì phải soát lại.
