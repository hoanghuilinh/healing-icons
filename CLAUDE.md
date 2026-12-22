# Healing Icons

Website thư viện icon Healing Icons (do Linh vẽ), dùng lâu dài. Repo này được làm lại từ đầu ngày 08/12/2026; bản cũ (web, 8 gói npm, extension) nằm ở nhánh `legacy-final`, không dùng nữa.

@AGENTS.md
@docs/ui-rules.md

## Mở đầu phiên
1. `git pull`, đọc file này rồi `docs/HANDOFF.md` (trạng thái, việc tiếp theo, quyết định đã chốt). Nhật ký chi tiết cũ ở `docs/history.md`, chỉ đọc khi cần.
2. Mọi thứ cần biết nằm trong repo, không dựa vào bộ nhớ phiên cũ.

## Lộ trình
- **Đợt 1**: website icon tĩnh, bố cục và tương tác theo icons.kubai.design (đã được tác giả cho phép; chỉ chép giao diện, KHÔNG chép icon, logo, tên, chữ, số liệu của Kubai; credit ở footer).
- **Đợt 2**: animation cho icon + web phụ để duyệt option (khung dữ liệu: `src/lib/motion-types.ts`, `motion/`).
- **Đợt 3**: cải tiến theo yêu cầu sau. Chỉ làm đợt hiện tại, nhưng giữ kiến trúc để đợt sau không làm lại.

## Stack
Next.js 16.5.1 (App Router, Turbopack, `output: "export"`), React 19.3.1, TypeScript 5, Tailwind CSS 4.3, shadcn/ui 4.24 (style radix-rhea, base neutral), radix-ui, next-themes, @tanstack/react-virtual, fflate, SVGO 4. Node >= 22.6 (script `.ts` chạy bằng `--experimental-strip-types`). Hosting: Vercel, project `healing-icons`, tự deploy khi push `main`.

