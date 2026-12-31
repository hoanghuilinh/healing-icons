import { spec } from "./_td.mjs";
import goc from "../ky/people-3.mjs";
export default {
  y: "Người sau thụt vào nấp sau lưng người trước, chỉ còn hé nửa cái đầu, người trước bước hẳn sang trái, người sau ló nghiêng cả mình ra nhìn rồi đứng thẳng lại",
  spec: spec(980, {
    than1: { o: "6.1253 23", tx: "60L 0, 290S 2, 400L 2, 580G -1.8, 670L -1.8, 860G 0", r: "60L 0, 180O 6, 300G 1, 400L 1, 510O -9, 670G -5, 860G 0", ty: "400L 0, 490O -.9, 580F 0" },
    dau1: { o: "6.1253 7", up: "than1", tx: "180O .6, 300G 0, 400L 0, 520O -1.1, 670L -.8, 860G 0" },
    than2: { o: "17.8747 23", tx: "290S -5.8, 400L -5.8, 600G .2, 680L .2, 860G 0", r: "160O -4.5, 300G -2, 400L -2, 600O 13, 680G 12, 860G 0", sy: "160O .92, 300L .9, 400L .9, 600O 1, 860G 1" },
    dau2: { o: "17.8747 7", up: "than2", tx: "300G .4, 400L .4, 610O 1.5, 680L 1.5, 860G 0", ty: "300G .1, 400L .1, 610O 0" },
  }, { tron: true }),
  ve: goc.ve,
};
