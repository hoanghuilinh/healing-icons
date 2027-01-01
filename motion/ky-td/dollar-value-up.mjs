import goc, { H } from "../ky/dollar-value-up.mjs";
import { giaTien } from "../ky/dollar-value-down.mjs";
import { spec } from "./_td.mjs";
const DUR = 1040;
export default {
  y: "Đồng tiền đè đường giá trĩu xuống gần phẳng, rồi một con sóng dâng từ đuôi chạy dọc đường về phía mũi, tung đồng tiền bay bổng khỏi đường ra ngoài khung, sóng tới cuối thì mũi tên quất vọt cao, đồng tiền rơi phịch xuống làm đường trĩu lại một cái rồi yên",
  spec: spec(DUR, giaTien(DUR, H, {
    y0: "200S -1.2, 305S -4, 450S -.6, 620S .4, 820G 0",
    y1: "200S 3.6, 235L 3.6, 375S -1, 500S 0, 625L 0, 690O 1.9, 880G 0",
    y2: "200S 3, 275L 3, 440S -1, 540S 0, 625L 0, 695O 2, 890G 0",
    y3: "210S 2.4, 320L 2.4, 495O -4.2, 575L -4, 790S .5, 950G 0", x3: "270L 0, 380S 2, 575L 2.2, 790S 0",
    nga: "320L 0, 405S 7, 530S -7, 790S 2, 950G 0",
    lan: "250L 0, 370S -1.2, 600L -1.2, 800S 0", nay: "345L 0, 485O 3.15, 520L 3.15, 640F 0", xoay: "200S 8, 270L 8, 500O -26, 545L -26, 660S 7, 860G 0",
  }), { tron: true }),
  ve: goc.ve,
};
