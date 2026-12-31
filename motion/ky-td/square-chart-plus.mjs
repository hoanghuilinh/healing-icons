import { spec } from "./_td.mjs";
import goc, { O } from "../ky/square-chart-plus.mjs";
import { bieuDo } from "../ky/square-chart-heart.mjs";
const DUR = 980, T = 260;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ rồi bật thật to xoay một phần tư vòng, cột trái vọt lên cao bằng cột giữa rồi tới lượt cột phải, đẩy cả ô nhảy khỏi chỗ và bổng hẳn mé trái, rồi ô rơi xuống nhún một cái và yên",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: T, cao: [3.7, 0, 1.6], tre: [0, 45, 90], nhip: [[125, "O", 1], [230, "L", 1], [375, "G", -0.3], [500, "G", 0]],
      nghieng: 8, quanh: "15 18.3333", keo: [-1.5, -1.5], treK: 50, nhipK: [[150, "O", 1], [195, "L", 1], [340, "F", 0], [410, "O", -0.2], [560, "G", 0]],
      rut: { tren: "200L 0, 340O .6, 500L .6, 650G 0" },
    }),
    dau: { o: "19.6667 4.3333", deu: 90, r: "155O -36, 195L -36, 440S 100, 610G 87, 780G 90", s: "155O .86, 195L .86, 420O 1.2, 490L 1.2, 650G .94, 800G 1", tx: "195L 0, 380O .55, 490L .55, 660G 0", ty: "195L 0, 380O -.6, 490L -.6, 660G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
