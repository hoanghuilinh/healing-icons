import { spec } from "./_td.mjs";
import goc from "../ky/thumbs-up.mjs";
export default {
  y: "Nắm tay hạ thấp xuống giấu ngón cái, đấm vọt thẳng lên cao, tới đỉnh thì ngón cái bật dựng qua khỏi mép khung, giữ một nhịp rồi hạ về chỗ",
  spec: spec(900, {
    root: { o: "8 16", r: "180G 7, 400O -13, 500G -12, 700G 1.5, 830G 0", tx: "180G -.6, 400O .8, 500G .8, 700G 0", ty: "180G 1.9, 360O -3, 500G -2.9, 700F .5, 830G 0" },
    ngon: { o: "7 9.992", k: "180G -24, 285L -24, 440O 11, 520G 9, 710G -2, 830G 0", sy: "180G .74, 285L .74, 440O 1.1, 520G 1.06, 710G .98, 830G 1" },
  }),
  ve: goc.ve,
};
