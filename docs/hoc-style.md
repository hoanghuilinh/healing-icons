# Học một style từ file mẫu

Dùng khi Linh gửi zip mẫu (mỗi zip một style). Mẫu chỉ để học hình khối, vật liệu, ánh sáng, màu; icon mới vẽ từ bản 2D của mình, không chép lại hình trong mẫu. Mẫu và ảnh chụp mẫu không đưa vào repo.

## Các bước
1. **Mở và đo.** `python -I scripts/style-study/hoc.py hoc <file.zip> <thư mục ngoài repo>`: mở zip an toàn, kiểm kê, xếp bảng xem nền sáng và tối, đo hướng sáng, chuyển sắc, mép, đốm bóng, bóng đổ, độ trong, hạt, bo góc, độ dày, bảng màu; với SVG thì đọc cả cấu trúc lớp. File 3D (.blend .glb .fbx .obj .stl .usdz): `python scripts/style-study/ba-chieu.py <file> <thư mục ra>`, lấy đúng thông số vật liệu, đèn, máy quay.
2. **Nhìn.** Xem hết bảng xem, mở to ít nhất 10 hình khác loại, nhất là hình trong thư mục `thich-nhat`.
3. **Dựng lại mẫu gốc, giống nhất có thể** (Linh yêu cầu cho mọi style): bộ công cụ `scripts/style-study/dung-lai/`, cách làm ở mục "Dựng lại mẫu gốc" bên dưới. Bản dựng lại **không đưa lên web, không đưa vào repo**, chỉ gửi Linh qua artifact riêng để đối chiếu.
4. **Viết phiếu style** (mẫu ở dưới). Mỗi mục kèm số đo hoặc tên hình làm chứng.
5. **Chọn máy dựng.**
   - Vector nhiều lớp chuyển sắc: bộ vẽ 2.5D (`scripts/icon-2-5d/`).
   - Vật liệu thật (kính, kim loại, lông, đất sét): Blender, bắt đầu từ chất gần nhất trong `vat-lieu.py`.
   - Hình đã có trong bộ 3D: lấy khối bằng `xuat-khoi.mjs` rồi thay chất liệu, không dựng lại. Khối `clay` có mắt và miệng, khối `armor` thì không.
6. **Dựng 12 hình mẫu**, đúng danh sách dưới, để mọi style so được với nhau.
7. **So.** Đo hình mình bằng cùng công cụ rồi `hoc.py so <mẫu> <mình>`; mục nào LỆCH thì sửa, hoặc ghi lý do. Sau đó đặt cạnh mẫu ở 256, 48 và 24 px, nền sáng và tối. Hai vòng sửa rồi mới gửi.
8. **Gửi Linh** một trang riêng: mỗi style một cột, 12 hàng, kèm phiếu style, có chỗ đánh dấu hình chưa ưng.
9. **Linh chọn rồi mới nhân rộng:** 48 hình, sau đó từng danh mục theo bộ 2D. Chưa chọn thì không đụng tới bộ 2.5D và 3D đang có.

## 12 hình mẫu
| Icon | Thử cái gì |
|---|---|
| `gift` | mặt phẳng, cạnh bo, hai màu |
| `trophy` | mặt cong, kim loại |
| `cat` | con vật, mắt, lông |
| `user` | người, tối giản |
| `hand-wave` | bàn tay, ngón tay |
| `scooter-delivery` | nhiều chi tiết nhỏ |
| `sun-cloud` | khối mềm, hai lớp chồng |
| `face-grin` | nét mặt |
| `magnifier` | phần trong suốt |
| `gear` | lỗ giữa, răng đều |
| `calendar-plus` | ô nhỏ, ghép huy hiệu |
| `arrow-up-right` | ký hiệu giao diện |

