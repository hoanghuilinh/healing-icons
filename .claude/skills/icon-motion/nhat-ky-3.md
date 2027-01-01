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
- Mũ, khăn, vật đội đầu (`doctor`): vật che làm mặt ngắn lại thì người lạ đọc ra "cúi đầu". Mặt đứng yên hẳn, vật lệch hở một bên trán rồi rời hẳn khỏi đầu, vòm đỉnh đầu vẽ sẵn và cắt theo vật.
- Nhóm nhiều người thụp nhổm (`crowd`): đầu hạ theo vai, đo mọi cặp đầu và vai, kể cả đầu người trước tới vai người sau; người giữa phải nhổm lên, chỉ thụp thì đứt làn sóng.
- Thu cả hình để lấy chỗ trong khung: dùng S hoặc G kéo dài theo động tác, dùng O thì cả hình thụp trước và tranh mất nhịp lấy đà.
- Nhờ người soát ghi ra động tác đọc được từ ảnh trước khi đọc dòng `y`: bắt được lỗi mà số đo không thấy.
- Thẻ xoay quanh trục dọc (`membership`): góc tối đa khoảng 44 độ, mép xô chéo, viền là vỏ trừ lòng để luôn dày 2, chi tiết bên trong hẹp thêm theo tham số `hep` 0,95 để không dính viền. Chỉ co ngang đều thì người lạ đọc ra "bị bóp" (`person`).
- Vật phồng ra (`msg-bubble-user`): lấy đà xẹp khoảng 0,65 là đủ và phải phồng vượt cỡ gốc, nếu không đọc ngược thành "hút vào".
- Vai nghiêng: ở style nét dùng xoay và dời (xô làm nét dày mỏng 1,6 đến 2,5); ở style tô dùng xô quanh cạnh đáy cho đáy phẳng. Đặt hai tên bộ phận, cùng mốc thời gian.
- Người nấp sau người khác (`people-3`): còn từ nửa đầu trở lên, ít hơn thì thành mẩu rời; ló ra dùng G hoặc S kéo dài, đừng để O nhảy hết trong một khung.
- Người quay quanh trục dọc (`person`): thân ghép từ các đoạn nét chỉ dời và xoay (không bóp ngang), tay sau văng ra, tay trước ép sát, mũi chân nhô, đầu dịch theo vai; mốc đổi hình nghỉ sang hình ghép đặt lệch khung 60 fps.
- Bản tự do tối đa 4 đơn vị: bị vượt thì hạ cả hình hoặc thu vật rồi đo lại khe (`interview` hạ bong bóng thì đuôi gần chạm mặt).
- Máy thiếu bộ nhớ khi ba agent cùng mở trình duyệt với lệnh 5 icon: mỗi lệnh 1 đến 2 icon.
- Vòng sóng mới (`side-profile-connection`) phải sinh cách mép chấm từ 0,8 rồi dày dần từ 0; mọc thẳng từ chấm thì thành cục hình nấm. Tính cả độ phồng của chấm vào khe. Vẽ sóng bằng đĩa trắng, đen trong một mặt nạ thì nét không đổi độ dày.
- Mắt nhắm: `sy` khoảng 0,45 kèm `sx` 1,4; dưới mức đó bản Outline mất ở 24 px.
- Hai vật sát hai mép muốn bật ra xa mà vẫn trong khung (`side-profile-2`): không gian chỉ có khi thu vật; ghi là ngoại lệ.
- Tay chống nạnh (`trainer`): tách thành đường vai và hai cánh tay xoay quanh khớp vai, bàn tay luôn chồng lên hông; tay dạt ngang theo thân thì hở kẽ mảnh.
- Nền có góc khuyết (`square-user-sparkle-2` Fill Duo): đo cả khe từ đầu tới mép chỗ khuyết.
- Góc khung ngắm (`take-selfie`) bung ra, không khép vào: khép thì đâm vào đầu và vai.
- Váy bay (`person-dress-*`): gấu luôn là chỗ rộng nhất, vai chỉ xoè 3 đến 7 độ; vai bung mà gấu gập vào thì thành quả bóng. Gió: tà gần nguồn bay trước, tà kia trễ 80 đến 100 ms.
- Người cao hết khung muốn "vươn lên": không vượt được mức nghỉ, nên trùng gối thật sâu trước để quãng vươn dài; khép tay nhiều quá thì đọc thành gầy đi.

- **8/11, vật quay quanh đầu:** nửa vòng phía trước phải chậm và mỏng, chừa phần mặt dưới sáng; quay đều thì ở 24 px chỉ thấy mặt tối một nhịp. Đốm phản ứng tính theo góc của vành, không theo mốc giờ đoán trước.
- **8/11, nét đầu nhường chỗ cho kính:** nét phải rút xong trước khi kính tới, rút vừa đủ khe. Rút dư (0,29) đầu trông khuyết, rút thiếu (0,15) thì chạm mắt kính: đo khe tới cả hai mắt, không chỉ mắt gần. `d` đặt trên mảng tô làm mảng nhạt đi, nên tách bộ phận.

