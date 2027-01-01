import goc, { choc } from "../ky/follow-obj-down-right.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên lùi xa, lách sang bên rồi chọc vào mé trên ô vuông, con xúc xắc lăn đi một phần tư vòng, chênh vênh trên góc rồi đập phẳng xuống phía xa, khựng lại, mất đà lăn ngược trở về chỗ cũ, hẩy mũi tên nẩy lên",
  spec: choc(DUR, {
    mui: "165S -4.6, 205L -4.6, 300F 1.5, 365O 4.2, 430L 4.2, 600G .4, 768L -.1, 850O -2, 980G 0", duoi: "165S -3, 210L -3, 315F 1.4, 380O 4.1, 430L 4.1, 605G .3, 770L -.1, 855O -1.9, 985G 0", lech: "165S -2.4, 300L -2.4, 370O -3.4, 430L -3.4, 620G 0", nghieng: "165S 14, 290L 14, 375O -10, 430L -10, 630G 0",
  }, { r: "296L 0, 410O 50, 465S 47, 550F 90, 600L 90, 690S 42, 770F 0, 820O 7, 890F 0", x: "296L 0, 410O 3.4, 465S 3.6, 550F 6, 600L 6, 690S 3, 770F 0" }),
  ve: goc.ve,
};
