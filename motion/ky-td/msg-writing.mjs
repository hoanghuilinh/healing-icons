import { spec } from "./_td.mjs";
import goc from "../ky/msg-writing.mjs";
import { roi } from "./_vien.mjs";
// Mỗi chấm: chùng xuống, phóng lên húc nóc đúng lúc `h`, rơi về. cao: quãng tới sát nóc bong bóng (khe khoảng 0,6).
const huc = (x, h, cao) => ({ o: `${x} 12`, up: "bong", ty: `${h - 165}L 0, ${h - 95}S 1, ${h}S ${-cao}, ${h + 20}L ${-cao}, ${roi(h + 20, h + 150, -cao, 0)}, 715L 0, 760S .9, 860G 0`, sy: `${h - 20}L 1, ${h + 8}S .8, ${h + 70}G 1` });
export default {
  y: "Ba chấm lần lượt phóng lên húc nóc bong bóng, mỗi cú đội nó cao thêm một nấc và chao về bên kia, tới khi lơ lửng nhô khỏi khung thì cả bong bóng rơi phịch xuống, lún nhẹ rồi yên",
  spec: spec(980, {
    bong: { o: "12 22", ty: `180L 0, 255O -1.5, 300S -1.3, 375O -2.8, 420S -2.6, 500O -4.3, 560S -4.4, ${roi(560, 712, -4.4, 0)}, 755O .3, 850G 0`, r: "180L 0, 262O 6, 302S 5, 385O 0, 422S 0, 505O -7, 565S -6, 712S 1.5, 850G 0", sy: "712L 1, 760O .93, 855S 1.015, 940G 1", sx: "712L 1, 760O 1.035, 855S .995, 940G 1" },
    c1: huc(7.3333, 180, 4.8),
    c2: huc(12, 300, 6.6),
    c3: huc(16.6667, 420, 4.8),
  }),
  ve: goc.ve,
};
