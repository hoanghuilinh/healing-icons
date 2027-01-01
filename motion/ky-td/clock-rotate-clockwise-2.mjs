import goc, { C } from "../ky/clock-rotate-clockwise-2.mjs";
import { dongHo, muot, em } from "../ky/clock-rotate-clockwise.mjs";
import { quay, deu } from "../ky/circle-dashed-clock.mjs";
import { spec } from "./_td.mjs";
const DUR = 1020;
export default {
  y: "Mũi tên vòng là núm lên dây cót: vặn ngược hai nấc nặng tay, nấc nào cũng khựng lại, cả đồng hồ bị tay vặn ghì nhích sang trái xuống dưới, rồi nhả ra, vòng bung trả làm đồng hồ nhảy tưng sang phải, kim phút quay vù trọn một vòng giữa không trung, đồng hồ rơi về chỗ vừa lúc kim dừng ở 12 giờ",
  spec: spec(DUR, dongHo(DUR, C, {
    a: {
      quay: quay([[0, 0], [90, -62, muot], [145, -62, muot], [228, -124, em], [284, -124, muot], [500, 24, (u) => deu(u, 0.3)], [710, -6, muot], [870, 0, muot], [DUR, 0, muot]]),
      duoi: "90S 10, 145L 10, 228O 19, 284L 19, 440O -6, 720G 0", cup: "90S 6, 640L 6, 830G 0", gai: "90S .14, 640L .14, 830G 0",
    },
    phut: quay([[0, 0], [90, -14, muot], [145, -14, muot], [228, -28, em], [280, -28, muot], [660, 370, (u) => deu(u, 0.14)], [820, 360, muot], [DUR, 360, muot]]),
    gio: "90S -7, 145L -7, 228O -16, 400L -16, 490O 20, 670S -5, 850G 0",
    nphut: "90S .2, 640L .2, 830G 0", ngio: "90S .35, 640L .35, 830G 0",
    x: "90S -.8, 145L -.8, 228O -1.6, 284L -1.6, 465O 2.2, 495L 2.2, 695S 0", y: "90S .6, 145L .6, 228O 1.2, 284L 1.2, 465O -2.9, 495L -2.9, 660F .5, 730O 1.1, 870S 0",
  }), { tron: true }),
  ve: goc.ve,
};
