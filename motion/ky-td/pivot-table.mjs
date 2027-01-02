import { xoayTruc } from "../ky/pivot-table.mjs";
export default {
  y: "Xoay trục: hàng tiêu đề thụt ngắn lại, cột đầu phóng dài xuống hẳn ngoài khung, đầu trên của mũi cong chui tót lên chỗ trống, rồi đổi vai, cột thụt lên, hàng bắn dài ra hẳn ngoài mép phải, đầu trái của mũi chui vào chân cột, rồi hàng và cột trả nhau độ dài cũ",
  ...xoayTruc(1060, {
    hang: "110S .9, 145L .9, 315S -5.6, 385L -5.6, 555S 5.7, 640L 5.7, 790S -.7, 930S 0", cot: "110S -.9, 145L -.9, 315S 5.7, 385L 5.7, 555S -5.6, 640L -5.6, 790S .7, 930S 0",
    len: "110S -.8, 180L -.8, 345S 5.6, 352L 5.6, 475S -1.2, 655L -1.2, 800S .4, 940S 0", trai: "110S -.8, 145L -.8, 290S -1.2, 442L -1.2, 588S 5.6, 592L 5.6, 735S -.4, 940S 0", ca: { r: "110S 1, 145L 1, 315S -4, 385L -4, 555S 4, 640L 4, 790S -1, 930S 0" },
  }),
};
