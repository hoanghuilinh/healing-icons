# Quy tắc giao diện

Sửa file này trước khi đổi quy tắc, rồi mới code.

| Thông số | Giá trị |
|---|---|
| Bố cục, tương tác | Theo icons.kubai.design (được phép); nội dung chữ tự viết |
| shadcn | preset `b1HXwyDE8`, style radix-rhea, base Neutral, menu Default, accent Subtle |
| Lưới icon | 24 x 24, nét 2 (từ 31/12/2026); `viewBox` lấy từ `VIEW_BOX` (`src/lib/icon-types.ts`), không viết tay |
| Font | Inter (`--font-sans`), Geist Mono cho code |
| Khung trang | `CONTAINER` trong `src/lib/site.ts` (`max-w-7xl px-4 sm:px-6`), mọi trang dùng chung |
| Ngôn ngữ website | Tiếng Anh; riêng Docs có thêm bản tiếng Việt `/docs/vi/` |

## Màu
- Chỉ dùng token shadcn qua class (`bg-background`, `bg-muted`, `text-muted-foreground`, `bg-primary`, `border-border`...). Cấm hex, `oklch()` viết tay, class màu Tailwind có sẵn trong component, `style={{ color }}`.
- `primary` trung tính (đen ở nền sáng, gần trắng ở nền tối) như Kubai: chỉ cho hành động chính.
- `brand` (green 700 sáng / 400 tối, khớp logo `#008236`, đổi 16/12/2026): chỉ để trang trí nhỏ (ví dụ icon trong badge hero).
- Màu icon người dùng chọn: bảng `ICON_COLORS` trong `src/lib/svg-tools.ts` (hex vì phải ghi ra file SVG) và class `.icon-tint[data-icon-color]`, `.swatch[data-swatch]` trong `globals.css` trỏ tới biến Tailwind cùng màu. Thêm màu thì sửa cả hai chỗ.
- Nền tối: lớp phụ duo của icon có màu được pha sáng (`--hi-c2` trong `globals.css`), chỉ trên web.
- Sáng / tối: class `.dark` qua `next-themes`, chỉ đổi ở `ThemeToggle`.
- Thanh địa chỉ trên điện thoại (`theme-color`): màu logo `BRAND_HEX` (`src/lib/site.ts`), cả sáng lẫn tối. Favicon: `src/app/icon.svg` (chính file logo), kèm `icon.png`, `favicon.ico`, `apple-icon.png` render từ SVG.

## Icon trong giao diện
- `<UiIcon name="..." />` (mặc định 16px, `size-[18px]` cho nút icon ở header). Danh sách ở `scripts/ui-icons.ts`; outline cho giao diện thường, fill cho trạng thái đang chọn.
- Icon của thư viện: `<IconGlyph name category style size />` (tự tải dữ liệu danh mục).

