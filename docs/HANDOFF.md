# HANDOFF

Trạng thái hiện tại và việc tiếp theo. Cập nhật cuối mỗi phiên; ghi ngắn, chi tiết và nhật ký cũ để ở `docs/history.md`.

## Trạng thái (17/12/2026)

### Website
- Chạy ở https://healing-icons.vercel.app (Vercel, tự deploy khi push `main`). Bản cũ ở nhánh `legacy-final`.
- Trang: `/`, `/icons` (lưới, tìm kiếm, màu, style, cỡ, chọn nhiều, ZIP, sprite), `/icons/<tên>`, `/icons/category/<slug>`, `/docs` + `/docs/vi/`, `/changelog/`, `/motion/`, `/skill/`, 404 gợi ý icon. Quy tắc giao diện ở `docs/ui-rules.md`.
- Dữ liệu: 3.503 icon, 36 danh mục, đủ 4 style. Icon xoá / đổi tên: `data/renamed.json` + redirect trong `vercel.json` (`npm run icons` kiểm tra).
- SEO: sitemap, robots, ảnh Open Graph từng icon và trang; Search Console đã xác minh.

### Animation (Đợt 2)
- **Trang duyệt duy nhất**: https://claude.ai/artifact/LciZpr1TYCtomwkRHF1QmS (3.503 icon cạnh mẫu Iconly, 3 mức; Linh bấm Ổn / Cần sửa, chọn mẫu, ghi nhận xét; tự lưu, Claude đọc bằng `db_query`, collection `reviews`). Cách dựng lại: `scripts/motion-review/README.md`. Không tạo thêm trang duyệt animation khác; trang cũ đã bỏ.
- Mức giống Iconly (ghép hình, 10/12/2026): Sát nhất 792, Trung bình 839, Kém 1.872.
- 60 icon keyframe riêng từng bộ phận (thêm 10 icon quy tắc "đi theo" 15/12/2026), lò xo (`motion/keyframes/springs.json`: 30 làm tay + 20 theo Iconly, nguồn `scripts/motion-springs/gen.py`); 1.488 icon tự sinh cả khối (`auto.json`, `scripts/motion-ref-v1/auto.py`); còn lại preset theo danh mục (`src/lib/motion-presets.ts`). Độ nảy chung ở `motion/springs.json`.
- 20 icon Sát nhất làm lại từng bộ phận theo nhịp tham khảo (`motion/keyframes/remade.json`, ưu tiên cao nhất khi gộp; `scripts/motion-remake/`): số đo gốc chỉ ở `references/iconly-parts.json` (không commit), `remake.cjs` rút còn 1.110 keyframe lò xo (từ 4.988 khung), thu biên độ để không vượt khung (16/12/2026). Mốc thời gian theo nấc 50 ms (3 khung 60 fps) để Lottie khớp Animated SVG; `motion:check` chặn cú nhảy lệch khung. PR #104 (thay PR #97, gộp một commit để lịch sử không chứa số đo). Linh giao Claude tự duyệt (16/12/2026): khung đầu và khung cuối ép về đúng hình tĩnh (kênh `d` nghỉ là 0; góc xoay đầu bội 180 độ thì dời cả kênh), `text-align-justify` thu biên độ 0,2 (17/12: thay bằng chuyển động riêng ở `custom.json`, 3 dòng co lệch so le rồi bật lò xo về đủ rộng, neo mép trái; bỏ khỏi `remade.json`, `fit.json`). Đã duyệt bằng bảng khung hình và đo so hình tĩnh, merge. Trước đây chờ Linh duyệt trên trang (lọc "Chỉ icon làm lại theo nhịp tham khảo").
- Kiểu flip giới hạn bằng `npm run motion:noflip` (`motion/no-flip.json`): còn 270 / 1.488 (18%), không danh mục nào quá 30%.
- Xuất ra: web (lưới, chi tiết icon, trang chủ "In motion", `/motion/`), Animated SVG `/svg-animated/`, Lottie `/lottie/`.
- Kiểm tra: `motion:check`, `motion:verify`, `motion:clip` (vượt khung), `motion:weak` (gần như đứng yên) chạy trong CI "Motion verify" trên PR; `motion:sheet` để duyệt bằng mắt.

