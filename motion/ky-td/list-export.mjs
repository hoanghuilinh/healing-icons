import goc, { bangChuyen } from "../ky/list-export.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Băng chuyền xuất hàng: hai dòng nhảy bổng lên khỏi kệ, dòng dưới rơi chúi đầu đập xuống ray làm cả ray lún sâu, bị cuốn vào đầu mũi tên bắn mũi tên vọt xa, dòng trên rơi lộn nhẹ xuống hàng dưới nảy lên, cột phun một dòng mới dài quá cỡ vào hàng trên, mũi tên trôi về",
  spec: spec(DUR, bangChuyen(DUR, {
    cho: [345, 415, 500], moi: 510, mui: "80L 0, 200S -1, 415L -1, 535O 5.6, 605L 5.6, 835G -.7, 985G 0", lun: "343L 0, 405O 2.4, 560S -.6, 720S 0",
    d2: { ya: "170S -3.2, 190L -3.2, 283F 1.1, 334L 7.1, 1060L 7.1", yb: "170S -3.8, 198L -3.8, 293F 1.1, 345L 7.1, 1060L 7.1", a: "170S -1.9, 1060L -1.9", b: "170S -4.9, 1060L -4.9" },
    d1: { ya: "180S -4.2, 360L -4.2, 495F 5.2, 590S 3.7, 695S 4.6667, 1060L 4.6667", yb: "180S -5, 367L -5, 502F 5.5, 599S 3.6, 706S 4.6667, 1060L 4.6667", a: "170S -1, 375L -1, 660G 0", b: "170S -2.4, 375L -2.4, 660G 0" },
    d3: { a: "0L -5.3333, 565L -5.3333, 710O 2.4, 860G -.4, 990G 0", b: "0L -13.85, 510L -13.85, 655O 4.2, 690L 4.2, 860G -.6, 990G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
