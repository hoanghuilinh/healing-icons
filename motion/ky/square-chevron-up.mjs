import { roi } from "./square-caret-down.mjs";
import { hopChevron } from "./square-chevron-down.mjs";
import { gocTron } from "./circle-chevron-down.mjs";
// Mái nhà: cánh a là mái hiên trái, cánh b là mái hiên phải.
export const H = gocTron(270, { n: 3 });
export default {
  y: "Mái nhà gặp gió: mái hiên trái bị gió luồn hất lên trước, mái phải lên theo, cả mái bẹt ra, rồi bị bốc dựng nhọn vọt lên đội trần, trần vồng lên, nhà bật gốc nghiêng một bên, rồi sập chân xuống và mái đậu về chỗ",
  ...hopChevron(940, H, {
    h: { o: "17.6667 21.3333", r: "352L 0, 462S 4.6, 488L 4.6, 612F 0, 668O .9, 760S 0" }, tren: "352L 0, 412O .75, 480L .75, 610S -.25, 720S 0",
  }, {
    c: { ty: `195S 1.1, 244L 1.1, ${roi(244, 1.1, 354, -3)}, 412O -3.7, 485L -3.7, 735S .4, 880G 0`, tx: "244L 0, 354S -1, 485L -1, 735G 0", r: "95S 5, 190S 0, 244L 0, 354S 4, 485L 4, 700S 0" },
    ma: "105S 21, 244L 22, 345S -14, 420S -4, 490L -6, 640S 10, 800S -2, 900S 0", mb: "60L 0, 185S 21, 244L 22, 345S -14, 420S -4, 490L -6, 660S 10, 815S -2, 905S 0",
    ca: "70S 12, 150S 0, 244L 0, 300S -10, 400S 3, 500S 0", cb: "70L 0, 130S 12, 215S 0, 244L 0, 300S -10, 400S 3, 500S 0",
  }, 0.24),
};