### Gói npm
- `@healing-icons/react`, `vue`, `svelte` 1.0.6 (17/12/2026). Nguồn `packages/*`, dùng chung `motion-runtime.ts` với website. Docs mục `packages`, `upgrade`; tab code "npm" ở chi tiết icon.
- Phát hành: icon đổi thì tự động (Packages drift comment vào PR, Packages auto sau merge: nâng bản vá, Changelog, commit, Release). Code gói đổi thì nâng bản tay qua PR rồi `gh workflow run release.yml`.
- An toàn: smoke test trước / sau khi đăng và mỗi thứ Hai; Release, Packages auto hoặc weekly lỗi thì tự mở issue. Đăng bằng npm Trusted Publishing (không dùng NPM_TOKEN). Trusted Publisher phân biệt chữ hoa thường tên repo: đổi tên repo thì xoá rồi tạo lại ở cả 3 gói (`hoanghuilinh/healing-icons`, workflow `release.yml`, không environment); không sửa tại chỗ được.

### Skill cho AI
- https://healing-icons.vercel.app/skill/, nội dung `skill/healing-icons/SKILL.md` (zip tự đóng khi `npm run icons`). Mục 6 (gói npm) được smoke test chạy tsc: sửa thì giữ ví dụ đúng API.

### Chưa làm
- Demo StackBlitz trong Docs: phiên cloud không mở được stackblitz.com để kiểm tra (Linh không mở host, 10/12/2026).

