# Quy tắc chuyển động (bản nháp, chờ Linh duyệt)

> Từ 29/12/2026 mọi icon dùng animation theo vật: luật ở `.claude/skills/icon-motion/SKILL.md`. Phần dưới là quy tắc của các lớp cũ; riêng luật không vượt khung (nay là 24 x 24) vẫn giữ nguyên. Số đo bên dưới viết theo khung 18 cũ: quãng dịch nhân 4/3.

> 08/12/2026: Linh chốt bám sát Iconly. Số đo chi tiết và token mới ở `docs/motion-reference.md`; phần "Đề xuất cho Healing" dưới đây sẽ được viết lại theo đó khi làm 19 icon thử nghiệm.

Linh duyệt 08/12/2026 hai hướng: bản đầu làm bằng CSS/SVG (không Lottie) và Healing có bộ quy tắc chuyển động riêng, không giống Iconly. Con số cụ thể dưới đây là đề xuất, chốt sau khi Linh trả lời 4 câu hỏi ở `docs/HANDOFF.md` và chọn mẫu ở trang tham khảo.

## Tham khảo đã đo (Iconly, 3.879 animation, 08/12/2026)
- Lottie 512x512, 60 fps, mọi animation dài đúng 1,5 giây, trung bình 4 layer.
- Kiểu chuyển động (một animation có thể có nhiều kiểu): phóng to / thu nhỏ 3.509, dịch chuyển 2.545, xoay 1.791, vẽ nét (trim path) 1.423, biến hình (path morph) 1.123, hiện dần 261.
- Easing gần như toàn bộ là ease-in-out mặc định của After Effects (bezier 0.33, 0, 0.67, 1 và 0.17, 0, 0.83, 1).
- Style: Light (nét) 3.169, Two-Tone 710.
- Two-Tone (710): lớp phụ là layer opacity 40%. 535 file có lớp phụ chuyển động, 26 đứng yên, 149 không tách lớp phụ. Lớp phụ chủ yếu phóng to / thu nhỏ, xoay, dịch chuyển, hiện dần; ít biến hình hơn lớp chính. Thời điểm: 50% chạy cùng lúc lớp chính, 33% trễ hơn (trung vị 50 ms), 16% sớm hơn. Thời lượng phần chuyển động thực: lớp phụ 600 ms, lớp chính 650 ms (trong khung 1,5 giây).
- File gốc: `references/iconly-animations/` (không commit), tải lại bằng `python3 scripts/references-index.py animations`. Trang xem mẫu (riêng tư): https://claude.ai/artifact/C56C6LQXNHhmtKz98TxXsS

## Đề xuất cho Healing
| Thông số | Đề xuất | Lý do |
|---|---|---|
| Công nghệ | CSS keyframes trên SVG inline, phần tử đánh dấu `data-part` | Nhẹ, đổi màu theo `currentColor` và `--hi-c2`, không cần thư viện |
| Thời lượng | 400 đến 800 ms (Iconly 1.500 ms) | Icon trong giao diện cần phản hồi nhanh; 1,5 giây hợp minh hoạ hơn |
| Easing | 2 đường: `cubic-bezier(0.22, 1, 0.36, 1)` (ra mềm) cho xoay, trượt, vẽ nét; `cubic-bezier(0.34, 1.56, 0.64, 1)` (nảy nhẹ) cho bounce, pulse | Ít lựa chọn thì cả bộ đồng nhất |
| Preset | `draw`, `rotate`, `bounce`, `wiggle`, `pulse`, `slide` (đã khai báo ở `src/lib/motion-types.ts`) | Gán theo danh mục, icon quan trọng mới làm riêng |
| Không làm | Biến hình đường vẽ (path morph) ở bản đầu | CSS không morph path tốt; cần Lottie hoặc thư viện, để Đợt 3 |
| Trợ năng | Tắt hết khi `prefers-reduced-motion: reduce` | WCAG 2.3.3 |
| Duo | Lớp `tint` (color-2) chạy cùng lúc hoặc trễ 50 ms, chủ yếu phóng to hoặc hiện dần; không biến hình | Theo số đo Two-Tone của Iconly: phần lớn cùng lúc, khi trễ thì khoảng 50 ms |
| Phân phần | 20 icon thử nghiệm đã có `partMap` ở `motion/` | Xem `motion/README.md` |

