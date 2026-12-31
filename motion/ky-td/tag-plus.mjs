import { spec } from "./_td.mjs";
import goc, { bungDay } from "../ky/tag-plus.mjs";
const DUR = 940, T = 235;
export default {
  y: "Dấu cộng nhấc lên vặn ngược thu nhỏ hút tấm nhãn nhích lại gần, rồi bung to xoay một phần tư vòng đẩy cả tấm nhãn văng chéo ra xa cho tới khi sợi dây căng, dây giật nhãn trượt về quá chỗ, nhún lại một nhịp rồi yên",
  spec: spec(DUR, bungDay(DUR,
    { tx: `165S .9, 195L .9, ${T + 140}O -3.8, ${T + 180}L -3.8, ${T + 370}G .9, ${T + 520}G -.25, ${T + 630}G 0`, ty: `165S -.9, 195L -.9, ${T + 140}O 2.4, ${T + 180}L 2.4, ${T + 370}G -.9, ${T + 520}G .25, ${T + 630}G 0`, r: `165S -4, 195L -4, ${T + 140}O 13, ${T + 180}L 13, ${T + 375}G -4, ${T + 525}G 1, ${T + 630}G 0` },
    { r: `165S -20, 195L -20, ${T + 180}S 96, ${T + 370}G 88, ${T + 500}G 90`, s: `165S .8, 195L .8, ${T + 125}O 1.2, ${T + 180}L 1.2, ${T + 370}G .95, ${T + 500}G 1`, tx: `165S .9, 195L .9, ${T + 125}O 1, ${T + 180}L 1, ${T + 370}G 0`, ty: `165S -.9, 195L -.9, ${T + 125}O -1, ${T + 180}L -1, ${T + 370}G 0` },
  ), { tron: true }),
  ve: goc.ve,
};
