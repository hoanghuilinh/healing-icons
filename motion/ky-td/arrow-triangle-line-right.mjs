import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-triangle-line-right.mjs";
import { tamGiac } from "../ky/arrow-triangle-line-down.mjs";
const DUR = 1200;
export default {
  y: "Đầu tam giác bị kéo lùi rồi bật khỏi chỗ, đuôi rút theo húc trúng lưng đầu, cú húc hất đầu văng tiếp ra ngoài khung, mũi ngóc lên, thân lại giãn dài rồi đuôi đuổi kịp lần nữa, cả mũi tên chúi xuống cân lại và trượt về",
  spec: spec(DUR, tamGiac(DUR, HINH, {
    mui: "180S -3.6, 200L -3.6, 290F 1, 320O 1.4, 410L 1.4, 490O 5, 590L 5.2, 640O 5.5, 680L 5.5, 910S -.7, 1100S 0", duoi: "180S -2.8, 315L -2.8, 410F 4.2, 445O 4.6, 500L 4.6, 600F 8.6, 640O 9.2, 685L 9.2, 930S -.6, 1105S 0",
    bep: "180S .4, 290F -.8, 350S 0, 400L 0, 430O .9, 500S -.5, 590L -.3, 635O .7, 670L .7, 860S 0", phinh: "180S .3, 290F -.6, 350S 0, 400L 0, 430O 1.1, 500S -.3, 590L -.2, 635O .9, 670L .9, 860S 0",
    nghieng: "410L 0, 500O -13, 620S 7, 780S -2, 940S 0",
  }, { tam: 2 }), { tron: true }),
  ve: goc.ve,
};