## Lệnh
- `npm run icons`: build dữ liệu icon (tự chạy trước `dev` và `build`).
- `npm run icons:import -- <thư mục hoặc .zip>`: nhập bộ icon mới (mirror: nguồn mới là duy nhất). Mặc định chạy thử, ghi `reports/import-report.md` + `reports/import-preview.html`; Linh duyệt xong mới chạy lại với `--apply`. Báo cáo ghi lỗi màu khác đen, lớp mờ sai độ mờ (Outline Duo 0.3, Fill Duo 0.4 hoặc 0.2) và lớp mờ thiếu `data-color="color-2"`; hình ra ngoài khung 18 x 18 (lố quá 0,05, xác nhận bằng điểm ảnh) và style bị dời chỗ so với các style khác cùng tên (cần Playwright, khoảng 40 giây). Lớp `<g clip-path>` khung 18 x 18 do Figma xuất khi bật Clip content được tự gỡ. Icon bị xoá hoặc đổi tên: ghi `"tên cũ": "tên mới"` vào `data/renamed.json` và thêm redirect `/icons/<tên>` (có và không có `/` cuối), `/og/`, `/svg/:style/`, `/svg-animated/:style/`, `/lottie/:style/` trong `vercel.json` (`npm run icons` dừng nếu thiếu).
- `npm run icons:pending -- <commit trước khi sửa> <style/tên>...`: chạy mỗi khi sửa hình icon thẳng trong repo; ghi vào `data/figma-pending.json`. `icons:import` gặp hình cũ của icon trong danh sách thì giữ bản trong repo và báo; Figma đã sửa theo thì `--apply` tự bỏ khỏi danh sách.
- `npm run icons:style-audit`: sau `npm run icons`, tìm icon có một style vẽ khác hẳn các style còn lại (khoảng 20 giây, ghi `reports/style-audit.json`, không commit). Số trên 0,1 thì xem bằng mắt. `icons:import` tự so như vậy với icon mới hoặc vẽ lại và ghi vào báo cáo.
- `npm run motion:check`: sau `npm run icons`, kiểm tra nhãn bộ phận (`data-part`) của icon có file `motion/` có nằm cùng chỗ ở mọi style không, và cú nhảy keyframe (đoạn `0,0,1,1` dài 1 tới dưới 3 khung hình) phải đúng khung 60 fps để Lottie khớp Animated SVG. Chạy mỗi khi sửa `motion/` hoặc import icon mới.
- `npm run motion:verify`: sau `npm run build`, so web với Animated SVG và Lottie với Animated SVG (Playwright, 5 trang chạy song song, khoảng 1 phút); phải in "đạt". Chạy mỗi khi sửa `src/lib/motion-*.ts`, `svg-node.ts`, keyframe hoặc preset.
- `npm run motion:sheet -- <tên,tên>`: sau `npm run icons`, chụp bảng khung hình Animated SVG (mỗi hàng icon x style, mỗi cột một thời điểm) ra `reports/motion-sheet.png` (không commit) để duyệt chuyển động bằng mắt. Tuỳ chọn `--styles`, `--times`, `--out`, `--random 40` (ngẫu nhiên trong icon tự sinh).
- `npm run motion:inward-page [-- <tên,tên>]`: sau `npm run icons`, sinh trang duyệt kiểu nhấn vào trong `reports/inward-review.html` (không commit; lưới chạy lặp, chọn style, lọc biến thể). Đăng làm trang riêng tư để Linh bình luận tên icon chưa đẹp.
- `npm run motion:clip` (CI Motion verify đo icon PR đổi, tên lấy từ `scripts/motion-changed.cjs`; smoke chỉ chạy khi PR đổi phần gói): sau `npm run icons`, tìm icon có chuyển động vượt khung 18 x 18 (bị cắt), mọi icon x 4 style, khoảng 16 phút, ghi `reports/motion-clip.json`; `-- <tên,tên>` để đo vài icon. `-- --fit` tự thu biên độ icon bị cắt theo nấc (ghi `motion/fit.json`, mỗi nấc chạy lại `npm run icons`), bắt đầu từ báo cáo lần đo trước. Đo chặt, không dung sai (Linh không cho vượt khung dù một chút); icon thu tới 0,3 vẫn vượt (vẽ chạm mép) thì `--fit` tự chuyển sang kiểu nhấn vào trong (`motion/keyframes/inward.json`; biến thể ở `scripts/lib/inward.ts`: nhấn, nhấn nghiêng, nén xuống chọn theo tên, riêng danh mục users / hands / communication nhấn rồi gật; trừ icon làm tay ở `custom`, `springs`, `remade`), để không icon nào gần như đứng yên. Chạy sau khi sửa preset, keyframe hoặc nhập icon mới (Linh báo icon bị cắt, 15/12/2026).
- `npm run motion:weak [-- <tên,tên>] [--styles outline,fill]`: sau `npm run icons`, tìm icon gần như đứng yên ở bất kỳ style nào (độ mạnh = lệch điểm ảnh lớn nhất chia lượng viền của icon, nên hình đặc và hình nét cùng thang; dưới 1 là yếu; kiểu nhấn khoảng 1,8 đến 3), bỏ icon làm tay, khoảng 32 phút cả bộ 4 style, ghi `reports/motion-weak.json` và `reports/motion-amount.json`; thoát mã 1 nếu có icon yếu (CI Motion verify đo icon PR đổi). `-- --fix` chuyển icon yếu sang kiểu nhấn vào trong chỉ ở style bị yếu (trường `styles` trong `inward.json`; style khác giữ chuyển động cũ và hệ số `fit`; yếu cả 4 style thì áp mọi style và bỏ hệ số ở `fit.json`); icon đã là kiểu nhấn mà vẫn yếu (thường nét mảnh) thì sang nhấn nghiêng. Rồi chạy lại `npm run icons` và `motion:clip`. `--handmade` để đo cả icon làm tay (chỉ xem; dùng kèm `--fix` thì thêm kiểu nhấn cho style yếu của icon làm tay).
- `npm run motion:noflip`: sau `npm run icons`, chọn icon tự sinh không nên lật (soi gương: chữ, số, tiền, mũi tên lệch trái phải; và mỗi danh mục tối đa 30% kiểu flip), ghi `motion/no-flip.json` rồi đổi trong `auto.json` sang pop / wiggle. Chạy sau mỗi lần sinh lại `auto.json` hoặc nhập icon mới (`-- --dry` để chỉ xem danh sách).
- `npm run motion:remake -- <tên,tên>`: đo chuyển động mẫu tham khảo theo từng bộ phận (số đo chỉ ở `references/iconly-parts.json`, không commit) rồi làm lại thành keyframe lò xo tự viết ở `motion/keyframes/remade.json` (nấc 50 ms); so khung hình bằng `node scripts/motion-remake/compare.cjs <tên>`. Xem `scripts/motion-remake/README.md`.
- `npm run packages:build`: sau `npm run icons`, sinh 3 gói `@healing-icons/react`, `vue`, `svelte` vào `packages/<tên>/dist/` (không commit; `-- vue` để build một gói). Tên cũ trong `data/renamed.json` thành alias @deprecated.
- `npm run packages:drift`: sau `packages:build -- react`, so gói với bản mới nhất trên npm. Phát hành khi icon đổi là tự động: workflow Packages drift comment vào PR (kèm số bản sẽ phát hành), Packages auto sau merge chạy `-- --apply` (nâng bản vá cả 3 gói, Changelog README + `data/changelog.json`, `data/package-since.json`), commit lên main (tác giả Linh) rồi chạy Release.
- `npm run packages:prepare`: chạy trong PR có đổi icon hoặc chuyển động, trước khi commit lần cuối: nâng bản vá 3 gói, ghi Changelog (README, web) và `package-since.json` ngay trong PR, nên sau merge workflow chỉ chạy Release, không commit thêm và website chỉ deploy một lần (22/12/2026).
- Phát hành tay (khi đổi code gói): nâng version cả 3 `packages/*/package.json` (bằng nhau), thêm `### <version>` vào `## Changelog` cả 3 README qua PR, rồi `gh workflow run release.yml` (npm Trusted Publishing; Linh cho phép Claude tự chạy, 10/12/2026). Release tự tạo GitHub Release từ Changelog của `packages/react/README.md`; lỗi thì tự mở issue.
- `npm run packages:smoke`: sau `packages:build`, cài thử 3 gói vào dự án React / Vue / Svelte trống, chạy trong Chromium (animate, props, tree-shaking, types, tên cũ, ví dụ SKILL.md mục 6, code mẫu Docs, code tab npm); chặn nếu README thiếu Changelog hoặc có link repo private. Phải in "đạt". `-- --from npm [--latest]` để thử bản đã phát hành. Chạy trong CI Motion verify, Release (trước và sau khi đăng) và mỗi thứ Hai (Packages weekly; lỗi thì tự mở issue).
- `npm run dev`, `npm run build` (ra thư mục `out/`), `npm run lint`, `npm run typecheck`.
- Xem bản build: `cd out && python3 -m http.server 3100`.

