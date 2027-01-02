import { spec } from "./_td.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import { doc2, veXeVong, xeVong } from "../ky/refresh-3-anticlockwise-slash.mjs";
import { HINH, TO, YEN } from "../ky/refresh-3-clockwise-slash.mjs";
const DUR = 1150, Q = quay(DUR, [[0, 133.333, 0, -18, 66, 66], [150, 266.667, -18, 5, 50, 50], [533.333, 683.333, 5, -18, 50, 50], [700, 900, -18, 0, 83, 83]]);
// Vòng xâu trên cần như hạt trên que: trượt dọc theo vạch, khe hai bên vạch không đổi.
const TRUOT = doc2("266.667L 0, 433.333S 1.4, 516.667L 1.4, 650S -2.8, 683.333L -2.8, 850F .6, 983.333S 0");
export default {
  y: "Cần bẩy cắm đất: vòng quay xuôi kim đồng hồ ì cả người đè cần đổ sang phải và tuột xuống gốc cần, cần gồng lại rồi bật phắt lên hất vòng trượt vọt ra đầu cần, vòng tuột trở về giữa, cần đung đưa rồi đứng yên",
  spec: spec(DUR, xeVong(DUR, HINH, {
    root: { o: "2.6667 21.3333", r: "133.333S -3, 183.333L -3, 433.333S 18, 466.667S 15.5, 500S 18, 533.333S 17, 650S -15, 833.333S 4, 1000S 0" },
    vong: { s: "133.333S .9, 883.333L .9, 1050S 1" }, quay: Q, u: TRUOT, l: TRUOT,
  }), { tron: true }),
  ve: veXeVong(DUR, HINH, Q, { yen: YEN, to: TO }),
};
