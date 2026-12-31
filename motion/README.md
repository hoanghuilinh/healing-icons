# motion/

Mọi số đo (tx, ty, gốc `vb`) theo khung 24 x 24 từ 31/12/2026. Các bộ sinh cũ ở `scripts/motion-springs/gen.py`, `scripts/motion-ref-v1/` viết số theo khung 18 và tự nhân 4/3 lúc ghi (`scripts/lib/frame24.py`).

Dành cho Đợt 2 (animation). Mỗi icon một file `<tên icon>.json` theo kiểu `MotionSpec` trong
`src/lib/motion-types.ts`. Quyết định duyệt lưu ở `decisions.json` (gốc repo); chỉ icon có
trạng thái `approved` mới được đưa lên website chính.

Quy tắc layer, preset, easing, thời lượng: xem `.claude/skills/icon-motion/SKILL.md` (tạo khi bắt đầu Đợt 2).

## Animation theo vật (29/12/2026, lớp đang dùng)

- Nguồn viết tay: `vat/<nhóm>.txt`. Cú pháp: `.claude/skills/icon-motion/cu-phap.md`.
- `npm run motion:vat` sinh `keyframes/vat.json` và `vat-map.json` cho mọi nhóm (chạy 4 nhóm song song). Không sửa tay hai file này.
- `scripts/motion-vat/cuoi.ts` kiểm khung cuối trùng hình tĩnh, `thieu.ts` kiểm thiếu và trùng động tác, `sheet.ts` xuất dải khung hình để xem.
- Lớp này đè mọi lớp bên dưới. Các lớp cũ giữ lại để so sánh, chưa xoá.

## Phân phần (08/12/2026)
20 icon thử nghiệm đã có `motion/<tên>.json` với `parts` và `partMap` (chưa có `options`): heart, bell, gear, download, upload, magnifier, trash, star, circle-check, lock, eye, refresh, calendar, user, envelope, paper-plane, house, map-pin, sun, thumbs-up.
- `partMap[style][i]` là phần của phần tử SVG thứ i trong file gốc; file icon gốc không bị sửa.
- Đã kiểm tra: số phần tử khớp file gốc, `tint` trùng đúng các phần tử `data-color="color-2"` của Outline Duo.
- `shapeChanges` ghi chỗ Fill gộp nhiều phần thành một path (gear, circle-check, lock, eye, paper-plane, map-pin, calendar Fill Duo): muốn animation riêng từng phần ở style đó thì Linh tách path trong Figma.

## 30 icon làm tay bằng lò xo (09/12/2026)
plus, xmark, check, copy, pen, filter, link, sliders, menu, volume, microphone, camera, image, message, wifi, globe,
credit-card, bookmark, folder, gift, key, cloud, bolt, moon, battery, clock, circle-info, triangle-warning, lightbulb, rocket.
Sửa ở `scripts/motion-springs/gen.py` rồi chạy `python3 scripts/motion-springs/gen.py`: ghi `motion/<tên>.json` (partMap) và
`motion/keyframes/springs.json`. Không sửa tay hai file đó. Build gộp `auto.json` < `custom.json` < `inward.json` < `springs.json`
(`custom.json` do `scripts/motion-ref-v1/gen.py` ghi đè nên để riêng; `inward.json` ghi tay: icon vẽ chạm mép khung, chỉ được nhấn vào trong). Sau khi sửa: `npm run icons`, `npm run motion:check`,
`npm run build`, `npm run motion:verify`.

20 icon theo Iconly (`custom.json`) cũng được `gen.py` đổi sang lò xo và ghi vào `springs.json` (09/12/2026): sửa số đo gốc
ở `scripts/motion-ref-v1/gen.py`, rồi chạy lại `scripts/motion-springs/gen.py`.

Icon không dùng kiểu lật (chữ, số, ký hiệu tiền, mũi tên lệch trái phải, vì lật sang gương làm ngược hình): `motion/no-flip.json`
(tên -> `pop` hoặc `wiggle`). Thêm icon vào file này rồi chạy `python3 scripts/motion-ref-v1/unflip.py` (10/12/2026).
Tự chọn danh sách: `npm run motion:noflip` (soi gương + tối đa 30% flip mỗi danh mục), 10/12/2026.

## 10 icon thử quy tắc "đi theo" (15/12/2026)
umbrella, anchor, door-open, flag, desk-lamp, pendulum, mailbox, tag, clothes-hanger, hammer: bộ phận treo hoặc gắn vào bộ phận
chính chạy trễ 40 đến 160 ms, biên độ lớn hơn, nảy nhiều hơn (`follow()` trong `scripts/motion-springs/gen.py`). Cách làm và
quy tắc: `.claude/skills/icon-motion/SKILL.md`.