## Icon
- Nguồn: `icons/<style>/<category>/<name>.svg`, 4 style: `outline`, `outline-duo`, `fill`, `fill-duo`. Tên và danh mục: kebab-case tiếng Anh. Tag ở `data/tags.json` (dùng chung mọi style), tên danh mục ở `data/categories.json`.
- Không tự xoá file icon gốc. Mọi thay đổi icon đi qua git.
- `scripts/icons-build.ts`: SVGO (giữ id/class/data-*, không gộp path/group để làm animation), viewBox 0 0 18 18, màu đen thành `currentColor`, lớp `data-color="color-2"` dùng `var(--hi-c2,currentColor)`. Sinh `public/data/`, `public/svg/`, `public/svg-animated/`, `public/lottie/`, `public/icons.json` và `src/generated/` (không commit) và `reports/icons-report.md` (có commit: icon thiếu style, lỗi, thiếu tag).
- Icon trong giao diện website lấy từ chính bộ này: khai báo ở `scripts/ui-icons.ts`, dùng `<UiIcon name="..." />`. Không dùng Lucide, Heroicons, Font Awesome, Material, emoji. `shadcn add` sinh import `lucide-react`: đổi sang `UiIcon` ngay.

## Quy tắc chung
- Trả lời Linh bằng tiếng Việt, ngắn gọn; thuật ngữ kỹ thuật giữ tiếng Anh. Không dùng dấu gạch ngang dài (U+2014) trong văn bản và nội dung website.
- Việc lớn: đề xuất kế hoạch, chờ duyệt. Việc nhỏ cứ làm. Quyết định của Linh ghi vào `docs/HANDOFF.md` kèm ngày và lý do.
- File tham khảo tải về (Iconly, Kubai...) để trong `references/`, đã nằm trong `.gitignore`: không bao giờ commit, không đưa vào build.
- Commit: email `hoanghuilinh123@gmail.com` (Vercel Hobby chặn deploy nếu người commit không phải chủ project). Phiên cloud: mỗi việc một nhánh `claude/<chủ đề>`, PR nháp; lint, typecheck, build sạch thì squash merge. Nhánh `claude/**` không có bản xem trước Vercel (`git.deploymentEnabled` trong `vercel.json`, để không chạm giới hạn 100 deploy mỗi ngày của Hobby): kiểm tra giao diện bằng build cục bộ; gom việc thành 1 đến 2 PR mỗi ngày.
- Thay đổi giao diện: chụp màn hình 375px và 1280px, sáng và tối.
- Báo cáo icon cho Linh phải ghi đủ, không tóm tắt mơ hồ: với mỗi icon nêu tên, danh mục, style nào đã có (kèm đường dẫn file), style nào còn thiếu; gọi style bằng tên hiển thị (Outline, Outline Duo, Fill, Fill Duo) và nhắc tên thư mục trong zip nếu khác (`glyph-duo`). Nếu đề xuất danh mục thì kiểm tra icon cùng họ đang ở danh mục nào trước khi nói. (Linh yêu cầu 08/12/2026.)
- Mỗi lần Linh góp ý: làm xong thì luôn kèm mục **Đề xuất thêm** (2 đến 4 cải tiến hoặc tư vấn liên quan, có lý do ngắn), Linh duyệt rồi mới làm. (Linh yêu cầu 08/12/2026.)
- Khi cần Linh làm gì trên dịch vụ ngoài (Vercel, GitHub, Figma...): luôn gửi link thẳng tới đúng trang cài đặt, không chỉ mô tả đường đi. Vercel: `https://vercel.com/hoanghuilinhs-projects/healing-icons/<trang>` (ví dụ `/analytics`, `/settings/environment-variables`). (Linh yêu cầu 08/12/2026.)
- Linh cho phép Claude tự làm và tự chạy mọi việc (merge, Release, kiểm tra) mà không cần Linh thao tác thêm (10/12/2026). Việc cần tài khoản riêng của Linh (token npm, Figma) thì báo một lần kèm link.
- Cuối phiên: cập nhật `docs/HANDOFF.md` (ngắn, theo mục; chi tiết dài để `docs/history.md`).
