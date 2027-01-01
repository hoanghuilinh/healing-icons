import { spec } from "./_td.mjs";
import { HINH as GOC, TEN } from "../ky/arrow-down-from-line.mjs";
import { tenManh, vachVong, veManh } from "../ky/arrow-down-to-line.mjs";
// Lúc còn treo thì đu quanh đuôi, đuôi nằm giữa nét vạch: duoi = num + di - 4.
const HINH = { ...GOC, khuc: 5, vach: { ...GOC.vach, khuc: 10 } }, DUR = 1000;
export default {
  y: "Vạch trũng xuống níu lấy đuôi, mũi tên treo lủng lẳng đung đưa, càng lúc càng trĩu dài như giọt nước, rồi đứt phựt: vạch bật vồng lên khỏi khung rung bần bật, mũi tên rơi tõm xuống dưới khung, nẩy về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "140S -2, 410G 2.6, 510F 5, 590S 5.2, 780S -1, 930S 0", duoi: "140S -3, 410G .25, 425S .5, 520S .3, 600S 2.6, 770S -.5, 930S 0",
      cup: "140S 0, 410G 15, 430L 15, 520O -12, 620S -8, 790S 3, 930S 0", nghieng: "140S 7, 280S -9, 400S 4, 520S 0", uon: "140S -8, 280S 12, 400S -7, 520S 0", ngang: "140S -.95, 280S 1.5, 400S -.92, 520S 0",
    }, HINH.dai),
    ...vachVong(DUR, HINH.vach, { num: "45L 0, 140S 1, 410G 3.6, 420L 3.6, 520S -1.4, 610S 1.3, 695S -1.1, 775S .2, 850S -.1, 920S 0", di: "140S 0, 410G .5, 420L .5, 520S -.3, 610S .2, 720S 0" }),
  }, { tron: true }),
  ve: veManh(HINH, TEN),
};