## Component dùng cho việc gì
| Việc | Component |
|---|---|
| Hành động chính (Copy SVG, Browse icons) | `Button` default |
| Hành động phụ (tải SVG/PNG, Documentation) | `Button` outline |
| Nút icon, link phụ | `Button` ghost `size="icon"` / `icon-sm` |
| Chọn style | `SegmentedControl` (mỗi nút ôm theo chữ với padding đều, nền `bg-muted`, nút chọn `bg-background` + shadow) |
| Chọn màu | nút tròn `role="radio"` + `.swatch`; thứ tự Mixed (mặc định), Emerald, Blue, Violet, Pink, Orange, Black (id `default`, `currentColor`; ở nền tối tên là White). `Mixed` (vòng cầu vồng) tô mỗi icon một màu theo vị trí trong lưới (`mixedColor` ở `src/lib/svg-tools.ts`). Cuối hàng là nút `+` (`CustomColorButton`, react-colorful): chọn màu tự do, giá trị hex đi qua biến `--icon-custom` (ngoại lệ duy nhất được set style màu) |
| Cỡ icon | `SegmentedControl` 16 / 24 / 32 / 48 / 56, cùng hàng với màu, style và nút Select (không dùng slider, không ô nhập số) |
| Chi tiết icon | `Dialog` (lưới) hoặc trang `/icons/<tên>` |
| Danh mục | Sidebar sticky, cuộn riêng (`overscroll-contain`). Bấm danh mục: cuộn tới đúng nhóm trong danh sách All (`/icons/#slug`), không sang trang khác; sidebar tự sáng mục đang xem khi cuộn (scroll-spy) và giữ mục đó trong khung nhìn. Trang `/icons/category/*` vẫn giữ cho SEO và link chia sẻ. Mobile: `Sheet` bên trái, mở ra cuộn tới mục đang chọn. Trang 2.5D và 3D dưới `lg`: thêm hàng chip dính dưới header, chọn chip (hoặc mục trong `Sheet`) là chỉ hiện danh mục đó, giữ trong URL `?category=<slug>`; gõ tìm kiếm thì bỏ lọc |
| Thanh công cụ | Dính dưới header khi cuộn (từ `lg`), có bóng khi đang dính; mobile không dính |
| Lên đầu trang | `BackToTop` góc dưới phải, hiện khi cuộn quá 1200px |
| Phím tắt | `/` tìm kiếm, ←/→ đổi style, 1 đến 5 đổi cỡ (không chạy khi đang gõ hoặc đang mở hộp thoại) |
| Footer | Ẩn ở trang duyệt icon (`/icons/`, `/icons/category/*`) qua `FooterGate`; credit Kubai vẫn ở các trang khác |
| Lựa chọn của người dùng | style / màu / cỡ / animation / framework lưu `localStorage` (`hi:style`, `hi:color`, `hi:size`, `hi:motion`, `hi:framework`, qua `useStoredState`), giữ khi đổi danh mục |
| Chia sẻ icon | Nút Copy link cạnh Copy name trong chi tiết icon; mỗi trang `/icons/<tên>` có ảnh Open Graph 1200x630 (file tĩnh `/og/<tên>.png`, sinh lúc build ở `src/app/og/[file]/route.tsx`; phải có đuôi .png để Vercel trả đúng `image/png`) |
| Ảnh chia sẻ trang chủ, danh mục | `/og/site/home.png`, `/og/site/<slug>.png` (`src/app/og/site/[file]/route.tsx`): tiêu đề + lưới 8 icon màu Mixed |
| SEO | `/sitemap.xml` (mọi trang, kể cả từng icon) và `/robots.txt` (`src/app/sitemap.ts`, `robots.ts`) |
| Trang icon trên điện thoại | Khi nút Copy SVG cuộn khỏi màn hình, hiện thanh Copy SVG dính đáy (`stickyCopy` của `IconDetail`, dưới `md`); tới dòng cuối footer thì ẩn |
| Trang 404 | `src/app/not-found.tsx` + `NotFoundClient`: lấy phần cuối đường dẫn, sửa chính tả (`correctQuery`), gợi ý tối đa 12 icon, ô tìm kiếm sang `/icons/?q=` |
| Changelog | Trang `/changelog/` đọc `data/changelog.json` (mới nhất trước); `icons:import --apply` tự thêm mục (icon mới, vẽ lại, xoá), Linh sửa tiêu đề, tóm tắt trước khi commit. Trường tuỳ chọn `animated` (tên icon) hiện mục "Animated" kèm lưới icon và link `/motion/`, ghi tay khi có đợt animation mới. Link ở footer |
| Ảnh chia sẻ nhẹ | Route `/og/*` nén ngay khi tạo ảnh (`compressedPng` ở `src/lib/og-png.ts`, sharp, PNG bảng màu): 143 MB còn 40 MB. Không dùng `postbuild` vì Vercel lấy file từ kết quả build của Next |
| Số đếm ở sidebar | Đếm icon có style đang chọn (icon chưa có style đó không tính) |
| Icon liên quan | Cuối phần chi tiết icon, tối đa 12 icon (`relatedIcons` ở `src/lib/related.ts`: cùng họ tên, cùng tag, cùng danh mục). Trong Dialog bấm là đổi icon; ở trang `/icons/<tên>` là link |
| Copy nhanh trên ô | Nút copy nhỏ góc ô icon, hiện khi hover hoặc focus (ẩn trên màn hình cảm ứng); copy SVG theo style, màu, cỡ đang chọn |
| Không có kết quả | Gợi ý từ khoá (`suggestQueries` ở `src/lib/search.ts`: từ đồng nghĩa, rồi từ gần đúng chính tả); chỉ gợi ý từ có kết quả |
| Chọn nhiều icon | Thanh dưới cùng: Clear, Copy sprite (một SVG gồm các `<symbol id="hi-<tên>">`, `buildSprite`), Download ZIP. Ở 375px nút rút gọn thành Sprite / ZIP |
| Chuyển động (trang chủ) | Mục "In motion" sau "Recently added": 6 icon có keyframe riêng (bell, heart, rocket, wifi, gift, sliders; `HomeMotion`), ô `rounded-3xl bg-muted/60` là link sang `/icons/<tên>/`, lưới 3 / 6 cột. Cuộn tới thì tải keyframe và chạy lần lượt một lượt; rê chuột chạy lại. Nút outline "Animated icons" sang `/motion/`. Câu hướng dẫn đổi theo loại màn hình (`pointer-fine:` chuột: "Hover…"; cảm ứng: "Tap…"), áp dụng cả ở `/motion/` |
| Icon mới (trang chủ) | Mục "Recently added", tối đa 24 icon, lấy từ `data/added.json` (do `icons:import --apply` ghi ngày). Không có icon mới thì ẩn |
| Thống kê | `@vercel/analytics` (`<Analytics />` ở layout). Sự kiện: `copy_svg`, `download_svg`, `download_png`, `download_zip`, `copy_sprite`, `copy_link`, `copy_animated_svg` (kèm `trigger`), `download_lottie`, `copy_package` (kèm `framework`), (`copy_svg` có `from`: grid, detail, detail-sticky), `search_no_results` (kèm từ khoá) |
| Docs song ngữ | Nội dung ở `src/components/DocsArticle.tsx` (`CONTENT.en`, `CONTENT.vi`): sửa Docs thì sửa cả hai ngôn ngữ, cùng id mục. Nút chuyển English / Tiếng Việt ở đầu trang; hai trang khai báo `alternates.languages` (hreflang) |
| Animation (Đợt 2) | Nút icon `animation-fast` cạnh Select (`aria-pressed`, mặc định tắt, lưu `hi:motion`). Bật thì rê chuột / chạm vào ô, icon chạy một lần (`playIcon` ở `src/lib/motion-play.ts`): keyframe riêng nếu có (dữ liệu tải khi bật), không thì preset (`presetSpec`); cùng chạy bằng `playKeyframes` (Web Animations API, lò xo). Máy bật giảm chuyển động luôn đứng yên |
| Chuyển động trong chi tiết icon | Nút Play (ghost `icon-sm`, góc trên phải khung xem trước, `UiIcon play`); icon lớn chạy một lượt khi mở / đổi style và khi rê chuột. Tab code thứ tư "Animated": `SegmentedControl` Loop / Once / Hover, nút Lottie (outline, `LottiePreview`) cùng hàng bên phải: mở Popover phát thử đúng kiểu đang chọn (Loop lặp; Once chạy một lượt; Hover chạy khi rê chuột; Once / Hover có nút Replay) (lottie-web bản light, chỉ tải khi mở, 47 KB gzip; màu mặc định lấy theo màu chữ để thấy được ở nền tối), cỡ file và nút Download tải `<tên>.json` theo màu đang chọn (`lottieOf`), một dòng ghi chú, code từ `animatedSvg` |
| Trang `/motion/` | 12 icon có keyframe riêng, lò xo (`SHOWCASE` ở `src/app/motion/page.tsx`: bell, heart, trash, rocket, circle-check, wifi, volume-up, sliders, refresh, gift, check-double, sun (22/12/2026 thay download, eye bằng hai chuyển động làm tay mới); `MotionShowcase`, chạy theo `specFor` để đúng chuyển động từng style): `SegmentedControl` chọn style, nút Play all (outline), ô `rounded-3xl bg-muted/60`; lưới 2 / 3 / 6 cột. Rê chuột (chỉ chuột) hoặc chạm vào ô thì chạy lại; mỗi ô có nút Replay ghost `icon-sm` góc trên phải (`UiIcon play`, cho bàn phím) và tên icon là link sang `/icons/<tên>/`. Link ở footer (Animated icons) |
| Tab code "npm" trong chi tiết icon | Sau tab React: `SegmentedControl` React / Vue / Svelte (lưu `hi:framework`), một dòng ghi chú có link Docs, code import đúng icon và style đang xem từ gói (`packageSnippet` ở `src/lib/svg-tools.ts`, kèm màu đang chọn và `animate="hover"`). Không làm 3 tab riêng vì 6 tab tràn ở 375px. Link `?tab=npm` (thêm `&framework=vue` tuỳ chọn) mở thẳng tab đó và cuộn tới; Docs mục `packages` link `/icons/bell/?tab=npm`. Icon / style có sau 1.0.0 (`data/package-since.json`, workflow Packages auto ghi) hiện thêm dòng "Needs @healing-icons/<framework> <bản> or later." |
| Khối code trong Docs | `CodeCopy`: nút copy ghost `icon-sm` góc trên phải; nhãn và thông báo theo ngôn ngữ trang (`<Code vi>` ở `CONTENT.vi`) |
| Docs mục `packages` | Huy hiệu version npm (shields.io, đọc thẳng từ npm), lệnh cài, code React / Vue / Svelte, bảng props (khung cuộn `tabIndex={0}`), demo `PackagesDemo`: 4 ô `rounded-2xl bg-muted/60` (bell hover, heart click, circle-check mount có nút Replay ghost `icon-sm`, refresh loop), dùng đúng `createIcon` của gói React |
| Docs mục `upgrade` | Sau `packages`: bảng 0.x / 1.0 (`UpgradeTable`, `table-fixed` và `[overflow-wrap:anywhere]` để 375px thấy đủ hai cột, không cuộn ngang). README 3 gói link tới `/docs/#upgrade` |
| Trang `/skill/` | Skill cho AI: khối code có nút copy (`CopyBlock`), nút tải ZIP (outline), danh sách đường dẫn cố định (`/icons.json`, `/svg/`, `/svg-animated/`, `/lottie/`, SKILL.md). Link ở menu đầu trang, footer (AI skill) và mục `skill` trong Docs hai ngôn ngữ |
| Bộ icon 2D / 2.5D | `IconTypeTabs` trên thanh công cụ của `/icons/` và `/2-5d/`: là link (mỗi bộ một trang), mang theo `?q=`. Icon 2.5D hiện bằng `<img>` từ `/svg-2-5d/`, nền ô `tile-25d`; cỡ 40 / 56 / 72 / 96 (`hi:25d-size`), không có màu, style, Animation. Chi tiết: tải PNG 64 đến 1024 (`hi:25d-png`), code React / HTML / SVG. Icon trùng tên ở hai bộ có link qua lại |
| Bộ icon 3D | Cùng bố cục trang với 2.5D (`ColorIconBrowser`), thêm `SegmentedControl` Clay / Armor (`hi:3d-style`), cỡ mặc định 72. Chi tiết: ảnh dựng sẵn, nút outline "Rotate in 3D" mới tải khung xoay (kéo, phím mũi tên), "Reset angle" khi đã xoay; nút chính Download PNG giữ góc đang xem, Copy PNG, WebP. Vật không bao giờ vượt khung: khi xoay thì thu về cỡ an toàn, giảm chuyển động thì đổi cỡ ngay |
| Thông báo | `toast` (sonner) |
| Gợi ý nút icon | `Tooltip` |