## Phiếu style
- **Một câu tả style**, và 3 thứ làm nên style đó (bỏ đi là mất chất).
- **Hình khối:** bo góc, dày mỏng, phóng đại phần nào, lược phần nào.
- **Góc nhìn:** thẳng, nghiêng 3/4 hay isometric; độ xoay; có phối cảnh không.
- **Vật liệu từng phần:** nhám, bóng, trong, phản chiếu, vân, gợn.
- **Ánh sáng:** hướng, cứng hay mềm, màu đèn, sáng viền, đốm bóng (hình gì, ở đâu).
- **Bóng:** bóng đổ xuống nền, bóng giữa các phần; hướng, màu, độ nhoè.
- **Màu:** bảng màu, số màu mỗi hình, tỉ lệ chính và phụ, cách chuyển sắc.
- **Viền và nét:** có hay không, dày bao nhiêu trên khung 24.
- **Mức chi tiết:** số mảng, phần mảnh nhất, cách vẽ mắt, mặt, tay.
- **Nền và lề:** trong suốt hay có đĩa nền; lề quanh hình.
- **Không bao giờ làm:** 3 đến 5 điều chưa thấy trong mẫu nào.

## Style 1: đồ chơi nhựa dán sticker (23/12/2026)
Mẫu: 101 PNG 2048 px, nền trong. Trạng thái: đã làm thử 12 hình, chờ Linh chọn.

- **Một câu:** đồ chơi nhựa to bè, chụp như ảnh sản phẩm, dán đầy sticker. Bỏ một trong ba thứ này là mất chất: sticker nhiều màu chồng nhau; thân trắng ngà hoặc thép cạnh màu rực; đèn studio lớn từ trên trái.
- **Hình khối:** bo góc khoảng 0,4 và dày khoảng 2,7 trên khung 24. Vật to bè, ít phần mảnh (mảnh nhất 0,9).
- **Góc nhìn:** nghiêng 3/4, xoay 15 đến 40 độ, cúi 6 đến 23 độ, nghiêng thêm vài độ. Ống kính 25 độ nên ít méo.
- **Vật liệu:** nhựa mờ (nhám 0,4, hạt rất mịn, gần như nhẵn), nhựa phủ bóng, thép có vệt sáng tối, cao su đen, kính, thạch, giấy, bìa kraft có sọc, vải có chỉ khâu, da, lông. Màn hình đen có vạch quét kín, mặt cười phát sáng xanh.
- **Ánh sáng:** đèn chính cao và lớn ở trên trái, đèn phụ bên phải yếu bằng một phần ba, còn lại gần như tối. Chỗ sáng nhất dừng ở khoảng 236 đến 245, không cháy trắng. Màu rực thì kênh nhỏ nhất gần bằng 0, không có lớp mờ trắng.
- **Bóng:** chỉ vật đứng mới có bóng dưới sàn (22% số hình), đậm ở chân, ngả sang phải.
- **Màu:** trắng ngà và xám chiếm khoảng nửa hình, thêm 2 đến 3 màu rực: xanh dương, cam, hồng, xanh lá, vàng, đỏ, tím, chanh.
- **Sticker:** hình dán nhiều có khoảng 10 cái, hình đơn giản không có cái nào; 12 hình thử dán 2 đến 8 cái. To, chồng nhau, có hoặc không có viền trắng, nhăn nhẹ, bong mép, mòn, có cái lòi ra ngoài cạnh vật. Hình trên sticker của mình lấy từ bộ 2D.
- **Chi tiết nhỏ:** ốc vít, khe thoáng khí, khoen, dây bi, chỉ khâu, nút bấm.
- **Lề:** mẫu cắt sát mép khung; mình chừa 3%, theo quy tắc không chạm mép.
- **Không bao giờ làm:** viền đen, nhựa sần thô, sticker nhỏ lẻ loi, kim loại đen kịt, mặt người thật.

