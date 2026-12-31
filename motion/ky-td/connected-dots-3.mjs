import { spec } from "./_td.mjs";
import goc, { thuc } from "../ky/connected-dots-3.mjs";
const DUR = 1000;
export default {
  y: "Chấm nguồn lùi hẳn ra sau kéo căng dây, thúc chéo lên làm chấm trên văng xa tới khi dây căng hết cỡ, xoay mình thúc chéo xuống cho chấm dưới văng theo, dây kéo từng chấm bật về chỗ",
  spec: spec(DUR, thuc(DUR, {
    nguon: [[145, "S", -3.1, 0], [165, "L", -3.1, 0], [275, "F", 3.4, 0], [305, "L", 3.4, 0], [425, "S", 0, -2.3], [525, "F", 0, 3.4], [560, "L", 0, 3.4], [770, "G", -0.4, -0.4], [900, "G", 0, 0]],
    tren: "145S -.9, 165L -.9, 235L -.9, 385O 6.6, 430L 6.6, 660G -.7, 810G 0", keoD: "165L 0, 290S -1, 425S 0",
    duoi: "165L 0, 275S -.6, 485L -.6, 630O 6.6, 675L 6.6, 860G -.5, 970G 0", keoT: "430L 0, 560S 1, 700S 0",
  }).bp, { tron: true }),
  ve: goc.ve,
};
