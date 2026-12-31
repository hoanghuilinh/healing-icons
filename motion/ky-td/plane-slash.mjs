import { spec } from "./_td.mjs";
import goc, { chemBay } from "../ky/plane-slash.mjs";
const DUR = 1040, LEN = "110L 0, 210O .8, 330S .8, 465O -3, 575L -3, 760G .2, 880G 0";
const { hat, vach, ...con } = chemBay(DUR, { a: 455, b: 560, khoa: [110, 330], co: 0.96, ra: 2.1, xoay: 19, giat: 0.9 }, { r2: "105L 0, 215O -12, 345S 17, 465S 0", tx2: "105L 0, 215O -1.6, 345S 1.6, 465S 0", ty2: LEN });
export default {
  y: "Vạch bay ra khỏi góc cho máy bay liền lại, máy bay chao cánh lượn sang trái rồi sang phải, thẳng mũi vọt hẳn lên thì vạch lao xuống chém phập, nửa sau rơi xoay ra xa, tất cả hạ về rồi khớp lại",
  // Vạch chém đúng chỗ máy bay đang ở trên cao nên cũng dời theo độ cao ấy, rồi hạ về cùng nửa trên.
  spec: spec(DUR, { ...con, hat: { ...hat, ty2: LEN }, vach: { ...vach, tx2: "95L 0, 230G 1.2, 455L 1.2, 545F 0", ty2: "95L 0, 230G -1.2, 455L -1.2, 545F 0" } }, { tron: true }),
  ve: goc.ve,
};
