import { spec } from "./_td.mjs";
import goc, { cung } from "../ky/messages.mjs";
const DUR = 960;
export default {
  y: "Hai bong bóng lùi hẳn ra hai góc lấy đà, lao vào nhau cụng đầu đánh cốp, rồi cùng bật văng thật xa, ngả ngửa về hai phía và lảo đảo về chỗ",
  spec: spec(DUR, cung(DUR,
    { tx: "185S -1.8, 215L -1.8, 370F .9, 400L .9, 570O -4.1, 610L -4.1, 790G .5, 930G 0", ty: "185S -1.5, 215L -1.5, 370F .4, 400L .4, 570O -3.6, 610L -3.6, 790G .2, 930G 0", r: "185S -7, 215L -7, 370F 9, 400L 9, 585O -18, 620L -18, 800G 4, 940G 0" },
    { tx: "185S 1.8, 215L 1.8, 370F -1.9, 400L -1.9, 570O 4, 610L 4, 790G -.5, 930G 0", ty: "185S 1.4, 215L 1.4, 370F -1, 400L -1, 570O 3.3, 610L 3.3, 790G -.2, 930G 0", r: "185S 7, 215L 7, 370F -11, 400L -11, 585O 18, 620L 18, 800G -4, 940G 0" },
  1.35, 3.4), { tron: true }),
  ve: goc.ve,
};
