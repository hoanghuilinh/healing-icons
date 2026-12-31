import { spec, net, mang, den } from "./_dung.mjs";
import { gap } from "./file.mjs";
import { ghep } from "./archive-bookmark.mjs";
import { trangCo } from "./file-refresh.mjs";
// Dấu khiên dùng chung cho các họ (folder-shield, user-shield, users-shield): đỉnh khiên ở (x, y), rộng 5,5, cao 6,5, nửa trái đặc; ở cả bốn style hình như nhau.
export const KHIEN = (x, y) => `M${x} ${y}l3.6667 1.6667v3.92c0 2.0533-3.6667 3.08-3.6667 3.08c0 0-3.6667-1.0267-3.6667-3.08v-3.92z`;
export const NUA = (x, y) => `M${x} ${y}l-3.6667 1.6667v3.92c0 2.0533 3.6667 3.08 3.6667 3.08z`;
export const veKhien = (x, y, c) => mang("khien", NUA(x, y), c) + net("khien", KHIEN(x, y), c);
/** Khoảng hở 1,5 quanh khiên; bot: hẹp lại bao nhiêu. */
export const hoKhien = (x, y, part = "khien", bot = 0) => den(part, KHIEN(x, y), `stroke="#000" stroke-width="${6 - 2 * bot}" stroke-linejoin="round"`);
/** Khiên thu lùi và ngả ra sau, rồi giơ phắt lên dựng thẳng và dừng gấp lúc T, giữ thế chắn tới `giu`, hạ về chỗ. len: độ cao giơ lên. */
export const gioKhien = (dur, x, y, T = 345, { len = 1.3333, ngang = -0.8, giu = T + 170, to = 1.06 } = {}) => ({
  o: `${x} ${y + 4.8}`,
  r: `150O 17, 190L 17, ${T}F -5, ${T + 70}O 1.5, ${T + 130}G 0`,
  s: `150O .8, 190L .8, ${T}F ${to}, ${giu}L ${to}, ${giu + 170}G .97, ${giu + 270}G 1`,
  tx: `2L -.2133, 150O -.2133, 190L -.2133, ${T}F ${ngang}, ${giu}L ${ngang}, ${giu + 170}G -.2133, ${dur - 2}L -.2133, ${dur - 1}L 0`,
  ty: `2L -.2133, 150O .7333, 190L .7333, ${T}F ${-len}, ${T + 70}O ${-len + 0.4}, ${giu}G ${-len + 0.2667}, ${giu + 170}G -.2133, ${dur - 2}L -.2133, ${dur - 1}L 0`,
});
const DUR = 880, T = 345;
export default {
  y: "Khiên thu lùi ngả ra sau rồi giơ phắt lên chắn và dừng gấp, trang giấy rụt người ngả ra núp sau khiên, dòng chữ co lại, góc giấy gập hé lên, rồi khiên hạ về",
  spec: spec(DUR, {
    khien: gioKhien(DUR, 19.3333, 14.3333, T),
    than: { o: "12 22.6667", r: "325L 0, 420O -5.6, 515L -5.6, 680G 1, 810G 0", tx: "325L 0, 420O -.5333, 515L -.5333, 680G 0" },
    ...gap(DUR, "332L 1, 440O .44, 520L .44, 690G 1.08, 810G 1"),
    chu2: { o: "7.6667 13", up: "than", d: "250L 0, 345O .2, 515L .2, 680G 0" },
  }, { tron: true }),
  ve: ghep(trangCo({ mep: [10.4615, 11.932], dai: [13.0216, 12.3333, 12.3333], ho: hoKhien(19.3333, 14.3333) + hoKhien(19.3333, 14.3333, "than", 0.16), chu2: "chu2" }), (c) => veKhien(19.3333, 14.3333, c)),
};
