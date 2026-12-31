import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-down-from-line.mjs";
import { tenManh, vachVong } from "../ky/arrow-down-to-line.mjs";
// Lúc còn treo thì đu quanh đuôi, đuôi nằm giữa nét vạch: duoi = num + di - 4.
const DUR = 1000;
export default {
  y: "Vạch trũng xuống níu lấy đuôi, mũi tên treo lủng lẳng đung đưa, càng lúc càng trĩu dài như giọt nước, rồi đứt phựt: vạch bật vồng lên khỏi khung rung bần bật, mũi tên co tròn rơi tõm xuống dưới khung, nẩy về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "140S -2, 410G 2.6, 510F 5.6, 590L 5.6, 780S -1, 930S 0", duoi: "140S -3, 410G .25, 425L .5, 510O 11, 590S 10, 770S -1.2, 930S 0",
      cup: "140S 0, 410G 15, 430L 15, 520O -12, 620S -8, 790S 3, 930S 0", nghieng: "140S 7, 280S -9, 400S 4, 520S 0", uon: "140S -8, 280S 12, 400S -7, 520S 0",
    }, HINH.dai),
    ...vachVong(DUR, HINH.vach, { num: "45L 0, 140S 1, 410G 3.6, 420L 3.6, 520S -2.8, 610S 2, 695S -1.3, 775S .7, 850S -.25, 920S 0", di: "140S 0, 410G .5, 420L .5, 520S -.6, 610S .3, 720S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
