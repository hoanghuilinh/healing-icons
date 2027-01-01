import { spec } from "./_td.mjs";
import goc, { bangGhi } from "../ky/pen-nib-3.mjs";
const DUR = 1040;
export default {
  y: "Ngòi nhấc cao rồi sà xuống chụp cuối nét cong, kéo nét dài xuống và lượn trái phải thật rộng như kim máy ghi, mực chạy ngược lên thành sóng, rồi ngòi hất lên không và đáp về chỗ",
  spec: spec(DUR, bangGhi(DUR, {
    chay: "175L 0, 600S 1", bam: "50L 0, 175S 1, 615L 1, 820G -.1, 970G 0", keo: "175L 0, 380S 3, 610S 0", nhac: ["110S 1.4, 175S 0, 615L 0, 720O 2.2, 890G 0", "100S -3.2, 175F 0, 612L 0, 720O -3.4, 870F .35, 970O 0"], r: "90S -5, 185S 24, 605L 24, 760G -8, 960G 0", lac: 9,
  }), { tron: true }),
  ve: goc.ve,
};
