import { spec } from "./_td.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import goc, { chayVong } from "../ky/redo-3.mjs";
const DUR = 1200;
export default {
  y: "Bánh xe lên dốc: vòng lăn sang phải leo được nửa vòng thì hụt hơi, cánh rũ xuống, lăn tuột ngược về bên trái, lún xuống dậm đà, rồi nhảy vọt qua vừa bay vừa quay trọn vòng, đáp xuống nẩy nhẹ rồi yên",
  spec: spec(DUR, chayVong(DUR, {
    root: { o: "12 21", tx: "233.333S 3.3, 250L 3.3, 416.667S -3.2, 483.333L -3.2, 816.667G .5, 983.333S 0", ty: "233.333S -1.6, 250L -1.6, 416.667S 0, 483.333L 0, 650O -4.4, 816.667F 0, 900O -.7, 1000F 0", sy: "416.667L 1, 466.667S .86, 500L .88, 600O 1.06, 800L 1, 850O .92, 966.667S 1", sx: "416.667L 1, 466.667S 1.08, 500L 1.07, 600O .96, 800L 1, 850O 1.05, 966.667S 1" },
    vong: { r: quay(DUR, [[0, 233.333, 0, 125, 83, 133], [233.333, 416.667, 125, -26, 60, 60], [416.667, 483.333, -26, -36, 30, 30], [483.333, 850, -36, 364, 40, 33], [866.667, 1000, 364, 360, 60, 60]]), s: "83.333S .93, 850L .93, 1016.667S 1" },
    rut: "416.667L 0, 466.667S .2, 633.333L .2, 850S 0", lac: "133.333L 0, 250S 34, 383.333S -20, 483.333S 0", canh: "66.667S .25, 850L .25, 1016.667S 0",
  }), { tron: true }),
  ve: goc.ve,
};
