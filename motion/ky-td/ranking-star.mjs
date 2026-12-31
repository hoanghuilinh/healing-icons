import { spec } from "./_td.mjs";
import goc, { buc } from "../ky/ranking-star.mjs";
export default {
  y: "Ba bục lún xuống rồi trồi vọt lên lần lượt, bục giữa vươn cao hất ngôi sao bay bổng lên trên xoay hai cánh, sao rơi xuống, bục giữa lún sâu đỡ lấy rồi nâng sao về chỗ",
  spec: spec(1140, {
    ...buc({ t: "160G 1.7, 195L 1.7, 325O -1.3, 490G .2, 620G 0", p: "175G 2.4, 255L 2.4, 395O -.6, 560G .2, 690G 0", g: "190G 2.6, 290L 2.6, 440O -2.1, 610L -2.1, 712G .1, 727L .2, 805O 2.4, 960G -.4, 1080G 0" }),
    sao: { o: "12 3.87", deu: 72, ty: "190G 3.4, 283L 3.4, 465O -3.75, 550L -3.75, 730F 1.4, 805O 3.2, 965G -.35, 1085G 0", r: "300L 0, 730S 144" },
  }, { tron: true }),
  ve: goc.ve,
};
