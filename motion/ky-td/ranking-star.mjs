import { spec } from "./_td.mjs";
import goc, { buc } from "../ky/ranking-star.mjs";
export default {
  y: "Ba bục lún xuống rồi trồi vọt lên lần lượt, bục giữa vươn cao hất ngôi sao bay bổng lên trên xoay hai cánh, sao rơi xuống, bục giữa lún sâu đỡ lấy rồi nâng sao về chỗ",
  spec: spec(1140, {
    ...buc({ t: "160G 1.7, 195L 1.7, 325O -.35, 490G .1, 620G 0", p: "175G 1.35, 260L 1.35, 400O -.6, 560G .2, 690G 0", g: "190G 2.1, 290L 2.1, 440O -2.1, 645L -2.1, 728G .3, 805O 2.1, 960G -.4, 1080G 0" }),
    sao: { o: "12 3.87", deu: 72, ty: "190G 3.1, 283L 3.1, 465O -3.45, 550L -3.45, 730F 1.4, 805O 2.9, 965G -.35, 1085G 0", r: "300L 0, 730S 144" },
  }, { tron: true }),
  ve: goc.ve,
};