## Kích thước, khoảng cách
- Spacing bội số 4px. Ô icon trong lưới: tối thiểu 104px, cách nhau 12px, `rounded-2xl bg-muted/60`.
- Bo góc: khối lớn `rounded-3xl`, ô và ô nhập `rounded-xl` / `rounded-2xl`.

## Trợ năng (WCAG AA)
- Chữ phụ `text-muted-foreground` phải đạt 4.5:1 trên cả `bg-background` và `bg-muted` (token đã chỉnh 08/12/2026). Không làm nhạt thêm bằng `opacity-*`.
- Nút trong Popover (có `aria-expanded`) không dùng `role="radio"`: dùng `aria-pressed`.
- Tabs luôn có `TabsContent` cho mỗi tab (`forceMount`, ẩn bằng `data-[state=inactive]:hidden`) để `aria-controls` trỏ đúng. Khung code cuộn được có `tabIndex={0}`.
- Thứ tự tiêu đề không nhảy cấp (h1 rồi h2, không h1 rồi h3).
- Đổi giao diện lớn: chạy axe-core (Playwright) trên `/`, `/icons/`, `/icons/heart/`, `/docs/`, `/docs/vi/`, `/changelog/`, `/motion/` ở nền sáng và tối, phải 0 lỗi.

## Kiểm tra trước commit (mọi lệnh phải không ra kết quả)
```bash
grep -rnE "#[0-9a-fA-F]{3,8}\b" src/components src/app --include=*.tsx   # trừ chuỗi code mẫu trong trang Docs / trang chủ
grep -rnE "(text|bg|border)-(red|green|blue|emerald|slate|gray|zinc|amber|orange|pink|violet)-[0-9]" src/components src/app   # trừ chuỗi code mẫu
grep -rn "lucide-react" src
grep -rn $'\xe2\x80\x94' src docs README.md CLAUDE.md
```
