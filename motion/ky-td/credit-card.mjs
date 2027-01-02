import { spec } from "./_td.mjs";
import goc from "../ky/credit-card.mjs";
// Thẻ ngả cho cạnh dài trùng với đường quẹt (lệch ngang 34 độ) nên trượt dọc theo thân mình như qua khe máy.
export default {
  y: "Thẻ nhích lên góc trên phải, ngả chéo, quẹt một đường thẳng dài dọc theo thân ra hẳn ngoài góc dưới trái, dừng gấp, hai vạch số trượt trễ theo quán tính, rồi thẻ trượt về nằm ngang",
  spec: spec(940, {
    root: { o: "12 12", tx: "190S 1.1, 400F -3.3, 480O -3.5, 730S .25, 880S 0", ty: "190S -.75, 400F 2.5, 480O 2.7, 730S -.2, 880S 0", r: "190S -16, 330S -34, 480S -33, 730S 2.5, 880S 0" },
    so1: { o: "7.6667 15", tx: "210L 0, 395S 1.7, 500O -.3, 700S .2, 860S 0" },
    so2: { o: "17.6667 15", tx: "210L 0, 395S .3, 510O -1.8, 720S .15, 870S 0" },
  }),
  ve: goc.ve,
};
