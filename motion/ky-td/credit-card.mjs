import { spec } from "./_td.mjs";
import goc from "../ky/credit-card.mjs";
// Thẻ ngả cho cạnh dài trùng với đường quẹt (lệch ngang 34 độ) nên trượt dọc theo thân mình như qua khe máy.
export default {
  y: "Thẻ nhích lên góc trên phải, ngả chéo, quẹt một đường thẳng dài dọc theo thân ra hẳn ngoài góc dưới trái, dừng gấp, hai vạch số trượt trễ theo quán tính, rồi thẻ trượt về nằm ngang",
  spec: spec(880, {
    root: { o: "12 12", tx: "190S 1.1, 340F -3.3, 420O -3.5, 670S .25, 820S 0", ty: "190S -.75, 340F 2.5, 420O 2.7, 670S -.2, 820S 0", r: "150S -17, 265S -34, 420S -33, 670S 2.5, 820S 0" },
    so1: { o: "7.6667 15", tx: "200L 0, 335S 1.7, 440O -.3, 640S .2, 800S 0" },
    so2: { o: "17.6667 15", tx: "200L 0, 335S .3, 450O -1.8, 660S .15, 810S 0" },
  }),
  ve: goc.ve,
};