### Kết quả 12 hình thử
Khớp 15 trên 18 mục của `hoc.py so`. Hướng sáng lệch 14 độ, chênh sáng tối trong một mảng 0,21 so với 0,22, cùng 3 sắc màu mỗi hình. Quả cầu đỏ dựng lại lệch mẫu trung bình khoảng 5%.
Ba mục lệch:
- `dam_mau` 0,12 so với 0,06: hình của mình rực hơn, vì mẫu có nhiều vật toàn trắng hoặc toàn thép.
- `sang_manh` 0,08 so với 0,15: mặt phẳng của mẫu tối dần từ trên trái xuống rõ hơn. Đưa đèn chính lại gần (`den(chinh=(*DEN['chinh'], 2.5))`) thì vật phẳng giống hơn khoảng 50%, nhưng vật tròn lại gắt quá. Muốn đúng cả hai thì tăng đèn phụ cùng lúc; để dành khi Linh chọn style này.
- `dom_cung` 0,12 so với 0,09: đốm sáng của mình hơi gắt hơn, chủ yếu do cúp vàng và kính lúp.

Đánh đổi: style này ra ảnh (WebP 1024 px khoảng 70 KB một hình), không xoay và không đổi màu được trên web như bộ 3D hiện tại.

### Công cụ
- `kit3d.py`: bộ dụng cụ dùng chung cho mọi style (đèn, vật liệu, khối, sticker, canh khung, kết xuất, chỉnh màu cuối).
- `style-1/sticker.mjs` vẽ sticker từ bộ 2D, `style-1/hinh.py` là 12 hình, `style-1/chat-lieu.py` là bảng chất liệu, `style-1/chay.sh` chạy nhiều hình một lúc. Kết quả ra ở `style-1/ra/` (không commit).
- `do-den.py`: đo ngược dàn đèn từ một quả cầu nhựa màu rực trong ảnh mẫu.
- Sửa một icon: sửa hàm cùng tên trong `hinh.py`, chạy thử cỡ 256 mẫu 8 (3 đến 5 giây), ưng rồi mới chạy cỡ 1024.

### Bài học
- Tìm một quả cầu trong ảnh mẫu trước tiên: đo được đèn, độ nhám và trần sáng, khỏi đoán.
- Số đo "hạt" của `hoc.py` (đo ở cỡ 320 px) bắt chi tiết nhỏ như chữ, nút, vân vải, không phải độ sần: hình nhựa trơn của mẫu 0,004 đến 0,006, hình nhiều chi tiết 0,03 đến 0,05. Muốn biết độ sần thì soi bề mặt ở cỡ 1:1.
- Kim loại cần một môi trường xám có dải sáng tối chỉ dành cho tia phản chiếu, nếu không sẽ đen kịt.
- Sticker phải cứng như giấy: bắc cầu qua khe, không lún theo khe. Cho 1 đến 2 nếp gấp chạy từ mép vào giữa.
- Mặt cong lớn (thấu kính, quả cầu) cần nhiều điểm trên biên dạng, thiếu là vệt đèn thành hình gãy khúc.
- Canh khung theo ảnh thật (`canh_anh`), không theo lưới: phần trong suốt quanh sticker cũng tính là lưới nên bánh răng từng nhỏ hơn hình khác 8%.
- Bóng sàn: kết xuất lượt riêng ở nửa cỡ rồi ghép dưới vật; tắt dần trước khi tới mép khung.

## Dựng lại mẫu gốc
Mục đích: chứng minh đã hiểu đúng hình khối, vật liệu và ánh sáng, bằng cách dựng lại từng hình từ con số 0 rồi đặt cạnh mẫu.

**Thứ tự Linh chọn:** kiểu Real trước; trong đó Audio và Christmas đi đầu, các bộ khác nối sau.

