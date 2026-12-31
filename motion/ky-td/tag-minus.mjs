import { spec } from "./_td.mjs";
import goc, { goKeng } from "../ky/tag-minus.mjs";
const DUR = 960, G = 280, { bp } = goKeng(DUR,
  { r: `${G}L 0, ${G + 145}O 31, ${G + 175}L 31, ${G + 350}G -13, ${G + 500}G 5, ${G + 610}G 0` },
  { r: `170S 40, 200L 40, ${G + 55}S -16, ${G + 145}L -16, ${G + 345}G 15, ${G + 480}G -3, ${G + 600}G 0`, tx: `170S 2, 200L 2, ${G + 40}S -.8, ${G + 145}L -.8, ${G + 345}G .5, ${G + 480}G 0`, ty: `170S -1.4, 200L -1.4, ${G + 40}S .3, ${G + 145}L .3, ${G + 345}G -.3, ${G + 480}G 0` },
  [[0, "L", 15.6667, 22.3333], [170, "S", 16.2, 22.3333], [200, "L", 16.2, 22.3333], [G + 20, "F", 14.6, 22.3333], [G + 145, "L", 14.6, 22.3333], [G + 350, "G", 15.6667, 22.3333]]);
export default {
  y: "Dấu trừ là cái dùi, vung hẳn lên cao rồi quật mạnh xuống vai tấm nhãn như gõ kẻng, nhãn văng bổng quanh lỗ xỏ dây, đu ngược về hất dùi bật lên, ngân thêm một nhịp rồi treo yên",
  spec: spec(DUR, bp, { tron: true }),
  ve: goc.ve,
};
