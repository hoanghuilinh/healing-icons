# Viết chuyển động: `motion/vat/<nhóm>.txt`

Mỗi icon một khối. Dòng đầu: tên, thời lượng ms, các bộ phận (số mảng của **Outline** theo màu trên bản đồ), `|`, câu tả ý. Các dòng thụt vào: động tác của từng bộ phận.

```
trash 980 can=0 lid=1,2 | Nắp bật mở rồi sập xuống, thùng lún theo
  lid br: ty .8@14G -2.1@34 -1.9@50 0@62F .4@70 0@84; r 20@36 18@50 0@62F
  can b: hit 62 .85
  all b: hop 2
```

**Mốc**: `giá trị@phần-trăm-thời-lượng` rồi chữ đường cong **đi tới** mốc đó: `O` rời nhanh đáp êm (mặc định), `G` trượt, `F` rơi / sập / lao, `P` bật lố, `S` đu đưa đều, `L` đều. Tự bắt đầu từ dáng nghỉ ở 0% và tự về dáng nghỉ ở 100%, không cần ghi. `r` dừng ở 45 độ trở lên thì giữ nguyên góc (chỉ dùng khi hình trùng lại **cả màu**; icon hai màu gần như luôn phải là 360. Dấu cộng, chi tiết nhỏ: lên cót ngược `r -80@14G 8@42G 0@58S` để dừng ở 0).

**Kênh**: `tx ty` dịch (đơn vị khung 24, y dương là xuống), `r` xoay (dương là theo chiều kim đồng hồ), `s sx sy` co giãn, `k` nghiêng xiên (độ), `op` độ mờ. Một kênh ghi được nhiều lần, tự cộng dồn.

**Gốc** (sau tên bộ phận): `b t l r c bl br tl tr` theo hộp của bộ phận, hoặc toạ độ `12,22.7`; `sao` là tâm thật của ngôi sao năm cánh (dùng khi xoay 72 độ). Bản lề, chỗ treo, chân đứng phải đúng chỗ thật.

**Đi theo**: `nhan chai>c: theo` (nhãn đi theo chai), `banh xe>c: turn 360 16 60` (bánh theo xe và tự quay). Vật gắn liền nhau mà khác gốc thì BẮT BUỘC dùng cách này, không thì rời nhau. Chỉ một cấp; bộ phận mang phải có dòng động tác riêng.

**Lần lượt**: khai `bar*=1,2,3` rồi `bar b: sy .2@20F 1@55; step 8`: mỗi mảng một bộ phận, cách nhau 8% thời lượng.

**`root`**: cả icon. **`all`**: chỉ dùng cho style vẽ liền một khối (thường là Fill); không viết thì tự lấy động tác của dòng đầu tiên, nên với icon có bộ phận nhỏ là vai chính hãy viết `all` thành phiên bản của đúng ý đó cho cả khối.

**`@fill lid=0 can=1`**: gán lại mảng cho style khi tự gán sai (nhìn thấy trên dải khung hình). Style: outline-duo, fill, fill-duo. Bộ phận chính bị cắt đôi hoặc dính nền ở Fill (mũi tên khoét, bánh xe dính cán) thì coi cả hình là một khối: `@fill all=0,1`. Cần số khác riêng cho một style thì đặt tên bộ phận mới trong `@fill-duo mat=0` rồi viết dòng `mat 12,21.3: ...` (đặt sau dòng `@`).

**Viết tắt**: `hit T A` bị chạm ở T%, nén còn A (`hitx` theo ngang) · `swing A` đu tắt dần · `shake A [từ%]` lắc ngang · `draw A B` nét tự xoá tới A% rồi vẽ lại xong ở B% (`undraw` ngược chiều) · `turn ĐỘ A B` lấy đà tới A%, xoay tới B% · `pop A B` thu mất ở A%, bật ra ở B% · `dash X Y T` lùi rồi lao tới ở T% · `hop CAO A B` nhún, nhảy, đáp ở B% · `beat K` hai nhịp đập · `nod ĐỘ` gật · `blink T` nhắm mở · `flip A B` / `flipy A B` lật như đồng xu · `fade A B` mờ rồi hiện.

Viết tắt chỉ là điểm xuất phát. Icon hay là icon có mốc viết riêng theo vật.

**Khung 24 x 24**: công cụ tự thu nhẹ cả icon trong lúc động để không vượt khung. Nếu báo "biên độ phải giảm" hoặc "không tự tạo chỗ được" thì viết lại: nén vật xuống đáy lấy chỗ, hoặc đổi hướng động tác vào trong.

## Quy trình một lô

```bash
export VAT_TMP=<thư mục tạm riêng>          # bắt buộc khi nhiều phiên viết song song
node --experimental-strip-types scripts/motion-vat/atlas.ts <danh mục> $VAT_TMP/a1.png 1    # xem ảnh, 40 icon mỗi trang
# viết motion/vat/<nhóm>.txt
npm run -s motion:vat -- <nhóm>             # phải không có Lỗi, xử lý "Nên xem lại"
node --experimental-strip-types scripts/motion-vat/sheet.ts <nhóm> $VAT_TMP/s1.png 1 14   # xem ảnh: 9 khung Outline, rồi 4 khung mỗi style còn lại
node --experimental-strip-types scripts/motion-vat/thieu.ts <danh mục>    # còn thiếu, trùng động tác
node --experimental-strip-types scripts/motion-vat/cuoi.ts [tên,tên]      # khung cuối phải trùng hình tĩnh, không thì giật
```

Tên bộ phận không được là `tint` (engine dùng riêng). Nền màu của Outline Duo hay bị gán nhầm vào chi tiết nhỏ: nhìn dải khung hình, sai thì ghi `@outline-duo`.

Thứ tự màu mảng trên bản đồ: 0 đỏ, 1 xanh dương, 2 xanh lá, 3 cam, 4 tím, 5 xanh ngọc, 6 hồng, 7 nâu, 8 xám, 9 vàng chanh, 10 lại đỏ. Tím (4) và xanh dương (1), xanh ngọc (5) và xanh lá (2) dễ nhầm.

## Soi dải khung hình, sửa rồi soi lại

- Có một khoảnh khắc lớn, rõ ở khoảng 25 đến 50% không? Nhìn 9 khung mà gần như giống nhau là quá yếu.
- Bộ phận gắn liền có bị rời, hở, lòi nét không (dùng `theo`)? Style nào gán nhầm mảng?
- Có khung nào trông như hình hỏng, méo, dính cục không?
- Động tác có đúng là việc của vật không? Đổi sang vật khác vẫn hợp thì viết lại.
- Chữ, số, ký hiệu tiền, logo: không dừng ở dáng lật ngược, không méo quá 15%.
- Icon tĩnh vốn chỉ hướng (mũi tên) thì lao đúng hướng đó.

Mẫu chuẩn: `motion/vat/chuan.txt` (Linh duyệt, "rất thích") và `motion/vat/food.txt`.
