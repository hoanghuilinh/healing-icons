import { spec } from "./_td.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import { haiKhuc } from "../ky/refresh-3.mjs";
import goc, { HINH } from "../ky/refresh-anticlockwise.mjs";
const DUR = 1200;
export default {
  y: "Nắp lọ bật tung: bóp chặt gồng hai lần chỉ nhúc nhích, lần ba nắp phựt khỏi miệng lọ, vừa xoay vù ngược kim đồng hồ vừa bay lên ngửa dẹt ra như cái đĩa, rồi rơi úp phịch xuống, nẩy một cái và nằm yên",
  spec: spec(DUR, haiKhuc(DUR, HINH, {
    root: {
      o: "12 12", ty: "366.667L 0, 400S .6, 566.667O -6.6, 633.333L -6.6, 816.667F .5, 900O -1.5, 983.333F 0", sy: "366.667L 1, 400L .95, 550S .64, 650L .64, 816.667F 1, 841.667O .93, 916.667S 1",
      sx: "808.333L 1, 841.667O 1.05, 933.333S 1",
    },
    vong: {
      r: quay(DUR, [[0, 83.333, 0, -9, 40, 40], [133.333, 200, -9, 2, 33, 33], [200, 283.333, 2, -13, 40, 40], [283.333, 316.667, -13, -10, 16, 16], [316.667, 350, -10, -14, 16, 16], [350, 383.333, -14, -11, 16, 16], [400, 816.667, -11, -368, 50, 66], [833.333, 983.333, -368, -360, 66, 66]]),
      s: "83.333S .87, 133.333L .87, 200S .95, 283.333S .81, 400L .81, 500O 1.04, 750L 1.04, 900S 1",
    },
    rut: "400L 0, 483.333S 12, 666.667L 12, 816.667S 0", lac: "83.333S 16, 133.333L 16, 200S 0, 283.333S 22, 400L 22, 500S -8, 750L -8, 883.333S 5, 1000S 0",
  }), { tron: true }),
  ve: goc.ve,
};
