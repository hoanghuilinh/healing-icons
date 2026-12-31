import { spec } from "./_td.mjs";
import goc from "../ky/map-clock.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 1000, T = 560;
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, mặt đồng hồ phồng to dần, đúng lúc điểm giờ thì nảy lên giật nghiêng qua lại, bản đồ dồn nếp như đàn xếp từ phải sang trái rồi bung phẳng",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T, gap: 0.6, sau: 0.6, tre: 22, nhip: [[110, "O", 1], [285, "G", -0.24], [375, "G", 0]], rut: { phai: `100L 0, 330G 1.2, ${T}L 1.2, ${T + 60}O 0` } }),
    dau: { o: "18.6667 18.6667", s: `95O .88, 330G 1.14, ${T}L 1.14, ${T + 95}O .93, 860G 1`, tx: `330G 0, ${T}L 0, ${T + 90}O -1.1, 860G 0`, ty: `330G 0, ${T}L 0, ${T + 90}O -.5, 860G 0`, r: `${T}L 0, ${T + 75}O 13, ${T + 185}G -9, ${T + 290}G 3, 940G 0` },
    phut: { o: "18.6667 18.6667", up: "dau", r: `70O -24, ${T + 20}S 368, 750G 360` },
    gio: { o: "18.6667 18.6667", up: "dau", r: `95G -34, ${T + 15}S 7, 750G 0` },
  }, { tron: true }),
  ve: goc.ve,
};
