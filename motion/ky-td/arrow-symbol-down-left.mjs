import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-down-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1250;
export default {
  y: "Mũi tên giương rộng cánh, đập một nhịp sâu nhấc bổng mình lên khỏi khung, xoè cánh lượn một vòng cung dài chúi xuống rồi là là ra góc dưới trái, ngóc mũi giương cánh hãm như chim sắp đậu, gió nâng bồng lên rồi đáp về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      duoi: "200S 1.2, 366.667O -1.6, 516.667S .4, 733.333S 1.8, 950S -.8, 1100S 0", x: "200S -1, 366.667O 3.6, 500S 2.4, 733.333S -4.6, 866.667S -4, 1066.667S .2, 1200S 0", y: "200S 1.6, 366.667O -5, 500S -2.4, 683.333S 3.5, 733.333L 3.4, 833.333S 2, 966.667S -1.8, 1116.667S .5, 1200S 0", nghieng: "200S 4, 350S 6, 516.667S -13, 733.333S 12, 866.667S 13, 1066.667S -3, 1200S 0", cup: "200S -22, 333.333S 22, 383.333L 20, 516.667S -18, 716.667L -14, 833.333S -24, 933.333S 12, 1066.667S -6, 1200S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
