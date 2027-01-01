import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-down-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên giương rộng cánh, đập một nhịp sâu nhấc bổng mình lên khỏi khung, xoè cánh lượn một vòng cung dài chúi xuống rồi là là ra góc dưới trái, ngóc mũi giương cánh hãm như chim sắp đậu, gió nâng bồng lên rồi đáp về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      duoi: "200S 1.2, 350O -1.6, 500S .4, 700S 1.8, 916.667S -.8, 1050S 0", x: "200S -1, 350O 3.6, 483.333S 2.4, 700S -4.6, 833.333S -4, 1016.667S .2, 1150S 0", y: "200S 1.6, 350O -5, 483.333S -2.4, 650S 3.5, 700L 3.4, 800S 2, 933.333S -1.8, 1066.667S .5, 1150S 0", nghieng: "200S 4, 333.333S 6, 500S -13, 700S 12, 833.333S 13, 1016.667S -3, 1150S 0", cup: "200S -22, 316.667S 22, 366.667L 20, 500S -18, 683.333L -14, 800S -24, 900S 12, 1016.667S -6, 1150S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