## Quyết định đã chốt
| Ngày | Quyết định | Lý do |
|---|---|---|
| 16/12/2026 | Mọi component icon trong Figma bật Clip content (13.689 component, 4 trang style) để thấy phần lố khung khi vẽ; `icons:import` tự gỡ lớp `clip-path` khung, báo hình ra ngoài khung 18 x 18 và style bị dời chỗ so với style khác | Linh duyệt sau khi phát hiện 14 file Fill lệch 0,5 (đã dời lại trong Figma: 12 file đó và thêm 25 Fill, 4 Fill Duo dời chỗ so với style khác; `label-2-plus`, `label-2-minus` Fill có mũi nhọn rộng 18,5, cần vẽ lại đầu nhọn). Còn `user-bubble-check` Outline, Outline Duo lố 0,1 do SVGO đổi đường cong thành cung (`makeArcs`), không phải lỗi hình vẽ (đã sửa 17/12) |
| 16/12/2026 | Linh giao Claude tự duyệt mọi việc cần duyệt theo đề xuất. Đã merge PR #104 (20 icon làm lại), #105 (logo mới Healing Green), #106 (theme-color màu logo, favicon SVG, CI chạy lint + typecheck); đóng 2 PR Dependabot của repo cũ; đổi tên script cho trung tính (`motion-remake`, `motion-ref-v1`, `references-index.py`, `docs/motion-reference.md`, lệnh `motion:remake`) | Repo đã public. Release npm 1.0.6 lỗi 404 do repo đổi tên thành `hoanghuilinh/healing-icons` (chữ thường): Linh cần sửa Trusted Publisher trên npm cho 3 gói rồi chạy lại Release |
| 17/12/2026 | 205 icon bị thu biên độ dưới 0,3 (gần như đứng yên) chuyển sang kiểu nhấn vào trong (`inward.json`, 3 biến thể chọn theo tên: nhấn, nhấn nghiêng 8 độ, nén xuống neo đáy; về không nảy quá 1), bỏ khỏi `fit.json`. `user-bubble-check`: tắt `makeArcs` của SVGO (`NO_ARCS` ở `scripts/lib/svg-normalize.ts`) vì cung SVGO tạo ra phình ra ngoài khung | Linh giao Claude làm mọi việc làm được. `motion:clip` 206 icon: 0 vượt khung; `brightness-increase` làm chuyển động riêng ở `custom.json` (tia co về chân rồi toả ra lần lượt theo chiều kim đồng hồ, mặt trời nảy). `motion:clip --fit` dừng ở nấc 0,3, dưới đó tự chuyển sang kiểu nhấn vào trong |
| 17/12/2026 | Thêm 121 icon có hệ số 0,3 / 0,4 mà chuyển động yếu (đo điểm ảnh: lệch tối đa dưới 0,5 lần mực icon, kiểu nhấn khoảng 0,8 đến 1,2) sang kiểu nhấn vào trong; biến thể thứ 4 "nhấn rồi gật" cho danh mục users / hands / communication (`scripts/lib/inward.ts`). Tổng 360 icon kiểu nhấn. Lệnh `motion:inward-page` sinh trang duyệt; trang riêng tư https://claude.ai/artifact/LeFA9jhyccrgHQXYB3iJ54 | Linh duyệt đề xuất. `motion:clip` 360 icon x 4 style: 0 vượt khung |
| 22/12/2026 | Changelog thêm mục "Motion that stays inside the frame" (17/12, 566 icon Animated); trang `/motion/` thay download, eye bằng volume-up, check-double và chạy theo `specFor` (đúng chuyển động từng style); `motion:sheet` ghi nhãn theo nguồn đang dùng (làm tay, làm riêng, nhấn vào trong, preset) | Linh duyệt đề xuất. Giữ 12 icon ở `/motion/` để lưới 6 cột đủ hàng và theo giới hạn hiệu năng |
| 17/12/2026 | Keyframe chỉ cho vài style: trường `styles` (và `else` do build gắn: keyframe thấp hơn hoặc preset), xử lý chung ở `resolveSpec` (`src/lib/motion-presets.ts`) cho web, Animated SVG, Lottie, gói npm. 45 icon yếu ở Fill trở lại vẽ nét ở Outline, kiểu nhấn chỉ ở style yếu. `check-double` (hai tick hiện lần lượt rồi nhấn nhẹ), `loader-6` (cung quay một vòng; Outline Duo thêm kiểu nhấn vì chỉ có lớp mờ quay) làm chuyển động riêng. Đổi preset thì CI chỉ đo icon dùng preset (`motion-changed.cjs`). Tắt bản xem trước Vercel cho nhánh `claude/**` | Linh giao Claude tự quyết theo đề xuất. Vercel Hobby chạm giới hạn 100 deploy mỗi ngày lần thứ hai (17/12 16:31 UTC); `motion:clip` các icon đổi: 0 vượt khung, `motion:weak`: 0 yếu, `motion:verify` (thêm 4 icon chỉ định style), `packages:smoke` đạt |
| 17/12/2026 | `motion:weak` đo cả 4 style, thang mới chia cho lượng viền (trước chia lượng mực nên hình đặc luôn bị điểm thấp), ngưỡng 1. Thêm 46 icon yếu ở Outline Duo / Fill / Fill Duo sang kiểu nhấn (phần lớn preset vẽ nét: ở Fill dùng phồng nhưng bị thu biên độ còn 0,3 nên gần như đứng yên; Outline mất kiểu vẽ nét). `shape-line`, `grid-2x2` nhấn nghiêng; `--fix` tự đổi icon nhấn còn yếu sang nhấn nghiêng. `volume-up` (loa nhấn, sóng âm hiện lần lượt) và `media-record` (chấm ghi hình nhấp nháy hai nhịp) làm chuyển động riêng ở `custom.json` | Linh duyệt đề xuất. `motion:clip` các icon đổi: 0 vượt khung |
| 17/12/2026 | Thêm 158 icon chuyển động yếu (độ mạnh dưới 0,5, đo cả bộ bằng `npm run motion:weak`) sang kiểu nhấn vào trong; đồng bộ 34 icon nhấn cũ ("nhấn 0,86") sang 4 biến thể mới; `asterisk`, `currency-yen` dùng nhấn nghiêng vì nét mảnh nhấn thường vẫn yếu. Tổng 518 icon kiểu nhấn. CI Motion verify chặn icon yếu trên icon PR đổi | Linh duyệt đề xuất. `motion:clip` 192 icon x 4 style: 0 vượt khung; `motion:weak` cả bộ: 0 icon yếu. Lệnh đo dừng mọi animation từ đầu (trước đó icon chạy xong trước khi đo bị tính là đứng yên, kết quả dao động 185 đến 230) |
| 17/12/2026 | Gom nhiều thay đổi vào một PR / một lần merge | Vercel Hobby giới hạn 100 deploy mỗi ngày (chạm 16/12 lúc 12:16 UTC); mỗi push lên main và mỗi push nhánh PR đều tính một lượt |
| 16/12/2026 | Mọi repo của Linh chuyển public (dự án cộng đồng); `healing-references` (có zip Iconly) chuyển lại private. PR #97 đóng, thay bằng PR #104 cùng nội dung gộp một commit | Main chưa từng chứa dữ liệu Iconly, chỉ script; `motion/keyframes/iconly.json` chỉ nằm ở 2 commit của nhánh PR #97. Repo public nên Actions miễn phí, hết lỗi billing |
| 16/12/2026 | 43 file icon lệch khung thay bằng bản sửa trong file Figma riêng "[HL] Icons - Sửa vị trí icon lố khung" (37 Fill dời lên 0,5; `label-2-plus`, `label-2-minus` Fill vẽ lại mũi nhọn theo Fill Duo; Fill Duo `cube-settings` x +0,25, `diagram-venn` y -0,25, `diet-calendar` x -0,5, `sack-coins` y -0,5); giữ `data-color`, độ mờ theo file gốc | Linh duyệt bản sửa trên Figma. `icons:import` còn 0 lỗi ngoài `user-bubble-check`; `motion:clip` 43 icon: 0 vượt khung |
| 15/12/2026 | Chuyển động chỉ nằm trong khung 18 x 18, không cho biên độ vượt khung (kể cả kiểu bay ra rồi quay lại như một số icon Iconly; không dùng `overflow: visible`), `motion:clip` không dung sai | Linh chốt sau khi xem Iconly: 93,5% file của họ nằm trọn trong khung |
| 15/12/2026 | Chuyển động không được vượt khung 18 x 18: `npm run motion:clip` đo mọi icon x style; icon bị cắt được thu biên độ (`fit` trong `motion/fit.json`: xoay, dịch nhân `fit`, co giãn thành `1 + (s - 1) * fit`; icon xoay trọn vòng giữ đủ 360° và thu nhỏ hình khi đang xoay, nhỏ nhất `0,5 + 0,5 * fit`, để dừng đúng tư thế nghỉ), áp dụng chung web, Animated SVG, Lottie, gói npm | Linh báo nhiều icon bị cắt khi chuyển động ra ngoài khung cha (đo chặt không dung sai: 1.542 icon vượt khung; 1.533 icon thu biên độ, 34 icon vẽ chạm mép chuyển sang kiểu nhấn vào trong `motion/keyframes/inward.json`, 14 file Fill lệch 0,5 so với các style khác nên lố khung, cần chỉnh vị trí) |
| 15/12/2026 | Quy tắc "đi theo" (follow-through): bộ phận treo / gắn vào bộ phận chính trễ 40 đến 160 ms, biên độ lớn hơn, nảy nhiều hơn, cùng dừng đúng tư thế nghỉ. Thử 10 icon (umbrella, anchor, door-open, flag, desk-lamp, pendulum, mailbox, tag, clothes-hanger, hammer). Skill làm animation `.claude/skills/icon-motion/SKILL.md`. Jiggicons bản miễn phí cài ở `references/jiggicons/` chỉ để học nguyên tắc, không chép số đo | Linh duyệt đề xuất sau khi xem jiggicons.com (chuyển động theo vật thật, lò xo, bộ phận đi theo) |
| 11/12/2026 | Gói React 1.0.4: mọi module mở đầu bằng `"use client"` (sinh trong `packages-build.ts`, smoke test kiểm tra) | Import thẳng được trong React Server Component của Next.js; Healing Portfolio đang phải bọc qua một file client |
| 10/12/2026 | Icon có mẫu Iconly tương tự (mức Sát nhất, Trung bình): làm chuyển động giống nhất có thể, từng bộ phận, đúng nhịp, biên độ, easing của mẫu (thay giới hạn "chỉ học số đo" ngày 08/12). File, đường vẽ Iconly vẫn không đưa vào repo hay gói. Một trang duyệt duy nhất, tự lưu | Linh: Iconly làm rất tốt, Linh đã mua bản quyền; nhiều link duyệt gây rối, dễ sót |
| 08/12/2026 | Làm lại từ đầu, đè lên repo `Healing-Icons` | Giữ tên repo, project Vercel, địa chỉ web; bản cũ ở nhánh `legacy-final` |
| 08/12/2026 | Style thứ 4 tên `fill-duo` (bỏ `glyph-duo`) | Theo brief của Linh |
| 08/12/2026 | Zip là nguồn icon mới hoàn toàn; các lần cập nhật sau Linh gửi zip cùng cấu trúc | Theo brief; icon không có trong zip sẽ bị xoá |
| 08/12/2026 | Giữ tag tìm kiếm cũ | Khớp theo tên icon |
| 08/12/2026 | Build tĩnh (`output: "export"`), website tiếng Anh | Brief yêu cầu build tĩnh; thư viện cho người dùng quốc tế |
| 08/12/2026 | Chưa làm gói npm, Skill, Submit, Partners, Icon sets | Ngoài phạm vi Đợt 1 |
| 09/12/2026 | 20 icon thử làm lại theo Iconly: keyframe riêng từng bộ phận, viết lại từ số đo (thời điểm, biên độ, easing), lấy mẫu 60 khung/giây ra CSS (`scripts/motion-remake0/`). Icon mức Kém (1.872) dùng preset chung theo danh mục, Linh duyệt theo nhóm | Bám sát Iconly mà không chép file; nhóm Kém không có mẫu để học |
| 09/12/2026 | Làm skill cho AI (Linh duyệt): đường dẫn cố định `/svg/<style>/<tên>.svg`, `/icons.json`, `skill/healing-icons/SKILL.md` tự viết, tải zip ở trang `/skill/` | Tham khảo cách Kubai làm skill nhưng chữ tự viết; tải zip từ web thay vì clone repo (repo private) |
| 08/12/2026 | Đợt 2 bản đầu: animation bằng CSS/SVG (không Lottie), có bộ quy tắc chuyển động riêng (`docs/motion-rules.md`, bản nháp) | Nhẹ, đổi màu được; Healing không giống Iconly |
| 09/12/2026 | Chuyển động dùng lò xo tính sẵn, không thêm thư viện (không GSAP; Motion chỉ cho gói React sau này); rê chuột lại thì nối mượt; xuất Lottie; skill có Animated SVG; làm tay 30 icon phổ biến bằng lò xo | Linh duyệt "Đề xuất thêm". Nhẹ (0 KB thư viện), Animated SVG xuất ra vẫn có độ nảy |
| 09/12/2026 | Chi tiết icon có chuyển động (nút Play, tự chạy khi mở) và tab Animated xuất SVG có CSS keyframes nhúng (Loop / Once / Hover) | Linh duyệt "Đề xuất thêm"; dùng được ở mọi nơi không cần JavaScript |
| 08/12/2026 | Đợt 2 bám sát Iconly nhất có thể (Linh: "rất đúng kỳ vọng"): học và tái hiện cách chuyển động (phần nào động, kiểu, nhịp, easing, thời lượng) trên hình vẽ của Healing, rồi cải tiến. Thay cho quyết định "Healing không giống Iconly" trước đó | Giới hạn: không đưa file, đường vẽ hay keyframe gốc của Iconly vào Healing (bản quyền Iconly, Healing là MIT công khai); keyframe tự viết lại theo số đo |
| 08/12/2026 | Tham khảo Iconly (tài khoản Pro của Linh) tải về `references/` bằng `scripts/references-index.py`, chỉ để học, không chép | Môi trường cloud giữ Developer API Key của Iconly (network secret cho `mcp.iconly.pro`); key tạo / thu hồi ở https://web.iconly.pro/settings/developer |

