import { spec } from "./_td.mjs";
import goc, { O, truGoc } from "../ky/square-chart-minus.mjs";
import { bieuDo } from "../ky/square-chart-heart.mjs";
const DUR = 960, T = 300;
export default {
  y: "Dấu trừ co lại gần thành một chấm rồi phóng dài hết cỡ sang trái, xô ô biểu đồ dạt ngả hẳn ra, ba cột hạ xuống lần lượt từ phải sang trái thành bậc thang, dấu trừ thu về thì ô trượt về và các cột dâng lại",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: T, cao: [-2.2, -6.7, -2.2], tre: [100, 50, 0], nhip: [[120, "O", 1], [195, "L", 1], [360, "G", -0.14], [470, "G", 0]],
      nghieng: -7, keo: [-3, 1], nhipK: [[155, "O", 1], [200, "L", 1], [380, "G", -0.18], [530, "G", 0]], rut: { tren: "205L 0, 350S 1.6, 450O 1.6, 500L 1.6, 670G 0" },
    }),
    ...truGoc([[0, "L", 16.3333, 23], [170, "O", 17.3, 18.9], [205, "G", 17.3, 18.9], [355, "F", 12, 24], [450, "O", 9.2, 24.6], [500, "G", 9.2, 24.6], [690, "G", 17.2, 22.7], [840, "G", 16.3333, 23]], DUR),
  }, { tron: true }),
  ve: goc.ve,
};
