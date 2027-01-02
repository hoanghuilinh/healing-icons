import { xoayTruc } from "../ky/pivot-table.mjs";
export default {
  y: "Xoay trục: hàng tiêu đề thụt ngắn lại, cột đầu phóng dài xuống hẳn ngoài khung, đầu trên của mũi cong chui tót lên chỗ trống, rồi đổi vai, cột thụt lên, hàng bắn dài ra hẳn ngoài mép phải, đầu trái của mũi chui vào chân cột, rồi hàng và cột trả nhau độ dài cũ",
  ...xoayTruc(1060, {
    hang: "110S .9, 145L .9, 320S -5.6, 410L -5.6, 590S 5.7, 660L 5.7, 850S -.7, 980S 0", cot: "110S -.9, 145L -.9, 320S 5.7, 410L 5.7, 590S -5.6, 660L -5.6, 850S .7, 980S 0",
    len: "110S -.8, 180L -.8, 370S 5.6, 380L 5.6, 505S -1.2, 690L -1.2, 860S .4, 990S 0", trai: "110S -.8, 145L -.8, 290S -1.2, 450L -1.2, 640S 5.6, 650L 5.6, 815S -.4, 990S 0", ca: { r: "110S 1, 145L 1, 320S -4, 410L -4, 590S 4, 660L 4, 850S -1, 980S 0" },
  }),
};
