import goc, { H } from "../ky/circle-open-arrow-right.mjs";
import { vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên là chốt cửa: kéo lùi hẳn ra ngoài, đóng sầm vào ổ xô cả vòng trượt sang phải, vòng khoá vặn ngược hai nấc tách, tách, khựng lại, rồi vặn trả về một mạch và hất chốt bật ra",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "190S -5, 225L -5, 330F 3.25, 420O 2.4, 725L 2.4, 850G -1.1, 980G 0", duoi: "190S -3.8, 225L -3.8, 330F 3.8, 390O 4.5, 745L 4.5, 860G -2, 980G 0",
    g1: "120S 18, 805L 18, 910G 0", g2: "160S 32, 805L 32, 960G 24.44", ranh: "225L 0, 330F 3.4, 710L 3.4, 765G 0",
    di: "190S -.9, 225L -.9, 325F -.6, 400O 4.3, 560G 2, 625L 2, 800S -1.3, 970G 0", xoay: "345L 0, 435S -62, 485L -62, 590S -128, 605L -128, 775S 0",
    cup: "225L 0, 320F 9, 710L 9, 850G -5, 980G 0",
  }), { tron: true }),
  ve: goc.ve,
};
