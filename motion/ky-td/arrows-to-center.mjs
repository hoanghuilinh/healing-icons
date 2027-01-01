import goc, { bop } from "../ky/arrows-to-center.mjs";
export default {
  y: "Bốn mũi dạt xa, chụp vào quả bóng rồi vừa bóp vừa vặn như vắt quả chanh, bóng nhỏ xíu lại rồi phồng bật to hất bốn mũi văng xa ra bốn góc, xoay trả và trôi về",
  spec: bop(1000, {
    mui: "170S -3.2, 190L -3.2, 300F .15, 322L .15, 480S 1.55, 535L 1.55, 685S -4.3, 850G .2, 960G 0",
    duoi: "170S -3.2, 190L -3.2, 300F .15, 322L .15, 480S 2.9, 535L 2.9, 685S -4.3, 850G .3, 960G 0",
    xoe: "170S -5, 190L -5, 300F -6, 322L -6, 480S 7, 535L 7, 680S -7, 850G 1, 960G 0",
  }, "320L 0, 480S -1.45, 538L -1.45, 685S 1.5, 715L 1.5, 870G -.12, 960G 0", { lech: 20, giu: 330, quay: "180S -12, 290L -12, 500G 30, 530L 30, 695S -9, 870G 2, 960G 0" }),
  ve: goc.ve,
};