**Cách làm mỗi vật**
1. Đọc mốc trên ảnh (góc, cạnh, elip, viền ngoài) rồi giải tư thế. Mỗi vật của bộ mới có hai hình là hai góc nhìn của cùng một khối: giải chung hai góc, dựng một lần phải khớp cả hai.
2. Dựng khối, đọc vị trí và kích thước ngay trên ảnh, không đoán.
3. Máy tự giải độ mạnh đèn, màu gốc và độ bóng của từng vật liệu. Giải hai vòng: vòng hai dựng lại với màu vừa giải, nên ánh sáng hắt qua lại giữa các mặt mới đúng.
4. Số đo chưa chắc (bo mép, bề dày, vị trí chi tiết) đưa vào bảng `THAM`, `toi_uu.py` tự thử và chọn số khớp nhất trên cả hai góc.
5. Chấm điểm: `vien` (trùng viền, đạt từ 98,5%), `lech` (lệch màu trung bình, đạt từ 8 trở xuống với Audio, 6 với Christmas), `net` (chi tiết nhỏ). Sau đó nhìn bằng mắt ở cỡ lớn.

**Số đo của bộ Real, Clay, Dark, Family (23/12/2026)**
- Bốn kiểu dùng chung khối và máy ảnh: ống kính khoảng 11,2 độ, gần như không méo.
- Ảnh qua đường cong nén sáng `ra = 1,004 · x / (1 + x)` rồi sang sRGB: chỗ rất sáng ngả dần về trắng, không cháy.
- Đèn Audio: trên đỉnh lớn và mạnh nhất (nửa cỡ 36 x 29 độ), hai bên (25 x 23 độ, thấp hơn vật 8 độ, ngả về trước 6 độ), dưới rất yếu; xung quanh đen. Kim loại vì thế có lõi tối, mép sáng.
- Đèn Christmas (hình có hai góc): trái, phải và một đèn chếch phía trên bên trái, mạnh gần bằng nhau.
- Christmas chỉ có một góc: nguồn khác, ánh sáng có màu nhẹ, phải giải đèn riêng từng hình.
- Vàng: kim loại, màu gốc tuyến tính 1 : 0,305 : 0,03, nhám 0,39. Lòng loa, lòng chuông vàng tươi hơn vì ánh sáng dội nhiều lần, phải có thành trong thật và mép cuộn tròn.
- Crôm: kim loại trung tính, nhám khoảng 0,235. Sơn kim loại (quả cầu, sọc): nhám 0,42.
- Gỗ: vân là đường đồng mức uốn lượn với nét sẫm mảnh, cộng thớ rất nhỏ; nhám 0,42 đến 0,46, không phủ bóng; ánh bóng ngả ấm (1,37 : 0,86 : 0,77), để trắng thì gỗ sẫm bị xám.
- Nhung: nền rất nhám, sáng lên ở mép nghiêng, lông ngắn theo hướng chải, đốm trắng li ti.
- Bóng đổ theo hướng đèn đỉnh, gần như thẳng xuống trong ảnh, không theo trục của vật.

**Rút ra sau 167 hình Real của 34 bộ (28/12/2026)**
- Mỗi bộ nén sáng một kiểu: có bộ ngả trắng êm, có bộ gần như cắt cứng ở vùng sáng. Cho máy thử nhiều đường cong rồi giữ đường khớp nhất, đừng dùng chung một đường cho mọi bộ.
- Mỗi bộ cũng có ống kính riêng. Bốn cạnh của một tấm chữ nhật cho biết cả góc đặt lẫn tiêu cự.
- Nhựa màu đậm chỉ có một kênh màu mạnh: phải khóa tỉ lệ ba kênh của màu gốc, nếu không màu ngả tím hoặc xám.
- Vệt bóng trên nhựa màu không trắng hẳn, có pha màu của vật. Có hai kiểu tắt bóng khác nhau: tắt gọn (bóng bowling) và có quầng dài (nhựa mờ); chỉnh độ nhám không đổi được kiểu này sang kiểu kia.
- Mặt phẳng mà màu loang dần là vì đèn đặt gần. Đèn ở xa chỉ cho một màu đều.
- Khối phồng (tim, giọt nước, mặt trời) không bao giờ có chóp nhọn. Khối phẳng có bề dày chỉ bo cạnh khoảng 3% bề rộng; vệt sáng mảnh dọc cạnh chính là phần bo này.
- Vải, nơ mềm là khối gối mỏng: dày ở giữa, mỏng dần về mép và đầu nhọn.
- Chi tiết in và chữ là khối nổi rất mỏng, sơn mờ.

