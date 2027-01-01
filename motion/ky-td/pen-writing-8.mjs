import { spec } from "./_td.mjs";
import goc, { coQua } from "../ky/pen-writing-8.mjs";
const DUR = 1080;
export default {
  y: "Bút nhấc cao rồi chọc xuống dòng dưới, mực cũ dồn hết về ngòi, ngòi cọ ba lượt mỗi lượt một dài ra quá cả mép giấy, mực loang thành dòng dài, rồi bút nhảy sang gõ một chấm lên dòng ngắn làm nó nhún xuống, xong lùi về chỗ",
  spec: spec(DUR, coQua(DUR, {
    co: [165, 600], den: [600, 740],
    x: "75S .8, 165F -1.2, 310S 6.6, 455S -4.6, 600S 11.6, 790S -3.6, 850L -3.6, 1010G 0", y: "75S -2, 165F 3.9, 600L 3.9, 690O -2.2, 740S -3.2, 795F -1.6, 825O -.35, 900O -2.9, 1020G 0", r: "75S 10, 165S 8, 310S -17, 455S 14, 600S -38, 790S 6, 850L 6, 1010G 0",
    neDen: 690, lun: "795L 0, 825O 1.25, 905S -.35, 1000G 0",
  }), { tron: true }),
  ve: goc.ve,
};
