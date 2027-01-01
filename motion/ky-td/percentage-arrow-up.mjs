import { spec } from "./_td.mjs";
import goc, { phanTram } from "../ky/percentage-arrow-up.mjs";
const DUR = 1050;
export default {
  y: "Mũi tên nhún lùn rồi phóng vọt qua khỏi khung, kéo cả dấu phần trăm bay theo như đuôi diều: chấm trên theo sát, vạch dựng dốc lên, chấm dưới đuổi sau cùng; hết đà thì từ dưới lên trên lần lượt rơi về, mỗi mảnh nhún một cái, mũi tên đáp cuối",
  spec: spec(DUR, phanTram(DUR, {
    ten: { mui: "150S -3, 183.33L -3, 300O 5.3, 500L 5.3, 733.33F -1, 883.33G .3, 983.33G 0", duoi: "150S -.9, 183.33L -.9, 300O 5.2, 500L 5.2, 733.33F -.5, 883.33G .2, 983.33G 0", cup: "150S -8, 183.33L -8, 283.33O 9, 433.33G 0" },
    c1: { tx: "150S .8, 200L .8, 350O .3, 516.67L .3, 683.33S 0", ty: "150S 1, 200L 1, 350O -5.2, 466.67L -5.2, 666.67F .9, 800G -.5, 916.67G 0" },
    vach: { r: "150S 5, 216.67L 5, 383.33O -23, 450L -23, 633.33F 5, 766.67G -3, 900G 0", ty: "150S .6, 216.67L .6, 383.33O -3.6, 450L -3.6, 633.33F .9, 766.67G -.3, 900G 0" },
    c2: { tx: "250L 0, 416.67O -.2, 450L -.2, 600S 0", ty: "150S .4, 250L .4, 416.67O -4.2, 450L -4.2, 600F 1.2, 733.33G -.5, 850G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
