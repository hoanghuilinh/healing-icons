import { matVot } from "../ky/grid-3x3.mjs";
// Bản này cả bốn dây võng cùng một phía (ngược chiều vung) chứ không toả khỏi tâm.
export default {
  y: "Vung vợt: cả mặt vợt ngả lui lấy đà về góc dưới trái, quật chéo lên góc trên phải, giữa đường trúng bóng nên bốn dây cùng võng lại phía sau, rồi dây bật tới trước, vợt theo đà vượt ra ngoài và về thế",
  ...matVot(1000, {
    toe: "15L 0, 18O .7, 22L .7, 26S -.5, 33S 0", u: "6S .6, 12L .6, 18O -2.1, 22L -2.1, 27S 1.9, 32S -1.3, 37S .8, 43S -.4, 50S 0", w: "6S -.6, 12L -.6, 18O 2.1, 22L 2.1, 27S -1.9, 32S 1.3, 37S -.8, 43S .4, 50S 0",
    root: { o: "12 12", r: "11S -22, 13L -22, 23S 20, 27L 20, 42S -4, 53S 0", tx: "11S -3.6, 13L -3.6, 23S 4.5, 27L 4.5, 42S -.5, 53S 0", ty: "11S 2.6, 13L 2.6, 23S -4, 27L -4, 42S .5, 53S 0" },
  }),
};
