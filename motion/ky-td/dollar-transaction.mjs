import goc, { giangTien } from "../ky/dollar-transaction.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Hai mũi tên giằng nhau đồng tiền: mũi trái giật văng ra lôi đồng tiền lăn hẳn sang trái, mũi phải bị kéo theo rồi ghì lại giật vọt ra thật xa, đồng tiền lăn ngược sang phải nghiêng ngả, mũi trái trượt theo, rồi dây chùng và đồng tiền đu về đứng thẳng",
  spec: spec(DUR, giangTien(DUR, {
    a: "100S 1.1, 220F -2.3, 285L -2.3, 330G -1.9, 490F 3.6, 585L 3.6, 790G -.5, 940G 0", b: "100S -.3, 250F -2.6, 300L -2.6, 455F 3.2, 585L 3.2, 790G -.3, 940G 0",
    tien: "110L 0, 240F -2.2, 305L -2.2, 475F 2.6, 535O 3.1, 590L 3.1, 805G -.6, 950G 0", lan: "110L 0, 245F -13, 305L -13, 480F 28, 550O 38, 595L 38, 820G -8, 960G 0",
    bop: "0L 1, 130G .85, 680L .85, 900G 1",
  }), { tron: true }),
  ve: goc.ve,
};
