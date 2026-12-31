import { spec } from "./_td.mjs";
import goc, { O, bieuDo } from "../ky/square-chart-heart.mjs";
const DUR = 960, T = 225;
export default {
  y: "Tim lùi ra bóp nhỏ rồi đập thình tới, hích ô biểu đồ bật ngả hẳn ra, ba cột thụt xuống rồi vọt lên, tim đập nhẹ thêm một nhịp và các cột nảy theo",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: T, cao: [-3.6, -5.2, -2], tre: [50, 0, 20], nhip: [[105, "O", 1], [265, "G", -0.2], [380, "O", 0.42], [550, "G", 0]],
      nghieng: -9.5, keo: [-1.6, 0.5], nhipK: [[125, "O", 1], [160, "L", 1], [310, "G", -0.12], [410, "O", 0.24], [580, "G", 0]], rut: { phai: "185L 0, 290O 2.1, 390L 2.1, 560G 0" },
    }),
    dau: { o: "18.6667 8.6667", sx: "155O .84, 190L .84, 330O 1.2, 475G .92, 590O 1.08, 780G 1", sy: "155O .78, 190L .78, 330O 1.2, 475G .9, 590O 1.08, 780G 1", r: "155O 14, 190L 14, 330O -10, 475G 3, 590O -2, 760G 0", tx: "155O 1.2, 190L 1.2, 330O -.8, 475G .3, 640G 0", ty: "155O -1, 190L -1, 330O -.3, 475G -.5, 640G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
