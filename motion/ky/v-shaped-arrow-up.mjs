import { L, NUA } from "./v-shaped-arrow-down.mjs";
import { gapTay } from "./v-shaped-arrow-left.mjs";
// ===== Móc áo: chỗ gập là móc treo, hai nhánh là hai vai đu quanh nó =====
export const H = { d: [12, 8.3333], h: 270, L, m: NUA, n: 3 };
export default {
  y: "Chiếc móc áo bị nhấc khỏi sào: trĩu xuống một chút, rồi đỉnh móc bị giật phắt lên cao, hai vai rủ nhọn xuống theo đà, cả móc đu lệch một bên, đu trả bên kia, rồi hạ xuống treo lại ngay ngắn",
  ...gapTay(900, H, {
    ty: "155S 1.5, 190L 1.5, 320S -4.8, 375O -5.6, 500L -5.6, 740S .35, 860G 0", r: "180L 0, 365S -12.5, 535S 11, 700S -3.5, 840S 0",
  }, {
    m: "155S 6, 190L 6, 315S -17, 440S 2, 560S 0, 700S 0, 770S 3, 870S 0", c: "150S 3, 190L 3, 290S -13, 420S 6, 540S 0",
  }),
};
