import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-down-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên leo ngược lên đỉnh dốc ngoài khung, lao tuột xuống quá góc dưới trái rồi phanh cháy đường, cả thân chổng đuôi dựng đứng quanh mũi, đuôi cong vút, rồi đổ ập xuống nhún một cái và lùi về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "180S -6, 205L -6, 400F 5, 620L 5, 860S 0", duoi: "180S -4.4, 210L -4.4, 400F 4, 480O 7.6, 620S 5.6, 860S 0",
      nghieng: "180S 5, 205L 5, 390S 0, 500S -24, 545L -24, 670F 6, 790S -2, 910S 0", uon: "180S 16, 220L 16, 380S 5, 505S -31, 545L -31, 680S 20, 800S -7, 920S 0", cup: "400L 0, 450O -7, 560L -7, 740S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
