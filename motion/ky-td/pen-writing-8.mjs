import { spec } from "./_td.mjs";
import goc, { coQua } from "../ky/pen-writing-8.mjs";
const DUR = 1040;
export default {
  y: "Bút nhấc cao rồi chọc xuống dòng dưới, cọ qua cọ lại mỗi lúc một rộng như tô đậm, ngòi quét như con lắc ra quá cả mép giấy, mực loang dần ra hai phía, xong bút hất lên không rồi đáp về chỗ, dòng mực co lại vừa khít",
  spec: spec(DUR, coQua(DUR, {
    co: [180, 640], den: [640, 800],
    x: "80S .8, 180F 1.8, 275S -3.4, 385S 7, 505S -5.8, 640S 12.4, 725O 12, 880G -.5, 990G 0", y: "80S -2, 180F 3.9, 640L 3.9, 735O -1.6, 890G .3, 990G 0", r: "80S 10, 180S 0, 275S 20, 385S -16, 505S 29, 640S -40, 730O -48, 880G 5, 990G 0",
  }), { tron: true }),
  ve: goc.ve,
};
