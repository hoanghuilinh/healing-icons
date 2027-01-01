import goc, { giaGao } from "../ky/two-arrows-down.mjs";
import { roi } from "../ky/square-caret-down.mjs";
export default {
  y: "Giã gạo chày đôi: hai mũi khép cánh thành hai cái chày, chày ngắn nhấc lên rồi giã thẳng xuống sâu quá cả mũi dài, chày dài nhấc lên đúng lúc đó rồi giã tiếp nhát nặng nhất thủng ra ngoài khung, chày ngắn bồi thêm một nhát nhẹ, xong cả hai xoè cánh về chỗ",
  spec: giaGao(1000,
    { mui: `140L 0, 255S -1.8, 285L -1.8, ${roi(285, -1.8, 412, 5.6)}, 490L 5.6, 750S -.5, 900S 0`, cup: "40L 0, 180S 18, 480L 18, 720S -5, 890S 0" },
    { mui: `110S -2, 125L -2, ${roi(125, -2, 260, 8)}, 300L 8, 425S -1, 445L -1, ${roi(445, -1, 545, 4)}, 590L 4, 810S -.4, 920S 0`, cup: "40L 0, 160S 18, 575L 18, 780S -5, 910S 0" }),
  ve: goc.ve,
};
