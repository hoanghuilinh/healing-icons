import goc, { bangChuyen } from "../ky/list-export.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Băng chuyền xuất hàng: hai dòng nhảy bổng lên khỏi kệ, dòng dưới rơi chúi đầu đập xuống ray làm cả ray lún sâu, bị cuốn vào đầu mũi tên bắn mũi tên vọt xa, dòng trên rơi lộn nhẹ xuống hàng dưới nảy lên, cột phun một dòng mới dài quá cỡ vào hàng trên, mũi tên trôi về",
  spec: spec(DUR, bangChuyen(DUR, {
    cho: [345, 465], moi: 485, mui: "80L 0, 200S -1, 347L -1, 470O 5.6, 560L 5.6, 810G -.7, 970G 0", lun: "343L 0, 405O 2.4, 560S -.6, 720S 0",
    d2: { ya: "170S -3.2, 190L -3.2, 283F 1.4, 334L 8, 1060L 8", yb: "170S -3.8, 198L -3.8, 293F 1.4, 345L 8, 1060L 8", a: "170S -1.9, 1060L -1.9", b: "170S -4.9, 1060L -4.9" },
    d1: { ya: "180S -4.2, 335L -4.2, 470F 5.2, 565S 3.7, 670S 4.6667, 1060L 4.6667", yb: "180S -5, 352L -5, 487F 5.4, 582S 3.6, 687S 4.6667, 1060L 4.6667", a: "170S -1, 350L -1, 640G 0", b: "170S -2.4, 350L -2.4, 640G 0" },
    d3: { a: "0L -5.3333, 540L -5.3333, 690O 2.4, 840G -.4, 980G 0", b: "0L -13.85, 485L -13.85, 635O 4.2, 675L 4.2, 840G -.6, 980G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
