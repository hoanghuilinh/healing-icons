import { hopChevron, H } from "../ky/square-chevron-down.mjs";
export default {
  y: "Quyển sách dày rơi gáy: hai cánh khép nhọn lại như gập sách và nhấc cao, rơi nện gáy xuống làm hộp tụt khỏi khung, rồi bìa trái đổ ập sang bên, bìa phải đổ theo sau một nhịp, hộp nghiêng bên này sang bên kia và bè ngang đón từng bìa, rồi hai cánh gập về góc cũ",
  ...hopChevron(1060, H, {
    h: { o: "12 21.3333", ty: "180S -.6, 210L -.6, 342L 0, 430O 4.7, 540L 4.7, 760S -1.2, 940G 0", r: "425L 0, 485O -4.5, 500L -4.5, 585O 2.5, 760S -.8, 920G 0" },
    duoi: "342L 0, 415O 1.3, 575L 1.3, 740S 0", trai: "425L 0, 485O 1.1, 575L 1.1, 740S 0", phai: "460L 0, 520O 1.1, 585L 1.1, 750S 0",
  }, {
    c: { ty: "180S -2.4, 215L -2.4, 348F 2.5, 415O 3.8, 580L 3.8, 820S -.5, 990G 0" },
    mb: "180S -21, 345L -22, 480S 25, 580L 25, 820S -4, 980G 0", ma: "180S -21, 365L -22, 512S 25, 590L 25, 835S -4, 990G 0",
    cb: "200L 0, 345S -4, 415S -9, 490S 3, 560S 0", ca: "200L 0, 345S -4, 447S -9, 522S 3, 595S 0",
  }, 0.25),
};
