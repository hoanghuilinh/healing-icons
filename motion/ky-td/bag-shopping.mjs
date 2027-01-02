import { spec } from "./_td.mjs";
import goc from "../ky/bag-shopping.mjs";
// Cả túi treo ở đỉnh quai: root là bàn tay xách, tui là thân túi đung đưa trễ hơn quai một chút.
export default {
  y: "Túi nhún xuống, bị xách bổng khỏi mặt đất, vung như con lắc ra ngoài bên trái rồi sang bên phải, thân túi trễ sau quai, rồi được đặt phịch xuống bẹp đáy, quai chùng lại",
  spec: spec(1060, {
    root: { o: "12 1", ty: "140S .3, 330O -2.9, 570S -2.5, 745F 0", r: "150S -1, 380S 20, 595S -18, 745F 0", tx: "150S 0, 380S -.4, 595S .6, 745F 0" },
    tui: { o: "12 22.6667", ty: "200L 0, 330O -.5, 560S -.5, 745F 0", sy: "140S .91, 300O 1.03, 560S 1, 735L 1, 805O .85, 920S 1.02, 1040S 1", sx: "140S 1.03, 300O .99, 560S 1, 735L 1, 805O 1.06, 920S .99, 1040S 1" },
    quai: { o: "12 6.3333", ty: "140S 1.8, 260O 0, 740L 0, 830O 3.2, 930S -.1, 1040S 0", r: "190L 0, 330S 5, 560S -5, 745F 0" },
  }, { tron: true }),
  ve: goc.ve,
};