## Việc Linh cần làm
Chi tiết, lý do và lịch sử từng việc ở `docs/history.md` (mục "10/12/2026: Việc Linh cần làm, bản đầy đủ").

### Nên làm sớm
- Duyệt animation từng icon: https://claude.ai/artifact/LciZpr1TYCtomwkRHF1QmS (gồm cả 60 icon lò xo, lọc "Chỉ 60 icon làm tay"). Lời nhắc điện thoại tối thứ Hai 20:13 (tác vụ `trig_01JSC1mWqfvW6KqkWLY5UQV5`).
- Bật tự xoá nhánh sau merge (proxy không cho Claude đổi): https://github.com/hoanghuilinh/Healing-Icons/settings, mục Pull Requests, tick "Automatically delete head branches". Rồi xoá nhánh tạm `claude/test-weekly-fail` ở https://github.com/hoanghuilinh/Healing-Icons/branches
- Đánh dấu bản 0.x lỗi thời trên npm (máy có Node, `npm login`, hỏi 2FA): `npm deprecate @healing-icons/react@"<1.0.0 || 0.0.0-stage" "Upgrade to 1.x: new API, see https://healing-icons.vercel.app/docs/#upgrade"`, làm tương tự cho `vue`, `svelte`.
- Bật Web Analytics: https://vercel.com/hoanghuilinhs-projects/healing-icons/analytics (Hobby chỉ có lượt xem trang).

