import { spec } from "./_td.mjs";
import goc, { O, D, bang } from "../ky/square-chart-bookmark.mjs";
import { bieuDo } from "../ky/square-chart-heart.mjs";
const DUR = 960, T = 306;
export default {
  y: "Dải đánh dấu nhấc lên cuộn ngắn lại rồi rơi tuột xuống sâu, kéo cả ba cột tụt xuống bằng nhau và ô biểu đồ trĩu nghiêng hẳn về phía dải, dải bật lên thì ô nảy lên theo, ba cột mọc lại lần lượt",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: T, ...bang(1.3, { giu: 185, cach: 60, mau: [50, 145] }), nghieng: 8, keo: [0.4, 3], nhipK: [[150, "O", 1], [185, "L", 1], [335, "O", -0.45], [500, "G", 0.1], [600, "G", 0]],
      rut: { tren: "215L 0, 335S 1.5, 440O 2, 485L 2, 640G 0", phai: "215L 0, 340S .7, 450O 1, 485L 1, 640G 0" },
    }),
    ...D.bp(DUR, [[0, "L", 0, 0], [165, "O", -1.8, -4], [200, "G", -1.8, -4], [350, "F", 2, 4], [450, "O", 3, 5.1], [485, "G", 3, 5.1], [635, "O", -1.4, -2.2], [800, "G", 0.2, 0.3], [900, "G", 0, 0]], "0L 0"),
  }, { tron: true }),
  ve: goc.ve,
};
