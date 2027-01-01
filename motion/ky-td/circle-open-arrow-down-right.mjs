import goc, { H } from "../ky/circle-open-arrow-down-right.mjs";
import { vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên nhảy lùi ra ngoài rồi rơi qua khe, húc lệch làm vòng lăn thật sang phải như bánh xe, khe hở chạy quá đỉnh, tên bị cuốn nghiêng theo lòng bánh, rồi bánh lăn ngược về chỗ, tên chui lại vào khe",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "190S -4.8, 220L -4.8, 345F 3.3, 450O 2.4, 620L 2.2, 855G -.7, 980G 0", duoi: "190S -6, 230L -6, 350F 3.8, 420O 5, 700L 4.6, 880G -.7, 980G 0",
    g1: "130S 25, 200L 25, 270S 18, 775L 18, 890G 0", g2: "170S 34, 775L 34, 920G 24.44", ranh: "255L 0, 345S 3.4, 705L 3.4, 760G 0",
    xoay: "170S -6, 200L -6, 275S 0, 348L 0, 590S 132, 610L 132, 785S 0", nga: "348L 0, 590S 27, 620L 26, 790S 0, 870S -4, 980S 0",
    tx: "190S -1.6, 345L -1.2, 590S 4.4, 615L 4.4, 790S -1, 930S 0", ty: "330L 0, 385O 1.4, 470G 0",
  }), { tron: true }),
  ve: goc.ve,
};