- **8/10, hai vật đổi chỗ:** cho đi nửa vòng quanh nhau, luôn thấy đủ hai vật. Lướt xuyên qua nhau rồi che bằng mặt nạ thì có khoảng 30 ms mất một người và để lại mẩu vụn.
- **8/10, lỗ khoét ở mép thân:** kéo mép lỗ theo tiếp tuyến ra hẳn ngoài thân; dừng ngay ở mép thì thân nghiêng là lộ khấc bậc thang.
- **8/10, mũ hất:** vành phải rời hẳn khỏi mặt (ngửa khoảng 36 độ, lùi ra sau); vành còn cắt ngang mặt thì ở 16 px thành hai vòng chồng.

- **8/13, dải dài trượt dưới mặt nạ:** ở cỡ nhỏ Chromium để lọt sợi mờ ngoài khung 13 đến 16 đơn vị, dù mặt nạ đúng. Đừng giấu phần ở xa bằng mặt nạ: vẽ đĩa đúng cỡ rồi khoét ô trượt. Dò ở 16, 24, 32 px, màn 1x và 2x.
- **8/13, đổi hai hình trùng nhau:** hình sau hiện đủ rồi hình trước mới tắt; đổi cùng lúc thì có 1 đến 2 ms nửa mờ. `op` phải khai rõ mốc 0 (`0L 1, 1L 1, 2L 0`), bắt đầu từ `1L 1` là mất hình ở mốc 0.
- **8/15, tóc tốc:** hai mái vểnh đối xứng thành vành mũ, nơ, tai mèo. Cho bay một chiều gió, hai lọn to lệch nhau 40 ms.
- **8/15, "vị trí":** bước qua lại trên đĩa đọc thành giữ thăng bằng; giậm chân đúng tâm rồi vành gợn ra SAU cú giậm thì đọc ra "chỗ này".
- **8/15, vỗ, chạm:** vật phải tới sát 0,8 đến 1,0 rồi người mới bật, trễ 30 đến 50 ms; người né trước thì không còn là chạm (cũng gặp ở lông vũ 8/12).

- **8/12, cầu quay:** kinh tuyến sát mép dồn với vành thành mảng đặc nên phải cất nét dần; nhưng Fill Duo không có vành, cất nét là chỉ còn dấu cộng. Đo diện tích mực mỗi 4 ms để bắt chỗ nhảy.
- **8/12, khung ngắm:** giãn rồi bóp hai lần đọc thành phập phồng. Một cú sập duy nhất, lúc người đã đứng yên.
- **8/12, người sau dạt ra:** chỗ vốn bị che lộ ra thành khuyết. Dạt ít, nghiêng ít, để người trước bước mạnh hơn.

- **8/19, nhảy rồi rơi:** đầu và thân phải chạm đất gần cùng lúc (trễ dưới 10 ms); đầu còn lơ lửng khi thân đã đứng thì trông như lìa cổ. Đo khe đầu với thân cả lúc rơi, không chỉ lúc bật.
- **8/19, co giãn chồng:** cỡ cha nhân cỡ con mới là cỡ nhìn thấy. Tính tích, giữ trong 0,85 đến 1,2.
- **8/19, vẽ dòng trên trang có khoét chỗ bút:** đầu dòng lùi sau ngòi ít nhất nửa viền khoét cộng nét, và dừng trước mép trang; dòng phải xong trước 72%.

- **8/20, co một phần nhỏ:** nét co theo cỡ, đứng cạnh nét 2 là thấy mảnh. Dưới 0,85 thì giữ viền riêng, hoặc thay co bằng nghiêng.
- **8/20, vật nặng kéo vật kia:** hai vật phải chạm đáy cùng một mốc và khe gần như không đổi; vật nặng rơi trước 50 ms là đọc thành tuột ra.
- **8/20, mép khuyết theo mũi tên:** khoét đúng dáng tên thì khi tên rời xa lộ hình mây; chuyển dần sang một cung trơn lúc hai vật tách nhau.
- **8/20, Fill Duo vật đè nhau:** hai vật vốn đè nhau mà tách 0,1 đến 0,2 là thành khe sợi tóc. Hoặc vẫn đè, hoặc tách hẳn từ 0,8.

- (8/14) Lọn tóc phụ cần xuất hiện hay biến mất: cho nó nhập trùng khít dưới lọn chính rồi mới tắt, không co ngắn tại chỗ. Co ngắn để lại mẩu lởm chởm trên má ở Fill Duo.
- (8/14) Dải mềm (tóc, dây) uốn mạnh cần 6 đến 7 đốt; 4 đốt gập như khuỷu tay.
- (8/14) Trùng ý trong cùng họ thì đổi hẳn vật hành động (hai búi tóc thành con lắc, cổ áo phẩy gió), không chỉ đổi nhịp.

- (8/17) Hai người đẩy nhau: cần ngã, đỡ, giữ chung khoảng 65 ms, rồi người đẩy khởi hành trước 20 đến 30 ms. Thiếu nhịp giữ thì đọc thành ngả rồi tự bật.
- (8/17) Sóng cũ tan: cho trôi tiếp và mỏng dần từ mép trong, không mờ dần tại chỗ (thành vệt xám).
- (8/17) Tóc Fill Duo khi đầu nghiêng: cắt theo vòng đầu, không để mảng tóc lòi ra ngoài.

- (8/18) Đầu người sau tách khỏi đầu người trước: tách hẳn cho nhanh (10 đến 20 ms), đừng để vành mỏng dưới 0,8 kéo dài.
- (8/18) Xu tung: mở tròn mặt ở đỉnh thì mới nhận ra là xu; vạch cạnh chỉ thoáng lúc lật. Có vật bay qua vai thì thêm `{tron:true}` để rê lại không va.

