import { spec } from "./_td.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import { HINH, TO, YEN, doc2, veXeVong, xeVong } from "../ky/refresh-3-anticlockwise-slash.mjs";
const DUR = 1150, Q = quay(DUR, [[0, 100, 0, 10, 50, 50], [116.667, 450, 10, -183, 66, 50], [450, 566.667, -183, -180, 50, 50]]);
export default {
  y: "Xẻ gỗ: lưỡi cưa kéo hai nhát dài trong lúc vòng quay ngược kim đồng hồ, nhát cuối đứt lìa, hai nửa vòng tách ra rồi trượt lệch nhau dọc lưỡi cưa, nửa trên trôi lên phải, nửa dưới tuột xuống trái, rồi giật về khép đánh cạch",
  spec: spec(DUR, xeVong(DUR, HINH, {
    vong: { s: "100S .94, 866.667L .94, 1033.333S 1" }, quay: Q,
    vach: doc2("100S -3.5, 216.667S 3.5, 333.333S -3.5, 450S 3.5, 566.667S 0, 800L 0, 850O 1.2, 1000S 0"),
    u: { tx: "433.333L 0, 516.667O -2, 683.333O .2, 716.667L .2, 816.667F .1, 933.333S 0", ty: "433.333L 0, 516.667O -2, 683.333O -4.9, 716.667L -4.9, 816.667F .2, 933.333S 0" },
    l: { tx: "433.333L 0, 516.667O 1.2, 683.333O -1.4, 716.667L -1.4, 816.667F 0", ty: "433.333L 0, 516.667O 1.2, 683.333O 3.8, 716.667L 3.8, 816.667F -.2, 933.333S 0" },
  }), { tron: true }),
  ve: veXeVong(DUR, HINH, Q, { yen: YEN, to: TO }),
};
