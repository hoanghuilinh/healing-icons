import { spec } from "./_td.mjs";
import { kySong, veSong } from "../ky/pen-writing-3.mjs";
const DUR = 1080, X0 = 4.2, CAO = 2.6;
const { dau, cuoi, ...bp } = kySong(DUR, {
  x0: X0, cao: CAO, ky: [150, 590], xoa: [60, 330], rut: [600, 760], lac: 19,
  x: "85S -1.2, 150F .5333, 589L .5333, 590L 17, 690O 19, 900G -.5, 1030G 0", y: "85S -2.6, 150F 1.836, 589L 1.836, 590L -.76, 690O -5.4, 760L -5.4, 900G .4, 1030G 0", r: "85S 8, 150S -14, 360S -40, 590S -58, 690O -82, 900G 7, 1030G 0", bien: [-2.3, 26.3],
});
export default {
  y: "Bút nhấc cao rồi phóng xuống ký một chữ sóng thật lớn, đuôi bút quăng qua quăng lại theo nhịp tay, nét cũ chạy trốn trước ngòi, hết chữ bút hất vút lên trời rồi vòng về, phần đầu chữ ký cuộn lại",
  spec: spec(DUR, bp, { tron: true }),
  ve: veSong(X0, CAO),
};
