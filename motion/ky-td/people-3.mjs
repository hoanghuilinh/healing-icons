import { spec } from "./_td.mjs";
import goc from "../ky/people-3.mjs";
export default {
  y: "Người sau thụt vào nấp sau lưng người trước, chỉ còn hé khoảng hai phần ba cái đầu, người trước bước hẳn sang trái, người sau ló nghiêng cả mình ra nhìn rồi đứng thẳng lại",
  spec: spec(980, {
    than1: { o: "6.1253 23", tx: "40L 0, 260S 1.5, 330L 1.5, 510G -1.8, 660L -1.8, 860G 0", r: "40L 0, 160O 6, 260G 1, 330L 1, 510G -9, 660G -5, 860G 0", ty: "330L 0, 440O -.9, 530F 0" },
    dau1: { o: "6.1253 7", up: "than1", tx: "160O .6, 260G 0, 330L 0, 500G -1.1, 660L -.8, 860G 0" },
    than2: { o: "17.8747 23", tx: "260S -4.2, 380L -4.2, 610S .2, 690L .2, 870G 0", r: "160O -3, 260G -2, 380L -2, 620S 13, 690G 12, 870G 0", sy: "160O .92, 260L .9, 380L .9, 610S 1" },
    dau2: { o: "17.8747 7", up: "than2", tx: "260G .3, 380L .3, 630S 1.5, 690L 1.5, 870G 0", ty: "260G .1, 380L .1, 610S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
