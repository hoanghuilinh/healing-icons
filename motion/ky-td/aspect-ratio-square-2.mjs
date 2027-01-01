import goc, { vanKhoa } from "../ky/aspect-ratio-square-2.mjs";
// Góc ngắm cài vào khung giữa chừng rồi lôi cả khung quay nốt một phần tư vòng (khung vuông nên trùng hình).
const K = 7, mem = (x) => (x > 60 ? x : K * Math.log(1 + Math.exp(x / K)));
export default {
  y: "Hai góc ngắm rụt vào quay một phần tư vòng, bung ra cài chặt vào khung rồi lôi cả khung quay tiếp một phần tư vòng nữa như vặn nắp két, quá đà một chút rồi khớp lại",
  spec: vanKhoa(1020, {
    xoay: "190S -22, 230L -22, 660S 194, 830S 177.5, 980G 180", vao: "180S 1.05, 380L 1.05, 480S -.5, 800L -.5, 960G 0",
    khung: (a) => (a < 20 ? 0 : mem(a - 90)),
  }),
  ve: goc.ve,
};
