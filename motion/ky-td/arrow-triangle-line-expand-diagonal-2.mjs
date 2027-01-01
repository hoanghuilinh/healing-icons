import { spec } from "./_td.mjs";
import goc, { HAI } from "../ky/arrow-triangle-line-expand-diagonal-2.mjs";
import { haiMui } from "../ky/arrow-triangle-line-expand-diagonal.mjs";
const DUR = 1200;
// Dây đứt ở 540 ms: từ đó hai đuôi không còn đi cặp với nhau nữa.
export default {
  y: "Hai mũi tên kéo co, mũi trên lôi tuột mũi dưới lên, mũi dưới gồng mình lôi trả xuống khỏi khung, thì sợi dây vô hình đứt phựt: cả hai mất đà ngã nhào ra hai góc, lảo đảo rồi lùi về chỗ",
  spec: spec(DUR, haiMui(DUR, HAI, [
    { mui: "130S -1.7, 230F 5.4, 340S 4.9, 370L 4.9, 500F -2.7, 540S -3, 625F 6.6, 690O 8, 900S -.6, 1080S 0", duoi: "130S -1.8, 238F 3, 350S 2.8, 484F -3.2, 540S -3, 650F .5, 720O 1.2, 920S -.5, 1090S 0", lac: "370L 0, 470S 9, 540S -6, 625S 0, 730S 15, 870S -7, 1030S 0" },
    { mui: "130S 1.6, 266F -2.7, 350S -2.9, 370L -2.9, 465F 6.5, 540S 7, 620O 8.3, 690S 8, 900S -.7, 1080S 0", duoi: "130S 1.6, 250F -3.1, 350S -2.9, 472F 3.1, 540S 2.9, 625O 1.7, 720S 1.3, 920S -.5, 1090S 0", lac: "150L 0, 250S 9, 350S -6, 470S 0, 540L 0, 690S -15, 840S 7, 1010S 0" },
  ]), { tron: true }),
  ve: goc.ve,
};
