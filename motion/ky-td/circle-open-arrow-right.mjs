import goc, { H } from "../ky/circle-open-arrow-right.mjs";
import { vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên là chốt cửa: kéo lùi hẳn ra ngoài, đóng sầm vào ổ xô cả vòng trượt sang phải, vòng khoá vặn ngược hai nấc tách, tách, khựng lại, rồi vặn trả về một mạch và hất chốt bật ra",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "190S -5, 225L -5, 330F 3.25, 420O 2.4, 710L 2.4, 840G -1.1, 885L -1.1, 985G 0", duoi: "190S -3.8, 225L -3.8, 330F 3.8, 390O 4.5, 735L 4.5, 850G -2, 890L -2, 990G 0",
    g1: "120S 18, 340L 18, 410S 10, 640L 10, 735S 18, 800L 18, 890G 0", g2: "160S 32, 340L 32, 410S 15, 640L 15, 735S 32, 800L 32, 940G 24.44", ranh: "225L 0, 330F 3.4, 858L 3.4, 888G 0",
    di: "190S -.9, 225L -.9, 325F -.6, 400O 4.3, 560G 2, 625L 2, 800S -1.3, 970G 0", xoay: "345L 0, 425S -50, 493L -50, 570S -100, 638L -100, 770S 0",
    cup: "225L 0, 320F 9, 710L 9, 850G -5, 980G 0",
  }), { tron: true }),
  ve: goc.ve,
};
