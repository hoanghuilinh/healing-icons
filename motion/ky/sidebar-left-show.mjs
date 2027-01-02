import { vachV } from "./sidebar-left-hide.mjs";
import { gon } from "./layout-move-to-bottom.mjs";
const T = { chop: [17, 12], canh: [[13.6667, 8.6667], [13.6667, 15.3333]], huong: 1 };
/** vach, mui, cup: các dãy mốc; ca: cả hộp. */
export const keoChun = (dur, { vach, mui, cup, ca }) => vachV(dur, T, { vach, mui: { tx: mui, cup }, ca });
export default {
  y: "Kéo dây chun: mũi V chụm cánh phóng sang phải, vách ghì lại phía sau một nhịp cho chun căng, rồi bị kéo bật chạy theo, khoang trái mở rộng gần gấp đôi, vách húc vào lưng làm mũi V xoè bẹt ra và hộp giật theo, giữ một nhịp rồi vách trôi về, mũi V về sau",
  ...gon(keoChun(900, {
    vach: "115L 0, 185S -.6, 205L -.6, 375G 4.95, 510L 4.95, 690G -.4, 790S .1, 870S 0",
    mui: "95S -.75, 110L -.75, 225O 1.65, 308L 1.65, 372O 2, 525L 2, 715G -.3, 840S 0", cup: "95L 0, 190O 9, 304L 9, 378O -10, 520L -10, 690G 3, 830S 0",
    ca: { tx: "110L 0, 200S -.3, 318S 0, 400O 1, 510L 1, 700G -.3, 840S 0" },
  })),
};
