import goc, { C } from "../ky/clock-rotate-clockwise-2.mjs";
import { dongHo, muot } from "../ky/clock-rotate-clockwise.mjs";
import { quay, deu } from "../ky/circle-dashed-clock.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên vòng là núm lên dây cót: vặn ngược ba nấc mỗi lúc một nặng, cả đồng hồ bị tay vặn ghì nhích sang trái xuống dưới, rồi nhả ra, vòng bung trả làm đồng hồ nhảy tưng sang phải, kim phút quay vù trọn một vòng giữa không trung, đồng hồ rơi về chỗ vừa lúc kim dừng ở 12 giờ",
  spec: spec(DUR, dongHo(DUR, C, {
    a: {
      quay: quay([[0, 0], [95, -48, muot], [115, -50, muot], [195, -94, muot], [212, -96, muot], [292, -138, muot], [312, -140, muot], [520, 24, (u) => deu(u, 0.3)], [740, -6, muot], [900, 0, muot], [DUR, 0, muot]]),
      duoi: "95S 8, 115L 8, 195S 14, 212L 14, 292S 19, 312L 19, 470O -6, 750G 0", cup: "90S 6, 660L 6, 860G 0", gai: "90S .14, 660L .14, 860G 0",
    },
    phut: quay([[0, 0], [95, -8, muot], [115, -9, muot], [195, -18, muot], [212, -19, muot], [292, -28, muot], [306, -28, muot], [690, 370, (u) => deu(u, 0.14)], [850, 360, muot], [DUR, 360, muot]]),
    gio: "95S -5, 115L -5, 195S -10, 212L -10, 292S -16, 430L -16, 520O 20, 700S -5, 880G 0",
    nphut: "90S .2, 660L .2, 860G 0", ngio: "90S .35, 660L .35, 860G 0",
    x: "95S -.5, 115L -.5, 195S -1, 212L -1, 292S -1.6, 312L -1.6, 490O 2.2, 520L 2.2, 720S 0", y: "95S .3, 115L .3, 195S .7, 212L .7, 292S 1.2, 312L 1.2, 490O -2.9, 520L -2.9, 690F .5, 760O 1.1, 900S 0",
  }), { tron: true }),
  ve: goc.ve,
};
