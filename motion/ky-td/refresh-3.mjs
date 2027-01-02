import { spec } from "./_td.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import { haiKhuc } from "../ky/refresh-3.mjs";
import goc, { HINH } from "../ky/refresh-3.mjs";
const DUR = 1200;
export default {
  y: "Máy giặt lệch tải: lồng lắc qua lắc lại, rồi vắt quay vù ngược kim đồng hồ làm cả máy nhảy chồm chồm, chồm sang trái đáp bẹp xuống, chồm vọt sang phải, chồm về giữa rồi hãm lại đứng yên",
  spec: spec(DUR, haiKhuc(DUR, HINH, {
    root: {
      o: "12 22.6667", tx: "133.333S 1, 300S -1, 400S 0, 550S -3.3, 583.333L -3.3, 733.333S 3.3, 766.667L 3.3, 900S 0",
      ty: "400L 0, 475O -2, 550F 0, 583.333L 0, 658.333O -2.6, 733.333F 0, 766.667L 0, 833.333O -1.5, 900F 0",
      sy: "350L 1, 400S .92, 475O 1.03, 541.667L 1, 566.667O .88, 658.333O 1.04, 725L 1, 750O .87, 833.333O 1.02, 891.667L 1, 925O .94, 1066.667S 1",
      sx: "350L 1, 400S 1.05, 475O .98, 541.667L 1, 566.667O 1.08, 658.333O .97, 725L 1, 750O 1.08, 833.333O .99, 891.667L 1, 925O 1.04, 1066.667S 1",
    },
    vong: { r: quay(DUR, [[0, 133.333, 0, 40, 66, 50], [133.333, 300, 40, -42, 60, 60], [300, 400, -42, -8, 50, 33], [400, 850, -8, -369, 66, 60], [866.667, 1033.333, -369, -360, 66, 66]]), s: "133.333S .95, 900L .95, 1083.333S 1" },
    rut: "400L 0, 516.667S 12, 733.333L 12, 850S 0", canh: "400L 0, 500S .15, 766.667L .15, 1000S 0", lac: "400L 0, 516.667S -18, 750L -18, 883.333S 8, 1033.333S 0",
  }), { tron: true }),
  ve: goc.ve,
};
