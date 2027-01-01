import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-triangle-line-up.mjs";
import { tamGiac } from "../ky/arrow-triangle-line-down.mjs";
const DUR = 1200;
// Mặt đất ở 2,4 đơn vị dưới chân lúc nghỉ.
export default {
  y: "Cần đẩy chống chân thấp dưới khung, kích đầu tam giác lên một nấc, sụt xuống, rồi dồn sức đẩy nấc nữa vọt qua mép trên, đầu chao đảo trên cao, chân cần rút lên theo rồi cả mũi tên rơi bịch xuống đất nhún một cái",
  spec: spec(DUR, tamGiac(DUR, HINH, {
    mui: "150S -5.6, 170L -5.6, 285G -1.2, 350S -2.8, 365L -2.8, 500G 5, 620L 5.2, 700S 4.6, 830F -2.4, 875O -3.8, 900L -3.8, 1040S .4, 1140S 0", duoi: "150S -2.4, 560L -2.4, 680O 3, 705S 3, 830F -2.4, 930L -2.4, 1070S .2, 1145S 0",
    bep: "150S .4, 220S 1.3, 285S .1, 345S .6, 430S 1.4, 500S -.4, 560S 0, 830L 0, 875O 1.3, 900L 1.3, 1030S -.3, 1130S 0", phinh: "150S .2, 220S .8, 285S 0, 345S .3, 430S .9, 500S -.3, 560S 0, 830L 0, 875O 1, 900L 1, 1030S -.1, 1130S 0",
    lac: "480L 0, 540S 9, 610S -7, 690S 0",
  }), { tron: true }),
  ve: goc.ve,
};