### Khi có thời gian
- Figma, tách path ở style Fill để chuyển động từng phần (giữ nguyên hình): `paper-plane`, `calendar` Fill Duo, `sliders`, `battery`, `lightbulb`. Thêm (15/12/2026, quy tắc đi theo): `clothes-hanger` Outline Duo và Fill (tách móc khỏi thanh ngang), `anchor` Fill Duo (tách vòng treo khỏi thân), `pendulum` Fill Duo (tách 3 con lắc), `umbrella` Fill (tách cán khỏi tán nếu đang gộp). Các icon có phần là lỗ khoét (`gear`, `circle-check`, `lock`, `eye`, `map-pin`, `clock`, `circle-info`, `triangle-warning`, `camera`) giữ nguyên. Xong thì gửi zip như mọi lần.
- Figma: chép bản sửa 43 icon (file "[HL] Icons - Sửa vị trí icon lố khung", ttBnShY1Ezlv5naoYxn3iF) về file chính nếu chưa có, nhất là mũi nhọn `label-2-plus`, `label-2-minus` Fill. Icon mới nên chừa lề 1,5 đến 2 đơn vị để còn chỗ chuyển động.
- Dọn tài khoản cũ: biến môi trường Vercel `ADMIN_PASSWORD`, `GITHUB_TOKEN`, `GITHUB_REPO`, biến OAuth; GitHub OAuth App "Healing Icons Admin", token fine-grained cũ, fork `hoanghuilinh/raycast-extensions`; VS Code Marketplace (Remove extension), rút plugin Figma khỏi duyệt.
- Ra mắt: chữ và ảnh ở `docs/launch/` (Product Hunt, awesome list). Gửi awesome list cần chuyển repo Public: https://github.com/hoanghuilinh/Healing-Icons/settings

