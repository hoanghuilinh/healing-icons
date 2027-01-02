import { may } from "./sliders-2.mjs";
// ===== sliders-3-vertical: búa thử sức ở hội chợ. Mỗi thanh là một cột, vạch ngang là con chạy bị nện cho vọt lên. =====
export const BUA = may([{ k: "t", q: 5.6667, a: 3, b: 21, c: 8.3333, khe: 4 }, { k: "g", q: 12, a: 3, b: 21, c: 15.6667, khe: 4, phu: true }, { k: "p", q: 18.3333, a: 3, b: 21, c: 8.3333, khe: 4 }], { dung: true, vach: true });
export default {
  y: "Búa thử sức ở hội chợ: con chạy cột trái bị nện lún xuống rồi vọt lên lưng chừng, tới cột giữa vọt cao hơn, cột phải bị nện sâu nhất thì phóng tới tận đỉnh, húc đội đầu cột trồi lên, rung lách cách rồi rơi về",
  spec: BUA.chay(1000, {
    t: { di: "4S 1.6, 5L 1.6, 11O -2.6, 12L -2.6, 19F .3, 23S 0", r: "4S -6, 11O 9, 18S -4, 23S 0", ray: { ty: "18L 0, 20O .6, 25S 0" } },
    g: { di: "8L 0, 12S .9, 13L .9, 20O -4.2, 21L -4.2, 28F .4, 33S 0", r: "8L 0, 12S 6, 20O -9, 27S 4, 32S 0", ray: { ty: "27L 0, 29O .8, 34S 0" } },
    p: { di: "23L 0, 28S 2.6, 29L 2.6, 37O -6.6, 41L -6.6, 50F .6, 57S 0", dau: "31.5L 0, 37O -1.25, 41L -1.25, 46S 0", r: "23L 0, 28S 7, 29L 7, 33S 0, 37S -9, 40S 7, 43S -4, 47S 0", ray: { ty: "49L 0, 51O .9, 57S 0" } },
  }),
  ve: BUA.ve,
};