## Token CSS (Linh duyệt 08/12/2026)
Mọi animation dùng chung 4 token, đổi một chỗ là cả bộ đổi nhịp. Giá trị hiện là đề xuất; Linh chốt ở trang thử (https://claude.ai/artifact/Ta1uBotGhQkdngibQs7JA6, mục Token CSS, nút Copy token).
```css
:root {
  --hi-motion-duration: 600ms;
  --hi-motion-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --hi-motion-ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --hi-motion-lag: 50ms; /* lớp màu phụ Duo */
}
```

## Trên website (đã làm 08/12/2026, mặc định tắt)
- Nút Animation trên thanh công cụ (cạnh Select), lưu `hi:motion`. Bật thì rê chuột hoặc chạm vào ô, icon chạy một lần theo preset (`presetFor`).
- `prefers-reduced-motion: reduce`: luôn đứng yên, không phụ thuộc công tắc.
- Build tự gắn `data-part` theo `partMap` (`tagParts` ở `scripts/icons-build.ts`) cho 20 icon thử nghiệm. Sau khi sửa `motion/`: `npm run motion:check` (bộ phận phải nằm cùng chỗ ở mọi style).
- Keyframe riêng (09/12/2026), thứ tự ưu tiên: `motion/keyframes/custom.json` (20 icon làm tay, từng bộ phận) > `auto.json` (1.488 icon mức Sát nhất và Trung bình, cả khối) > preset. Build gộp thành `/data/motion.<hash>.json` (khoảng 62 KB gzip), chỉ tải khi bật Animation; chạy bằng Web Animations API (`src/lib/motion-keyframes.ts`), mỗi phần tử con một animation đã gộp gốc + bộ phận, lấy mẫu 60 khung/giây.
- Nguồn keyframe: `scripts/motion-ref-v1/` (`gen.py` spec 20 icon; `auto.py` nhận dạng kiểu chuyển động của mẫu Iconly khớp nhất: lật, xoay, nghiêng, lắc, nhảy, nhún, phồng, rồi dựng lại bằng đường cong của Healing). Không chép keyframe gốc.
- Trang `/motion/`: 12 icon có keyframe riêng, chạy một lượt khi mở và khi đổi style.
- Chi tiết icon (hộp thoại và trang `/icons/<tên>`, 09/12/2026): icon lớn chạy một lượt khi mở và khi đổi style, chạy lại khi rê chuột hoặc bấm nút Play (`playIcon` ở `src/lib/motion-play.ts`), không phụ thuộc công tắc Animation của lưới.
- Animated SVG (tab Animated, 09/12/2026): `animatedSvg` ở `src/lib/motion-export.ts` xuất SVG có `<style>` với CSS `@keyframes` nhúng bên trong, không cần JavaScript, chạy được trong `<img>`, nền CSS và HTML. Ba kiểu: Loop (lặp, nghỉ 1,2 giây), Once (một lượt khi tải), Hover (chỉ khi SVG nhúng trực tiếp). Dùng cùng dữ liệu với web: keyframe riêng, hoặc preset đổi sang track (`presetSpec`). Mỗi phần tử con lấy mẫu 60 khung/giây cộng đúng các mốc keyframe, rồi bỏ khung nằm trên đường thẳng (sai số dưới 0,01 đơn vị, 0,3 độ). Kiểm tra 13 icon x 4 style so với bản chạy trên web: lệch tối đa 0,16 đơn vị viewBox (0,2px ở cỡ 24); file 1,5 đến 17 KB. Tôn trọng `prefers-reduced-motion`.
- Animated SVG cố định (09/12/2026): build sinh `/svg-animated/<style>/<tên>.svg` cho mọi icon (kiểu Loop), ghi trong `icons.json` (`animatedSvg`) và SKILL.md mục 5. CSS do `animationCss` (`src/lib/motion-css.ts`, không cần DOM) sinh, cùng hàm với tab Animated; đọc SVG và đo hộp bao bằng `src/lib/svg-node.ts` (khớp `getBBox` trên 14.012 file, lệch tối đa 0,013 đơn vị). 84 file thử giống hệt bản trên web (2 file lệch 0,001 do làm tròn). Tổng 43,5 MB, không commit; build thêm khoảng 35 giây.
- Lottie JSON (09/12/2026): nút Lottie ở tab Animated, `lottieOf` (`src/lib/motion-lottie.ts`, không cần DOM). Mỗi phần tử con của SVG thành 1 null layer (chuyển động gốc) và 1 shape layer (chuyển động bộ phận và độ mờ, vì Lottie không truyền độ mờ qua layer cha), tất cả dưới 1 null layer phóng 400% (khung 72px, 60 fps, khung lấy mẫu như Animated SVG, nối thẳng). Path đổi sang bezier (cả cung tròn); circle, ellipse, rect đổi sang path cùng điểm đầu và chiều vẽ như SVG; vẽ nét (`d`) thành Trim Paths (d âm: vẽ từ đầu kia). Màu: màu đang chọn (mặc định đen). So với Animated SVG trên lottie-web (22 icon x 4 style, 8 thời điểm): trung vị lệch 0,01% điểm ảnh; envelope lệch tới 20% vì lottie-web giữ độ dày nét khi phóng không đều, chấp nhận.
- Lottie cố định (09/12/2026): build sinh `/lottie/<style>/<tên>.json` cho mọi icon (lặp, màu đen, 72px, 60 fps), ghi trong `icons.json` (`lottie`) và SKILL.md mục 5. Không commit. Khung hình ghép thành đoạn easing bezier của Lottie (`animated()` ở `motion-lottie.ts`: mỗi đoạn là đường Hermite bậc ba, tay nắm x 1/3 và 2/3, độ dốc tìm bằng bình phương tối thiểu, kéo dài tới khi lệch quá sai số: vị trí 0,005 đơn vị, phóng 0,15%, xoay 0,15°, độ mờ 0,5%, Trim 0,2%); phần tử cùng chuyển động gốc dùng chung null layer. Tổng 188 MB còn 83 MB (bell outline 8,9 KB còn khoảng 4 KB, gzip khoảng 1 KB); trung vị lệch so với Animated SVG 0,04%.
- Kiểm tra tự động (09/12/2026): `npm run motion:verify` (`scripts/motion-verify.ts`) trên bản build: web so với Animated SVG (13 icon x 4 style, lệch tối đa 0,05 đơn vị) và Lottie so với Animated SVG (22 icon x 4 style, trung vị dưới 0,5%, từng file dưới 25%). Lần đầu: 0,021 và trung vị 0,01%.
- Ba lỗi sửa cùng đợt Lottie (09/12/2026), ở cả web, Animated SVG và file cố định: preset có độ mờ (slide) giờ nhân với `opacity` sẵn có của phần tử (lớp duo 0,4 không còn hiện đậm); Loop dùng `infinite backwards` (lớp phụ trễ 50 ms không còn hiện trọn trong lúc chờ); vẽ nét dùng `stroke-dasharray: 1 2` và dashoffset nhân 1,01 (không còn chấm tròn ở đầu nét lúc ẩn). Track `d` của bộ phận nằm trên phần tử tô (không có nét, ví dụ dấu tick circle-check và đuôi paper-plane ở Fill / Fill Duo) tự đổi thành hiện dần + phóng 0,6 đến 1 (`reveal` trong `planFor`; độ mờ = 1 - |d|, quanh tâm của chính phần tử nếu bộ phận không có biến đổi khác), ở web, Animated SVG, file cố định và Lottie. Kiểu Once không giữ khung cuối (`backwards`, giống web): mọi track kết thúc ở dáng nghỉ hoặc quay trọn vòng đối xứng (gear 180°).
- Hiệu năng trên điện thoại (đo lại 09/12/2026, 375px, CPU chậm 4 lần): file keyframe 552 KB (63 KB gzip), parse 15 ms, chỉ một lần khi bật Animation; mỗi lần chạy icon khoảng 6,5 ms xử lý (preset CSS 5,2 ms); trang `/motion/` chạy 12 icon cùng lúc giữ 60 FPS, không có long task (khung chậm nhất 33 ms). Kết luận: không cần tối ưu thêm.

## Lò xo (Linh duyệt 09/12/2026)
- Soạn chuyển động bằng lò xo, tính sẵn khi chạy, không thư viện ngoài (GSAP, Motion không dùng ở web; Motion chỉ cân nhắc cho gói React sau này). Easing của một đoạn track: `"spring:<tên>"`, build đổi thành `"s<bounce>"` theo `motion/springs.json`. Lõi: `springEase` ở `src/lib/motion-core.ts` (tỉ số tắt dần = 1 - bounce, thời gian lắng co vào đúng đoạn, 20% cuối khép dần về đích nên không giật).
- 4 mức dùng chung: snappy 0,3 (xoay, lật, trượt), bouncy 0,5 (nhảy), wobbly 0,7 (nhún, phồng, nghiêng), shake 0,8 (lắc). Linh chỉnh ở trang https://claude.ai/artifact/3iN5AndX2hk3TPMUT92N81 (Copy cấu hình) rồi sửa `motion/springs.json`.
- Dùng cho: 6 preset và 1.488 icon tự sinh (`auto.py` bản 2). 20 icon làm tay (`custom.json`) chưa đổi.
- Chạy lại khi đang chạy dở (rê chuột lại, bấm Play): không nhảy về đầu, nối mượt từ dáng hiện tại vào lượt mới trong 120 ms (`playKeyframes`).
- Website, bản xuất Animated SVG và trang chỉnh dùng chung lõi `motion-core.ts` (lấy mẫu, rút gọn khung), nên chạy giống nhau (lệch tối đa 0,02 đơn vị viewBox khi kiểm tra 13 icon x 4 style).

## Preset dùng chung (Linh duyệt 08/12/2026)
Bản 2 (09/12/2026) theo số đo Iconly (`docs/motion-reference.md`): easy ease `cubic-bezier(0.33, 0, 0.67, 1)`; bounce bật từ 60% lên 114% rồi nhún tắt dần; pulse phồng 117% rồi dao động tắt dần; wiggle lắc tắt dần 16 độ, 2 nhịp; rotate một vòng dài hơn 1,35 lần; slide 3,4 đơn vị. Dao động tính theo A(1-t)sin(kπt), kết thúc đứng yên hẳn.
Icon chưa có animation riêng dùng 1 trong 6 preset. Bản 3 (09/12/2026, lò xo): preset viết thành track như keyframe riêng (`presetSpec` ở `src/lib/motion-presets.ts`), chạy chung đường với keyframe (`playKeyframes`); `motion/presets.css` đã bỏ. Gán preset: `presetFor()`.
- Thứ tự ưu tiên: `motion/<tên>.json` (làm riêng) > luật theo tên > preset của danh mục.
- Luật theo tên: refresh, sync, gear, settings, loader... xoay; bell, alarm, phone lắc; heart, star, like nhún. Mũi tên trượt theo từ chỉ hướng trong tên (up, down, left, back...), mặc định sang phải.
- Preset tác động lên từng phần tử con trực tiếp của `<svg>`, quanh tâm icon (`transform-box: view-box`); lớp màu phụ Duo trễ `--hi-motion-lag`.
- `draw` cần `pathLength="1"` (renderer gắn cho phần tử có nét); Fill / Fill Duo không có nét nên `draw` đổi thành `pulse`.

| Preset | Danh mục |
|---|---|
| draw | Charts, Design & Development, Editing, Files, UI & Layout |
| slide | Arrows, Filtering & Sorting, Transportation |
| wiggle | Communication, Emoji, Gaming, Hands, Sound & Music, Time |
| bounce | Animals & Nature, Bookmarks & Favorites, Fashion & Beauty, Food, Holidays, Home & Buildings, Maps & Location, School & Education, Shopping, Sport, Users |
| pulse | Accessibility, AR & VR, Business & Finance, Healthcare & Medical, Love & Romance, Photography & Video, Security, Signs & Symbols, Technology & Devices, Weather, Uncategorized |
| rotate | Loaders |

## Hiệu năng (đo 08/12/2026)
Playwright, giả lập iPhone 13, CPU chậm 4 lần (giống điện thoại tầm trung), Chromium không GPU nên số thật trên máy sẽ tốt hơn. 200 icon Outline Duo, 5 giây.

| Tình huống | Bình thường | CPU chậm 4 lần |
|---|---|---|
| 200 icon đứng yên | 60 fps | 60 fps |
| Vài icon chạy cùng lúc (3 icon mới mỗi 200 ms, như rê chuột), animation từng phần | 60 fps | 43 fps |
| Vài icon chạy cùng lúc, animation cả khối `<svg>` | 60 fps | 59 fps |
| Cả 200 icon chạy cùng lúc, từng phần | 21 fps | 6 fps |
| Cả 200 icon chạy cùng lúc, cả khối | 60 fps | 10 fps |

Kết luận:
- Lưới icon: chỉ chạy khi hover / chạm từng ô (đã đề xuất), không tự chạy cả lưới. Animation từng phần vẫn mượt.
- Chỗ trình diễn tự chạy (trang chủ, hero): tối đa khoảng 12 icon, chạy lần lượt, dùng animation cả khối `<svg>` (trình duyệt đẩy sang GPU).
- Không lặp vô hạn trong lưới; dừng animation của ô đã cuộn khỏi màn hình.

## Lưu ý kỹ thuật
- CSS `transform` thay hẳn thuộc tính `transform` của phần tử SVG, nên phần tử được animation không được có thuộc tính này. Build (`scripts/lib/svg-normalize.ts`, plugin `healingBakeTransforms`, 08/12/2026) đã xử lý cả 225 chỗ: 205 rect xoay bội số 90 độ hoặc lật và 10 path được gộp vào toạ độ; 42 rect và 10 ellipse xoay chéo (45 độ...) không gộp được thì bọc trong một `<g>` riêng. So pixel 188 file thay đổi: không khác (lệch tối đa 21/255 ở một góc khử răng cưa của `shovel`).
- Khi gắn `data-part` theo `partMap`: phần tử nằm một mình trong `<g>` không thuộc tính thì gắn lên `<g>` đó.
- File gốc trong `icons/` không đổi; chỉ dữ liệu build thay đổi.
