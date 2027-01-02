import { daiPhun, VE } from "../ky/sort-up.mjs";
export default {
  y: "Nước xoáy xuống cống rồi phụt: tam giác chao trái chao phải theo vòng xoáy tuột xuống dưới khung, nén bẹp, phụt vọt dài chóp lên quá nóc, rồi đà hết thì liệng xuống như chiếc lá, lượn sang trái, sang phải rồi đậu về chỗ",
  spec: daiPhun(1100, {
    ty: "15S 14.5, 21L 14.5, 30O -2, 36S -4.2, 43S -1, 45S -1.9, 53S .5, 61S 0",
    tx: "5S -2.6, 10S 2, 15S 0, 33L 0, 42S -4, 46S -2.6, 53S 1.6, 61S 0", r: "5S -10, 10S 9, 15S 0, 31L 0, 41S -10.5, 52S 8, 61S 0",
    bep: { sau: "5S -1, 12S 0, 17S 1, 21L 1, 27S -1.3, 34S 0", mui: "12L 0, 17S .3, 21L .3, 27S -2.2, 28L -2.2, 35S 0", xoe: "5S -.3, 12S 0, 17S 1.4, 21L 1.4, 27S -.8, 34S .3, 39S 0" }, quang: [0.06, 40],
  }),
  ve: VE,
};