**Lỗi dựng hay gặp, đừng lặp lại**
- Bo mép lớn hơn bán kính góc: lưới tự gập, lộ vệt đen hoặc mẻ ở góc. Mỗi điểm chỉ được lùi vào tới trục giữa của tiết diện.
- Mép bo nhỏ hơn bước lưới: mặt phẳng sát vành bị răng cưa sáng. Thêm một vòng điểm đúng chỗ hết bo.
- Đường bao có điểm quá sát nhau: phần bo chồng lên nhau. Chia lại điểm cho đều rồi mới dựng.
- Ống, dây đi qua ít điểm đo: bị gãy khúc. Nội suy cong theo chiều dài rồi chia đều.
- Nét sơn phủ lên vật: chỉ cho bám đúng vật cần sơn; mặt trong có pháp tuyến ngược thì phải nhấc nét về phía máy ảnh.
- Nét tự sáng cũng đi qua đường nén sáng của hình: màu đọc trên mẫu phải tính ngược đường cong đó trước khi sơn, nếu không màu vàng sẽ ngả xám.
- Ở cỡ thường không nhìn ra các lỗi này. Phải cho máy dò chỗ lệch nhất của từng hình rồi xem cạnh mẫu ở cỡ phóng to 3 đến 8 lần.

**Giới hạn, nói rõ khi gửi:** dựng lại chứ không trùng từng điểm ảnh. Vân gỗ, thớ vải tự sinh nên cùng kiểu, cùng hướng, nhưng từng đường không nằm đúng chỗ như mẫu. Chữ và hình in được vẽ lại bằng màu phẳng.

**Tốc độ:** nháp 10 đến 20 giây, bản cuối 1024 px khoảng 30 đến 60 giây một hình. Phần tốn nhất là viết công thức cho từng vật; một vật Real thường kéo theo Clay, Dark, Family của chính vật đó gần như chỉ phải đổi vật liệu.

## Thời gian đo được (23/12/2026, máy 4 nhân)
- Mở và đo 717 SVG: 25 giây; 101 PNG 2048 px: 21 giây. Xuất 6 khối 3D: 4 giây.
- Style 1: 60 đến 175 giây một hình 1024 px khi chạy 2 hình một lúc. Từ lúc nhận zip tới lúc xong 12 hình, cả bộ công cụ: khoảng 1 giờ 10 phút.
- Blender 1024 px: nhựa, kim loại khoảng 35 giây một hình, kính trong hơn 2 phút. Cả bộ 988 hình thì chia ra nhiều máy GitHub Actions, đừng chạy trên một máy.
- `gear` lấy từ bộ 3D còn răng cưa nhẹ ở cạnh gắt: chất bóng thì phải làm mịn lưới trước.
- Nhồi bông: 50 đến 120 giây một hình 432 px, chậm nhất trong 10 chất.
- Khối lấy từ bộ 3D: nhựa bóng, kim loại, đất sét, nhồi bông ra đúng chất ngay. Kính mờ chưa ra chất kính (trông gần giống nhựa), phải tách vỏ và ruột rồi chỉnh thêm.
- 42 hình 2.5D tự vẽ so với bộ 2.5D: khớp 17 trên 18 mục, lệch ở phần mảnh nhất (4,4 so với 3,7 trên khung 24).

Cần: `pip install pillow numpy scipy bpy shapely scikit-image` (thêm `pillow-heif`, `psd-tools` nếu mẫu có HEIC, PSD), Node với Playwright. Không đọc được `.fig`: xin link Figma.
