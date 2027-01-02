import { dap, VE } from "../ky/circle-check-plus-2.mjs";
export default {
  y: "Nhảy lên đập tay: cả vòng lẫn dấu cộng cùng thụp xuống rồi bật khỏi mặt đất, gặp nhau trên không vỗ cái bốp, bị dội văng ra hai phía, rơi xuống lún một nhịp rồi dịch về đứng cạnh nhau",
  spec: dap(1000, {
    tich: "9S -9, 12L -9, 22S 16, 23L 16, 35S -9, 46S 3, 57S 0",
    cong: { ty: "11L 0, 22O -10.2, 23L -10.2, 34F 0", tx: "22L 0, 34S 1.8, 39L 1.8, 54S 0", sy: "9S .8, 11L .8, 16O 1.08, 22S 1, 33L 1, 37O .84, 45S 1.04, 54S 1" },
    vy: "8S .5, 11L .5, 22O -5.4, 23L -5.4, 34F .4, 38O .8, 49S 0", vx: "22L 0, 35S -1.3, 39L -1.3, 55S 0",
    doc: "8S -.05, 11L -.05, 17O .03, 24L 0, 34L 0, 38O -.06, 47S .015, 56S 0", ngang: "8S .03, 11L .03, 17O 0, 34L 0, 38O .03, 47S 0",
  }),
  ve: VE,
};
