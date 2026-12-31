import { spec } from "./_td.mjs";
import goc, { nhayBao, chuRa } from "../ky/content-notification.mjs";
const DUR = 980;
export default {
  y: "Chấm báo co lại lùi ra góc rồi chồm tới bật to hai nhịp, nhịp sau mạnh hơn, mỗi nhịp hất cả tờ giấy văng chéo xuống góc và một dòng chữ chạy ra, rồi tờ giấy lắc về chỗ",
  spec: spec(DUR, {
    bao: nhayBao([[140, "S", 0.82, -0.2], [160, "L", 0.82, -0.2], [255, "F", 1.14, 0.9], [385, "G", 0.88, 0.2], [485, "F", 1.2, 1.45], [585, "L", 1.2, 1.45], [735, "G", 0.95, -0.15], [870, "G", 1, 0]]),
    to: { o: "3 21", tx: "235L 0, 340O -1.35, 468G -.3, 572O -2.5, 610L -2.5, 790G .5, 920G 0", ty: "235L 0, 340O 1.35, 468G .3, 572O 2.5, 610L 2.5, 790G -.5, 920G 0", r: "240L 0, 345O 2.5, 472G 0, 590O 5, 620L 5, 790G -1.5, 920G 0" },
    ...chuRa(DUR, [[[30, "L", 4.3333], [170, "S", 0.5], [240, "L", 0.5], [410, "O", 5.8], [470, "L", 5.8], [660, "G", 4.3333]], [[60, "L", 8], [215, "S", 0.5], [465, "L", 0.5], [635, "O", 9.3], [690, "L", 9.3], [860, "G", 8]]]),
  }, { tron: true }),
  ve: goc.ve,
};
