import { roi } from "../ky/square-caret-down.mjs";
import { hopChevron } from "../ky/square-chevron-down.mjs";
import { H } from "../ky/square-chevron-up.mjs";
export default {
  y: "Mái nhà gặp bão: mái hiên trái bị gió luồn hất lên trước, mái phải lên theo, cả mái bẹt ra, rồi bị bốc dựng nhọn vọt lên đội trần, kéo cả nhà bay khỏi khung nghiêng hẳn một bên, rồi nhà rơi xuống dậm chân và mái đậu về chỗ",
  ...hopChevron(1060, H, {
    h: { o: "17.6667 21.3333", ty: "366L 0, 492S -3.5, 522L -3.5, 668F 0, 720O .7, 830S 0", r: "366L 0, 492S 7.5, 522L 7.5, 668F 0, 740S -1, 850S 0" }, tren: "366L 0, 428O .95, 515L .95, 660S -.35, 780S 0",
  }, {
    c: { ty: `200S 1.15, 252L 1.15, ${roi(252, 1.15, 371, -3)}, 428O -3.9, 515L -3.9, 820S .6, 980G 0`, tx: "252L 0, 368S -1.2, 515L -1.2, 800G 0", r: "95S 6, 195S 0, 252L 0, 368S 5, 515L 5, 760S 0" },
    ma: "110S 22, 252L 23, 358S -16, 440S -4, 520L -6, 700S 13, 870S -3, 1000S 0", mb: "62L 0, 192S 22, 252L 23, 358S -16, 440S -4, 520L -6, 720S 13, 890S -3, 1010S 0",
    ca: "72S 16, 155S 0, 252L 0, 312S -12, 420S 5, 530S 0", cb: "72L 0, 135S 16, 222S 0, 252L 0, 312S -12, 420S 5, 530S 0",
  }, 0.35),
};
