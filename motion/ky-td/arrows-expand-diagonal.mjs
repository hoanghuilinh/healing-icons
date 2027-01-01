import { spec } from "./_td.mjs";
import goc, { keoGoc } from "../ky/arrows-expand-diagonal.mjs";
const DUR = 1200;
export default {
  y: "Mũi trên phóng vọt ra ngoài khung rồi đứng chờ, mũi dưới ở lại một mình, đuôi ghì tại chỗ mà đầu nén lún xuống, run bần bật vì nén quá sức, rồi nổ tung ra xa hơn cả mũi trên, ngả quá đà, lắc lại cho thẳng, rồi lần lượt lùi về chỗ",
  spec: spec(DUR, keoGoc(DUR, {
    mui: "133.33S -3, 150L -3, 233.33F 4.4, 283.33O 6, 450S 5.4, 600L 5.4, 800S -.6, 966.67S 0", duoi: "133.33S -1.3, 166.67L -1.3, 266.67F 2.4, 333.33O 4, 600L 4, 816.67S -.6, 983.33S 0", cup: "150L 0, 233.33F 10, 316.67O -6, 466.67S 0",
  }, {
    mui: "133.33S -2, 166.67L -2, 316.67S -4.2, 466.67L -4.7, 550F 5.2, 600O 6.7, 716.67L 6.7, 933.33S -.7, 1100S 0", duoi: "133.33S -.6, 166.67L -.6, 316.67S -1, 483.33L -1, 583.33F 2.8, 666.67O 4.6, 716.67L 4.6, 950S -.7, 1116.67S 0", cup: "166.67L 0, 316.67S -4, 466.67L -5, 533.33F 10, 616.67O -8, 766.67S 0", nghieng: "250L 0, 283.33S 6, 333.33S -8, 383.33S 9, 433.33S -10, 483.33S 0, 516.67L 0, 633.33S -13, 766.67S 7, 883.33S -3, 983.33S 0",
  }), { tron: true }),
  ve: goc.ve,
};
