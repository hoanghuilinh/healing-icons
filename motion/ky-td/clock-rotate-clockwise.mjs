import goc, { C, dongHo, sau, muot, em } from "../ky/clock-rotate-clockwise.mjs";
import { quay, deu } from "../ky/circle-dashed-clock.mjs";
import { spec } from "./_td.mjs";
const DUR = 1020;
export default {
  y: "Mũi tên vòng vặn lùi, cả đồng hồ thụp xuống lên dây cót, rồi bật nhảy lên vừa bay vừa quay trọn vòng, đuôi cung cuốn kim phút chạy theo, đồng hồ rơi phịch xuống đúng 12 giờ, kim giờ nẩy lên rồi yên",
  spec: spec(DUR, dongHo(DUR, C, {
    a: { ...sau([[0, 0], [160, -26, em], [185, -26, em], [650, 367, (u) => deu(u, 0.26)], [810, 360, muot], [DUR, 360, muot]], [[0, 0], [155, -20, em], [176, -20, em], [638, 368, (u) => deu(u, 0.25)], [790, 360, muot], [DUR, 360, muot]]),
      cup: "150S 6, 630L 6, 820G 0", gai: "150S .14, 630L .14, 820G 0" },
    phut: quay([[0, 0], [160, -20, em], [290, -20, em], [670, 368, (u) => deu(u, 0.14)], [820, 360, muot], [DUR, 360, muot]]),
    gio: "160S -14, 375L -14, 465O 16, 600S 12, 655L 12, 735O -14, 920G 0",
    nphut: "160S .2, 600L .2, 800G 0", ngio: "160S .35, 600L .35, 800G 0",
    y: "160S 1.6, 195L 1.6, 405O -3.1, 440L -3, 640F .7, 705O 2.3, 850S -.6, 975G 0",
  }), { tron: true }),
  ve: goc.ve,
};
