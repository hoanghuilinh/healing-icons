import { spec } from "./_td.mjs";
import goc, { quet } from "../ky/user-mandalorian.mjs";
export default {
  y: "Thụp xuống nấp, ăng ten ngắm gập rạp sang bên, rồi mũ giáp nhô vọt lên, ăng ten bật dựng dài ra rung bần bật bắt tín hiệu, mũ quay phắt từ trái sang phải, cả người vặn theo, khe nhìn chữ T quét ngang mặt, khựng lại khoá mục tiêu rồi hạ xuống nhìn thẳng",
  spec: spec(1000, {
    root: { o: "12 22.3333", r: "170G -4, 220L -4, 500G 6, 635L 6, 860G 0", ty: "170G 1.1, 220L 1.1, 400O 0" },
    mu: { o: "12 15.3333", tx: "170G -1, 220L -1, 500G 1.6, 635L 1.6, 860G 0", ty: "170G .55, 220L .55, 400O -2.6, 635L -2.6, 800F .3, 900G 0", r: "170G -7, 220L -7, 500G 9, 635L 9, 860G 0" },
    ...quet(1000, "170G -2, 220L -2, 500G 2.1, 635L 2.1, 800G -.4, 920G 0"),
    ten: { o: "7 8.6667", up: "mu", r: "175S -74, 210L -74, 365S 20, 445S -11, 515S 6, 580S -2, 640S 0", sy: "210L 1, 330O 1.18, 635L 1.18, 800G 1" },
    vai: { o: "12 22.3333", sy: "170G .9, 220L .9, 400O 1.12, 635L 1.12, 800F .94, 910G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
