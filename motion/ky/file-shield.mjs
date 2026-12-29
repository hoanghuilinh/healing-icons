import { spec, net, mang, den } from "./_dung.mjs";
import { gap } from "./file.mjs";
import { ghep } from "./archive-bookmark.mjs";
import { trangCo } from "./file-refresh.mjs";
// Dấu khiên dùng chung cho các họ (folder-shield, user-shield, users-shield): đỉnh khiên ở (x, y), rộng 5,5, cao 6,5, nửa trái đặc; ở cả bốn style hình như nhau.
export const KHIEN = (x, y) => `M${x} ${y}l2.75 1.25v2.94c0 1.54-2.75 2.31-2.75 2.31c0 0-2.75-.77-2.75-2.31v-2.94z`;
export const NUA = (x, y) => `M${x} ${y}l-2.75 1.25v2.94c0 1.54 2.75 2.31 2.75 2.31z`;
export const veKhien = (x, y, c) => mang("khien", NUA(x, y), c) + net("khien", KHIEN(x, y), c);
/** Khoảng hở 1,5 quanh khiên; bot: hẹp lại bao nhiêu. */
export const hoKhien = (x, y, part = "khien", bot = 0) => den(part, KHIEN(x, y), `stroke="#000" stroke-width="${4.5 - 2 * bot}" stroke-linejoin="round"`);
/** Khiên thu lùi và ngả ra sau, rồi giơ phắt lên dựng thẳng và dừng gấp lúc T, giữ thế chắn tới `giu`, hạ về chỗ. len: độ cao giơ lên. */
export const gioKhien = (dur, x, y, T = 345, { len = 1.2, ngang = -0.6, giu = T + 170, to = 1.06 } = {}) => ({
  o: `${x} ${y + 3.6}`,
  r: `150O 17, 190L 17, ${T}F -5, ${T + 70}O 1.5, ${T + 130}G 0`,
  s: `150O .8, 190L .8, ${T}F ${to}, ${giu}L ${to}, ${giu + 170}G .97, ${giu + 270}G 1`,
  tx: `2L -.16, 150O -.16, 190L -.16, ${T}F ${ngang}, ${giu}L ${ngang}, ${giu + 170}G -.16, ${dur - 2}L -.16, ${dur - 1}L 0`,
  ty: `2L -.16, 150O .55, 190L .55, ${T}F ${-len}, ${T + 70}O ${-len + 0.3}, ${giu}G ${-len + 0.2}, ${giu + 170}G -.16, ${dur - 2}L -.16, ${dur - 1}L 0`,
});
const DUR = 880, T = 345;
export default {
  y: "Khiên thu lùi ngả ra sau rồi giơ phắt lên chắn và dừng gấp, trang giấy rụt người ngả ra núp sau khiên, dòng chữ co lại, góc giấy gập hé lên, rồi khiên hạ về",
  spec: spec(DUR, {
    khien: gioKhien(DUR, 14.5, 10.75, T),
    than: { o: "9 17", r: "298L 0, 395O -5.6, 515L -5.6, 680G 1, 810G 0", tx: "298L 0, 395O -.4, 515L -.4, 680G 0" },
    ...gap(DUR, "305L 1, 415O .44, 520L .44, 690G 1.08, 810G 1"),
    chu2: { o: "5.75 9.75", up: "than", d: "250L 0, 345O .2, 515L .2, 680G 0" },
  }, { tron: true }),
  ve: ghep(trangCo({ mep: [7.8461, 8.94901], dai: [9.7662, 9.25, 9.25], ho: hoKhien(14.5, 10.75) + hoKhien(14.5, 10.75, "than", 0.12), chu2: "chu2" }), (c) => veKhien(14.5, 10.75, c)),
};