- (8/16) Khối tóc hay mũ nghiêng trên đầu: xoay quanh chân tóc đang nhìn thấy (bù `tx` theo góc và độ nhấc), không quanh điểm cũ; lệch 0,46 là đã lòi góc và đọc thành mũ úp.
- (8/16) Cúi đầu: tóc phủ tối đa khoảng 72% mặt, chừa cằm, nếu không thành đĩa xám hoặc khối đen.
- (8/16) Đầu nghiêng cùng lúc với chi tiết bật thì hai góc trừ nhau; cho đầu nghiêng ít (khoảng 6 độ) để chi tiết là nhân vật chính.

- **Mũi tên đổi dài** (11/1): mốc của ngạnh (`xoe`) phải trùng mốc của đỉnh (`mui`), lệch là thân lòi khỏi khớp lúc lao. Hàm `ten` nay tự cho thân và ngạnh chung lưới mốc.
- **Hai mũi tên gặp nhau** (11/1): khe dưới khoảng 2 đơn vị thì ở 16 px hai đầu mũi thành một bông hoa thị. Cho phanh trước khi chạm, khe khoảng 1,95 vẫn đọc ra "thu vào".
- **Khởi hành** (11/1): mốc đầu dùng `O` từ 0 ms là vật đi hơn 1 đơn vị ngay khung đầu, mắt thấy giật. Dùng `S`, hoặc đứng yên 10 đến 15 ms rồi mới đi.
- **Khe chạy quanh khung** (11/11): nét nối sau khe phải dừng trước đỉnh mũi tên 0,6 đến 1, chạm đỉnh là lòi cục tròn. Outline Duo: nền nhạt lộ qua khe, co nền còn khoảng 0,915 thì gần hết, co nữa hở kẽ ở góc bo.
- **Vật đập vào nhiều dấu** (11/11): dấu đầu tiên phải chờ viên bi tới mới bật. Các dấu sau bật sớm khoảng 15 ms vẫn tự nhiên vì bi đang đà.
- **Dấu góc uốn** (11/11): từ khoảng 15 độ dùng 5 đốt, 3 đốt lộ gãy khúc.
- **Phép đo đạt chưa chắc hình đạt** (11/6): đổi cách vẽ có thể làm con số nhỏ đi mà tốc độ thật vẫn vậy. Báo lỗi thì sửa chuyển động; thấy phép đo không hợp thì báo rõ.
- **Vạch bị võng hay dây bật** (11/6): vẽ một hình liền trong mask (hai nửa, mép cong), đừng xếp chuỗi mảnh, sẽ thành chuỗi hạt ở 24 px. Đo thẳng độ dịch của đỉnh vạch: quá khoảng 2 đơn vị ngay khung đầu là thấy nhảy; bật ngược dùng `S` trong 110 ms (còn 0,75) thay `O` trong 85 ms (2,09).
- **Tam giác bo góc nghiêng** (11/6): tối đa 13 độ, hơn nữa góc lộ khía và mất hướng.
- **Icon nhiều mặt nạ** (`page-2`): bước rê lại của `motion:ky` dựng 1.092 bản một trang nên trình duyệt sập. Chạy bước đó chia phần nhỏ, không bỏ qua.
- **Hai mũi tên ngắn đối nhau** (11/2): ngạnh xoè quá 8 độ khi thân ngắn thì đọc thành ")(". Đuôi phải luôn thò ra sau ngạnh; giữ đỉnh gần đứng yên, để đuôi dồn vào.
- **Vòng mũi tên và tâm** (11/2): co giãn bằng `s` làm nét dày mỏng thấy rõ. Tâm 0,82 đến 1,15, cung 0,92 đến 1,08 thì ở 24 px không thấy.
- **Ba cung rượt nhau** (11/2): khoảng trống giữa hai cung nhắm dưới 100 độ, quá 150 là mất cân và nền duo trông như lệch.
- **Vật đạp lên vật** (11/7): khe lúc chạm phải giữ gần như không đổi tới khi bật (0,9 đến 1,3); nở ra giữa chừng thì nhìn như vật dưới tự né. Ở 16 px khe 0,86 kéo dài nhoè thành một khối.
- **Dấu góc nghiêng hay uốn** (11/12): nghiêng quá 8 độ thì `chevron-left` đọc thành góc chéo; cánh cong úp vào vạch thì thành hai dấu góc lồng nhau, mất vạch. Cánh ngắn nhất 4,6, ngắn hơn là mẩu vụn ở 16 px.
- **Hai góc bung ra** (11/12): cạnh dài thêm tối đa khoảng 6, quá nữa khép thành ô vuông, hết là dấu góc.
- **Trôi về nhà** (11/12): đoạn về không được nhanh hơn nhịp chính, nếu không mắt thấy icon "bật lùi". Đo thẳng tốc độ đỉnh, kéo dài đoạn về.
- **Bung từ thế đứng yên** (11/3): `O` sau một quãng giữ nhảy 2 đến 2,7 đơn vị ngay khung đầu; dùng `S` (còn 1,3 đến 1,4) mà vẫn đọc là bung.
- **Vật nhỏ qua lại giữa hai tên** (11/3, arrows-transaction): vật và hai tên cùng dạt một phía thì cả icon như lắc nhẹ. Cho vật đi chéo, xa hơn, hai tên đi ít hơn.
- **Nét ngang dùng `d` mà xoay** (11/3): bị răng cưa; bẻ dọc đoạn giấu ở cuối nét, giữ tổng dài (`arrows-through-line-y.mjs`).
- **Bung từng cái một** (11/8, caret-maximize): cái bung trước phải chờ ở ngoài tới khi cái cuối ra, rồi cùng về; không thì giữa lượt trông xộc xệch, không đọc ra "phóng to".
- **Ép thì phòi đúng lúc chạm** (11/8, caret-minimize): hai bên chưa khép mà trên dưới đã phòi thì mất nhân quả.
- **Lấy đà không được nhanh hơn động tác chính** (11/13): icon "thu vào" mà dạt ra nhanh hơn trượt vào thì đọc ngược nghĩa. So tốc độ hai đoạn.
- **Cú sập bằng `F`** (11/13, chevron-reduce-y): `F` dốc đứng ở cuối, nhảy 3 đơn vị mỗi khung dù kéo dài; dùng `S`.
- **Góc nét họ caret lúc bẹp** (11/9): phóng từ khoảng 200 px thấy chỗ nối hơi đậm. Đã đo: đường tâm khớp tới 0,006 đơn vị, chỗ đậm là hai mép khử răng cưa chồng nhau. Đã thử rút đoạn lấn (0,25 xuống 0,04) và siết sai số: gần như không khác, tốn thêm 20 đến 30% dữ liệu, nên giữ nguyên.
- **Hàm vòng kín** (11/14, `circle-arrow-down.mjs`): `nhipVong`, `veVong`, `lun`, `tenTron(h)`, `nhipTen`; đã dựng thử hướng 0, 90, 180, 270, nét vòng 1,94 đến 2,05. Vòng hơi xám ở màn 1x cỡ 16, 20 px là do trình duyệt làm mềm lớp động, không phải lỗi hàm.
- **Nảy trả không nhanh hơn cú rơi** (11/14, circle-arrow-down tự do): icon chỉ xuống mà nảy lên nhanh hơn thì nghĩa bị yếu.
- **Danh sách dài ngắn** (11/4, ascending-sorting): các dòng co, dài lệch nhịp vẫn phải giữ đúng thứ tự dài ngắn ở mọi khung, nếu không thì mất nghĩa "tăng dần".
- **Khung đổi tỉ lệ** (11/4, `aspect-ratio-horizontal.mjs` `tyLe`): nét 2, góc bo giữ nguyên; đã thử cả khung vuông và khung đứng.
- **Vạch cong ở đỉnh** (11/10): độ cong trên khoảng 3,5 thì đỉnh vạch khuyết chữ V, nét còn 1,5; giữ tối đa khoảng 3,4.
- **Cú hụt yếu hơn cú chính** (11/10, caret-up-to-line): làm hụt trước rồi mới được thì cú hụt phải chậm hơn cú chính.
- **Cùng nghiêng qua lại** (11/10, caret-up và caret-up-from-line): hai icon cùng họ mà cùng nghiêng cùng lúc thì ở 16 px như một; một bên phải đổi sang động tác dọc.
- **Vòng lắc lấn át dấu bên trong** (11/15, circle-arrows-opposite-direction): vòng nghiêng quá khoảng 3 độ (tự do 7) thì ở 16 px chỉ thấy vòng lắc, mất động tác của mũi tên bên trong.
- **Miệng vòng hở của các icon vòng** (11/15): circle-login, -logout miệng trái `he` 33,05; circle-coin-in, -out miệng 45 độ `he` 39,87.
- **Vòng dạt thì dấu bên trong phải tính theo vòng** (11/16, circle-caret-left tự do): dấu tính theo khung mà vòng đã dạt 4,8 thì dấu nằm sai phía trong vòng, trái nghĩa.
- **Leo bằng cách đạp hai bên** (11/16, circle-caret-up): cú ngang phải chậm hơn cú vọt, nếu không ở 16 px chỉ thấy lắc.
- **Hai dấu góc trong vòng** (11/16, `gocTron`): expand `h` 225 và 45, expand-2 `h` 315 và 135, `L: 4`, `tien` tối đa 2.
- **Dấu góc trong vòng nghiêng** (11/17, circle-chevron-left): nghiêng từ 10 độ trông như kim đồng hồ; giữ tối đa 6, tự do 8.
- **Nhiều nhịp thì nhịp cuối mạnh nhất** (11/17, circle-chevron-up, -right tự do): nhịp cuối bằng nhịp trước, hoặc cú lùi nhanh bằng cú húc, thì không thấy cao trào.
- **Nét đứt xoay** (11/20, circle-half-dashed-arrow-right): mỗi nấc bằng đúng bước lặp thì trùng hình cũ, vòng trông đứng yên; chỗ dừng phải lệch khỏi bước lặp.
- **Nối nhiều khúc nét** (11/20, `DEU`): gối 0,5 còn vệt nhạt ở khớp; gối 3 thì hết.
- **Hình gốc nằm sát mép khung** (11/20, circle-login): bung nhanh ngay mili giây đầu dễ lấn mép; cho nhích vào trong từ mốc 1 ms.
- **Phồng chữ ghép từ đốt** (11/18, circle-dollar-in): phồng từ 1,25 lộ răng cưa ở cung và nhọn ở đầu nét; thêm đốt riêng cho icon đó và chấm tròn ở đầu nét.
- **Dấu phồng cạnh chỗ khuyết ở Fill** (11/18): đo dải đặc còn lại ở mọi mốc, từ 0,3 đơn vị; Outline không lộ lỗi này.
- **Nền Outline Duo khi cung rút ngắn** (11/18, circle-conversion): nền lòi góc vuông ở đầu cung; đừng rút cung, chỉ trượt.
- **Ký hiệu quay mặt** (11/19, circle-dollar-out): bề ngang dưới khoảng 0,45 thì dấu $ gãy thành hai mẩu; dừng ở 0,45.
- **`motion:ky` không bắt được bộ phận mất hẳn** (11/19): lồng `<g data-part>` trong nhau thì bên trong không hiện mà vẫn in "đạt"; `giat`, `nhoe` mới báo. Luôn chạy cả hai và nhìn Fill Duo.
- **Đường cong nối nhau** (11/19, circle-half-arrow-down, -right tự do): `O` nối ngay sau `F` làm giật một khung ở chỗ nối; chậm đoạn sau lại.
- **Vòng ghép từ đốt khi co giãn** (11/19, circle-dollar-up): 9 đốt thành đa giác ở 96 px, 16 đốt gần hết gợn; đừng bớt đốt để nhẹ dữ liệu.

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
| `crowd` | Làn sóng khán đài: trái, giữa, phải nhổm lên lần lượt |
| `doctor` | Mũ lệch sang bên, nhấc khỏi đầu, chụp lại ngay ngắn, thẻ nảy |
| `house-user-2` | Người lách trái rồi lướt phải, vai hích vách làm nhà chao |
| `id-badge` | Thẻ đu quanh kẹp treo |
| `id-badge-2` | Thẻ bị kéo xuống, giữ, dây rút bật về |
| `interview` | Hai người đổi lượt nói, đuôi bong bóng quét từ người này sang người kia |
| `membership` | Thẻ xoay nghiêng rồi quay mặt lại chìa ra |
| `msg-bubble-user` | Ngả ra lấy hơi, chúi tới, bong bóng phồng |
| `octagon-user` | Biển lùi rồi ập tới, khựng, người bị xô ngược |
| `people` | Ghé đầu thì thầm rồi bật thẳng |
| `people-2` | Đổi hông qua lại, người phải trễ một nhịp |
| `people-3` | Người sau nấp vào rồi ló ra nhìn |
| `people-roof` | Mái sập xuống che, hai người thụp đầu, mái nhấc lên |
| `people-roof-2` | Người lớn nghiêng ôm người bé, mái ngả theo |
| `person` | Quay người một vòng rồi nhún gối |
| `side-profile` | Mắt liếc xuống rồi nhìn xa, cổ rướn, đầu ngẩng, chớp mắt |
| `side-profile-2` | Hai mặt ghé sát, nhắm mắt, giật mình bật ra |
| `side-profile-connection` | Sóng lan từ chấm, đầu trái gật rồi đầu phải gật |
| `side-profile-headphones` | Lắc đầu theo nhạc hai nhịp, đệm tai phồng theo |
| `social-distancing` | Mũi tên co rồi duỗi, đẩy hai người ra |
| `square-user` | Khung ảnh tuột đinh, sập quanh góc trên phải, được chỉnh ngay |
| `square-user-sparkle-2` | Đốm lao vào gõ đầu, người thụp né rồi nhổm nhìn theo |
| `take-selfie` | Khung ngắm nghiêng, người ngả ngược tạo dáng, dấu cộng xoay bật |
| `trainer` | Thở ra xẹp vai, hít vào ngực phồng, khuỷu mở |
| `user-alien` | Đầu nhấc khỏi vai chao như đĩa bay, mắt nở rồi nheo |
| `person-dress` | Nhún vặn váy, vươn cao, váy xoè đảo hai bên |
| `person-arrow-down` | Tên lao xuống, người hẫng chân, tụt theo rồi khuỵu gối |
| `person-arrow-up` | Trùng gối sâu, tên phóng, người kiễng vươn dài |
| `person-dress-arrow-down` | Tên rơi, gió hất tà phải rồi tà trái |
| `person-dress-arrow-up` | Nhún, nhảy theo tên, đáp xuống thì váy xoè |
| `user-construction-worker` | mũ bảo hộ nhấc khỏi đầu, khựng, chụp cộp xuống, vai lún |
| `user-contact` | thẻ rung như có cuộc gọi, người trong thẻ thụp rồi trồi lên |
| `user-crown` | vương miện sụp lệch che một bên mặt rồi được hất lại; tự do: nảy lên, rơi đội lệch |
| `user-designer` | mũ xoay một vòng quanh đầu, vành quét tới đâu đốm loé tới đó |
| `user-developer` | gõ hai nhịp, kính tụt hai nấc rồi được đẩy lên, hai ngoặc bung |
| `user-arrow-left` | mũi tên nén như lò xo rồi lao sang trái húc vào vai, người trượt lùi, bật về đẩy tên ra |
| `user-arrow-right` | người ngả kéo tên về lấy đà rồi quăng tới phóng tên sang phải, thân tên giãn dài |
| `user-bubble-check` | nét tích quất ra làm bong bóng nảy ngửa quanh mũi đuôi, người cúi rướn lên nhìn |
| `user-cap` | vành mũ sụp xuống mắt, hất ngược lên quanh gáy như ngả mũ chào, rồi chụp về |
| `user-change` | hai người đi nửa vòng quanh nhau, hai mũi tên xoay theo |
| `user-history` | người đạp vòng mũi tên quay ngược trọn vòng, bị cuốn lên một bên rồi trượt về |
| `user-laptop` | ngả ra dựng màn hình, rồi chúi tới đọc |
| `user-list` | ba dòng phóng ra lần lượt, người thụp theo từng nấc |
| `user-long-hair` | quay phắt mặt, hai lọn xoè ngang trễ sau đầu; tự do: xoay trọn vòng thấy gáy |
| `user-long-hair-2` | nghiêng rồi hất đầu, một lọn quất lên trễ |
| `user-msg` | tin nhắn vỗ vai hai cái, người bật ngả rồi ngoái nhìn |
| `user-music` | nốt nhảy chân sáo trái rồi phải, vai đu, cờ quất trễ |
| `user-phone` | ống nghe nhấc lên áp tai, người gật rồi gác máy |
| `user-position` | người giậm chân đúng tâm, vành gợn ra rồi co về ôm chân |
| `user-short-hair` | thổi phù chéo lên, mái tóc bay về một phía |
| `user-feather` | lông vũ mềm vươn lên quẹt má hai cái, người nhột né ra |
| `user-focus` | người bước trái rồi phải, khung ngắm đuổi theo rồi sập khoá, người giật mình |
| `user-gallery` | bốn chấm xoay nửa vòng, đầu ngó sang |
| `user-globe` | cầu quay hai nấc kinh tuyến, người rướn cổ nhìn theo |
| `user-group` | người giữa lùi rồi bước lên, hai người sau dạt ra |
| `users-flag` | cờ tụt dọc cán rồi kéo vụt lên, hai người cúi rồi ngẩng chào |
| `users-separation` | vách cuộn lên, hai người ghé đầu, vách sập làm hai người bật ra |
| `users-shaking-hands` | hai bàn tay nhấc, giật xuống, lắc trả; khuỷu gập, người nhún |
| `at-sign` | đuôi cuộn ngược còn nửa vòng rồi quăng ra ôm trọn chữ a |
| `blog` | dòng cũ trôi lên một nấc, bút kéo ra dòng mới ở dưới |
| `chat-bot` | robot nhắm mắt vít ăng ten rồi quất tới, mắt mở miệng há, bong bóng bật dậy |
| `chat-bubble-arrow-right` | tên thụt vào lòng bong bóng rồi bắn ra, bong bóng giật ngửa |
| `chat-bubble-clip` | kẹp nhảy lên bám mép, sức nặng kéo bong bóng chúi |
| `chat-bubble-content` | cuộn chat: dòng dưới leo lên, dòng mới mọc ở dưới |
| `chat-bubble-flag` | cờ cuộn quanh cán rồi bung, gió đẩy bong bóng ngửa |
| `user-long-hair-3` | gió ập từ trái, chúi đầu đứng trụ, hai lọn tóc bay ngang như cờ |
| `user-long-hair-4` | hai búi tóc là con lắc Newton gõ vào đầu |
| `user-long-hair-badge` | thẻ ngực tuột một đầu ghim, đu đưa, bấm tách về |
| `user-long-hair-shirt` | nóng, phẩy cổ áo hai cái, gió hất lọn tóc |
| `user-mandalorian` | ăng ten bật dựng, mũ quay phắt trái sang phải, khoá mục tiêu |
| `user-short-hair-shirt` | nới cà vạt trái phải cho giãn rồi siết phắt lên, cằm hếch |
| `user-update` | ngủ gật, chấm lịm đi rồi bùng to, giật mình bật dậy |
| `user-voice` | lấy hơi rồi chúi tới nói hai tiếng, mỗi tiếng một làn sóng |
| `user-voice-2` | sóng hai bên bung cùng lúc, đầu rung như la to |
| `users-2` | người trước ngã ngửa, người sau đỡ, giữ rồi đẩy dậy |
| `users-3` | hai người so chiều cao, đổi bên cao thấp |
| `users-5` | bé nhảy lên thơm má người lớn |
| `users-6` | người giữa thụp trốn rồi bật lên ú oà, hai bên ngả ra |
| `users-4` | người trái lấy đà huých sang trêu, bạn bị hất ngả ra |
| `users-coin` | xu bật lên lật mở mặt ở đỉnh, hai người ngả nhường chỗ rồi chúi vào xem |
| `user-short-hair-2` | lắc đầu, mái chéo văng sang bên kia rồi quăng về |
| `user-short-hair-3` | tóc vuông ấn bẹp rồi vọt cao như lò xo |
| `user-short-hair-4` | cúi gập đầu chào, tóc phủ xuống, ngẩng phắt |
| `user-short-hair-5` | chỏm tóc bị vít cong rồi bật rung như thước |
| `user-short-hair-badge` | đưa ngực quẹt thẻ, thẻ lướt thành vệt rồi trượt về |
| `arrows-left-right-trail` | tên vọt bỏ rơi chấm, chấm kéo vệt đuổi sát đuôi thúc tên bật thêm |
| `arrows-opposite-direction-x` | lách qua nhau, ngạnh móc ngạnh, ghì căng rồi tuột móc văng ra |
| `arrows-opposite-direction-y` | một sợi dây vắt ròng rọc, bên dài ra bên ngắn lại, giằng đi giật lại |
| `arrows-reduce-diagonal` | dang ra hai góc rồi lao vào, phanh gấp trước khi chạm, khối sau bị ép dẹt |
| `arrows-reduce-diagonal-2` | xoáy trọn vòng vào tâm như nước xuống cống rồi nhả ra |
| `check-box-arrow` | dấu tích quất khung thả xung chạy quanh dây, hích mũi tên vọt ra |
| `chevron-all-directions` | viên bi giữa đập lần lượt bốn dấu, dấu xoè ra nẩy đi |
| `chevron-down` | chim đậu: khép cánh rơi, quạt cánh hãm lại |
| `chevron-expand-x` | hai ngọn dính giữa, đỉnh kéo căng như kẹo kéo rồi tuột |
| `chevron-expand-y` | hai lá nhíp ép cong bẹt rồi bung ra |
| `branch-out` | nhánh non nép vào thân rồi bật tách ra, thân oằn xuống dưới gốc nhánh |
| `caret-all-directions` | phím điều hướng bấm một vòng, tâm bị dồn bẹp chạy theo |
| `caret-down` | cắm mũi xuống đất, chao trên mũi như con quay sắp đổ |
| `caret-down-from-line` | quả lắc treo dưới vạch, kéo vạch võng rồi rứt ra rơi, vạch bật lên |
| `caret-down-to-line` | bổ xuống như mũi đục, vạch võng rồi hất ngược lên |
| `arrows-reduce-x` | đàn xếp: kéo dang ra rồi hai đuôi bóp dồn vào |
| `arrows-reduce-y` | tên trên rơi như búa, tên dưới lún rồi hất trả |
| `arrows-rotate-center` | tâm co rồi đập, xung đẩy hai cung văng nửa vòng |
| `arrows-spin` | ba cung húc đuôi nhau nối tiếp, chạy trọn vòng |
| `arrows-through-line-x` | thân bị giằng qua lại, hai nửa vạch ngả theo |
| `caret-expand-x` | tựa lưng gồng đẩy, bập bênh hai bên rồi bật văng nhau ra |
| `caret-expand-y` | cái trên đạp lưng cái dưới nhảy lên, cái dưới lún rồi trồi đón |
| `caret-left` | ngả sau chới với trên góc đáy, đổ ập chúi sang trái |
| `caret-left-from-line` | ngả lưng đập góc vào vạch, vạch võng hất bay |
| `caret-left-to-line` | giật hai nấc, nấc sau đập vạch, vạch đẩy trả |
| `chevron-left` | đuôi cá: cánh trên quất trước, cánh dưới theo, vọt sang trái |
| `chevron-left-to-line` | đỉnh khựng trước vạch, hai cánh theo đà úp tới, vạch đẩy trả |
| `chevron-maximize-diagonal` | khép thành cửa sổ nhỏ rồi cạnh dài ra thành khung lớn |
| `chevron-maximize-diagonal-2` | nắp chai lò xo: ấn, vặn quanh tâm, bật ra |
| `chevron-minimize-diagonal` | thước dây kéo căng rồi cạnh rút về đỉnh |
| `caret-maximize` | bốn chốt nén rồi bung lần lượt, chờ nhau ở ngoài, cùng về |
| `caret-maximize-diagonal` | áp thành bánh vuông, bẻ toác một đầu khe, gãy văng |
| `caret-maximize-diagonal-2` | đá lửa: quẹt dọc khe rồi toé ra |
| `caret-minimize` | ép khuôn hai nhịp: ngang rồi dọc, phòi bên kia |
| `caret-minimize-diagonal` | hai con dê húc, ghì sừng, hất con dưới |
| `arrows-through-line-y` | thụp như cái kích rồi rướn dài, hai nửa vạch bật sang bên |
| `arrows-to-center` | bốn mũi bóp bóng nhỏ lại, bóng phồng hất ra |
| `arrows-to-line-x` | trái húc, phải húc trả, vạch võng qua lại |
| `arrows-to-line-y` | kẹp vạch như bàn cán, vạch dài ra, nhả thì co phắt |
| `arrows-transaction` | ngạnh gạt xu chéo qua lại; tự do hai vợt quật xu |
| `chevron-minimize-diagonal-2` | ổ khoá: dạt chéo, trượt ngang khớp rồi trượt dọc khớp |
| `chevron-reduce-x` | hai mỏ chim mổ qua mổ lại |
| `chevron-reduce-y` | hàm há lệch rồi cắn, nghiến ngược chiều |
| `chevron-right` | kẹp tóc bị bóp hai nấc, bung, vọt phải |
| `chevron-right-to-line` | húc cọc, cọc ngả quanh chân rồi bật hất trả |
| `caret-minimize-diagonal-2` | bướm vỗ cánh quanh tâm rồi bay chéo lên |
| `caret-reduce-x` | kẹp quả hạch: quay quanh chốt dưới, gồng, vỡ thì sập |
| `caret-reduce-y` | đồng hồ cát nghiêng trên góc đáy, đổ về, khối trên đè bẹp khối dưới |
| `caret-right` | nút phát bị ấn nhỏ đều rồi bật chạy tới |
| `caret-right-from-line` | vạch là ngón tay búng lưng tam giác, nhẹ rồi mạnh |
| `chevron-square-all-directions` | tâm là bánh cam xoay, góc gạt bốn dấu văng ra |
| `chevron-up` | mèo khom rạp, chân trượt ra, cong lưng nhổm lên |
| `chevron-up-right-down-left` | khép thành hình thoi, nụ phồng tròn, nở như hoa |
| `circle-arrow-down` | tên rơi, vòng lún bẹp như nệm rồi hất nhẹ |
| `circle-arrow-in` | miệng há, tên luồn vào, ngậm kín, nuốt, hé lại |
| `arrows-up-right-down-left` | căng tấm vải, bốn mũi kéo lần lượt, mũi đối diện bị lôi vào |
| `ascending-sorting` | tên thụp rồi vọt, ba dòng dài ra từ dưới lên, tên đội dòng trên |
| `ascending-sorting-2` | tên trườn qua góc, húc dòng đầu, các dòng đổ xuống một nấc |
| `aspect-ratio-horizontal` | khung bóp thành khung đứng rồi kéo giãn thành màn rạp |
| `aspect-ratio-horizontal-2` | khung đổ nghiêng, hai góc phóng ra đập khung ngay lại |
| `caret-right-to-line` | gảy dây đàn, mũi móc dây kéo căng rồi tuột, dây rung tắt dần |
| `caret-up` | khuân tủ lên bậc, chống góc này nhấc góc kia |
| `caret-up-from-line` | nắp ấm sôi nảy dọc lập cập rồi bị hơi hất bay |
| `caret-up-right-down-left` | chong chóng quay nửa vòng, cánh văng ra |
| `caret-up-to-line` | cử tạ, đẩy hụt bị đè bẹp rồi tống đòn lên |
| `circle-arrow-left` | tên dồn vào thành phải như lò xo rồi bật sang đập thành trái |
| `circle-arrow-out` | vòng mím miệng, phồng lên rồi bóp phụt tên ra |
| `circle-arrow-right` | vòng lăn như bánh xe, tên trễ lại rồi trượt tới, ngả nghiêng giữ thăng bằng |
| `circle-arrow-up` | khinh khí cầu trĩu xuống rồi bốc lên, đáy rời đất sau |
| `circle-arrows-opposite-direction` | máy hai xi lanh, hai pít tông đóng so le, vòng nghiêng nhẹ theo |
| `aspect-ratio-square` | hai góc ngắm bấm khung nhỏ từng nấc rồi cùng bung to, luôn vuông |
| `aspect-ratio-square-2` | hai góc quay như núm két rồi cài vào, khung giật |
| `aspect-ratio-vertical` | rèm cuốn đáy lên rồi rơi dài, mép trên giật theo |
| `aspect-ratio-vertical-2` | khung ngồi thụp, vươn lên, nhấc chân, rơi đứng lại |
| `branch-merge` | hai dòng xe nhập làn, nhánh trườn nhập vào dòng rồi mũi vọt |
| `circle-caret-down` | que nhún pogo, cắm mũi bẹp rồi bật, nẩy cái nhỏ |
| `circle-caret-left` | bi trong chảo, lên vách phải, qua đáy, vút lên vách trái |
| `circle-caret-right` | nút phát, đĩa lún rồi phồng, tam giác nhoài tới |
| `circle-caret-up` | leo vách hẹp đạp trái phải rồi vọt chạm nóc |
| `circle-chevron-down` | cánh choãi nong vòng bè ngang rồi gập chúi xuống |
| `circle-chevron-expand` | hai góc co vào giữa rồi bật chạm thành, gồng kéo vòng thành bầu dục chéo |
| `circle-chevron-expand-2` | góc trên hích ghì trước, góc dưới đạp thành bên kia sau |
| `circle-chevron-left` | lật trang, dấu vòng qua đỉnh, cánh rê sau, úp sang trái |
| `circle-chevron-right` | hích vai hai cú, nhẹ rồi mạnh, vòng bẹp và dạt |
| `circle-chevron-up` | chim vỗ cánh hai đến ba nhịp nhấc cả lồng |
| `circle-half-arrow-up` | bật ô, mũi tên kéo vòm cụp rồi đâm lên, vòm bung |
| `circle-half-dashed-arrow-right` | lên dây cót, nét đứt giật lùi từng nấc rồi nhả, tên bắn đẩy nửa vòng |
| `circle-login` | vào phòng khoá cửa, tên vào hẳn, vòng xoay miệng đi rồi mở lại |
| `circle-logout` | sập cửa, đuôi quất ra, miệng vòng khép sau lưng |
| `circle-open-arrow-down` | thả dây dọi, tên rơi, đầu hở của vòng chạy lùi |
| `circle-coin-in` | tên thọc vào, xu lăn lên góc cụng thành, vòng giật, xu lăn ngược về |
| `circle-coin-out` | tên ép xu bẹp như đệm lò xo, xu bung bắn tên đi |
| `circle-conversion` | hai nửa vòng trượt ngược chiều, mũi tên phóng qua nhau |
| `circle-dollar-down` | tên rơi từng nấc, đồng tiền bẹp dần xuống đáy |
| `circle-dollar-in` | tên bơm từng nhịp, dấu đô la phồng dần rồi xì về |
| `circle-dollar-out` | dấu đô la vặn nghiêng ép tên lùi, bật nở ra bắn tên đi, vòng giật lùi |
| `circle-dollar-up` | tên leo từng bậc, cả đồng tiền nở quanh đáy |
| `circle-half-arrow-down` | tên rơi vào bát, bát lăn tròng trành |
| `circle-half-arrow-left` | giương cung chậm, ghì, buông phựt |
| `circle-half-arrow-right` | găng chìa ra đón, tên chạm thì lùi và khép ngón |