### Hẹn ngày
- Khoảng 22/12/2026: chụp báo cáo Trang và Hiệu suất ở Search Console gửi Claude để chỉnh tiêu đề, mô tả: https://search.google.com/search-console?resource_id=https%3A%2F%2Fhealing-icons.vercel.app%2F
- Khoảng 06/01/2027: xem sự kiện `copy_package` theo `framework` (cần Vercel Pro) để chọn framework đầu tư tiếp.
- Khi mua tên miền: thêm ở https://vercel.com/hoanghuilinhs-projects/healing-icons/settings/domains, rồi Claude đổi `metadataBase`, `sitemap.ts`, `robots.ts` và thêm property Search Console.

### Ghi nhớ (không cần làm)
- KHÔNG xoá `public/googlee20fee7ccd1d8107.html` (xác minh Search Console; `vercel.json` có rewrite cho đường dẫn này).
- Tác vụ hẹn giờ báo về điện thoại: "Kiểm tra web Healing Icons hằng ngày" (7:47 sáng giờ VN; web, trợ năng, version npm, issue lỗi tự động); "Nhắc Linh gửi số liệu Analytics hằng tháng" (20:17 ngày 1, `trig_014yffPBqHKobuTwqww2ZeEp`: chụp Pages, Referrers, Countries gửi Claude).
- Kho riêng `hoanghuilinh/healing-references` giữ file tham khảo Iconly; không đưa nội dung sang Healing Icons.

## Việc tiếp theo
1. Khi Linh gửi zip icon: `npm run icons:import -- <zip>` (chạy thử), gửi báo cáo + ảnh xem trước, Linh duyệt rồi `--apply`; bổ sung tag, chạy `motion:check` và `motion:noflip`, PR.
2. Đọc kết quả trang duyệt (`db_query`, slug `9eda484c-5372-47d7-a539-72d9d86730ad`, collection `reviews`, lọc `s: "fix"` và `ref`), sửa keyframe, `npm run icons`, `motion:check`, `motion:verify`, rồi dựng lại và đăng lại trang (icon đã sửa tự hiện "cần duyệt lại").
3. Mức Sát nhất: 20 icon thử đã chép từng bộ phận (airplay, arrow-down-to-line, brightness-increase, circle-arrow-in, compact-disk, text-align-justify, nut-2, globe-2, aperture, alert-warning, circle-dollar, wrench, circle-warning, check-2, face-smile-2, sparkle-4, clock-plus, compass, eraser, webcam). Linh duyệt xong thì chạy hàng loạt 792 icon (`scripts/motion-remake/README.md`), soi bảng so sánh, bỏ icon ghép kém.
4. Lần đầu Packages auto chạy thật (PR đổi icon đầu tiên sau 10/12/2026): kiểm tra commit nâng bản trên main, Vercel deploy được, Release đạt, npm có bản mới.
5. Mẫu Iconly (file không đưa vào repo): `references/` mất khi máy cloud bị thu hồi; tải lại bằng `python3 scripts/references-index.py icons` hoặc lấy từ kho `hoanghuilinh/healing-references`.
