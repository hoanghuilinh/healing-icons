import goc, { choc } from "../ky/follow-obj-down-right.mjs";
const DUR = 1060;
export default {
  y: "Mũi tên lùi xa, lách sang bên rồi chọc vào mé trên ô vuông, con xúc xắc lăn đi một phần tư vòng, chênh vênh trên góc rồi đập phẳng xuống phía xa, khựng lại, mất đà lăn ngược trở về chỗ cũ, sàn rung làm mũi tên nẩy lên",
  spec: choc(DUR, {
    mui: "165S -4.6, 205L -4.6, 300F .8, 400O 5, 430L 4.9, 600G .4, 760L -.1, 835O -2, 960G 0", duoi: "165S -3, 210L -3, 315F .9, 410O 4.9, 430L 5, 605G .3, 762L -.1, 840O -1.9, 965G 0", lech: "165S -2.4, 300L -2.4, 370O -3.4, 430L -3.4, 620G 0", nghieng: "165S 14, 290L 14, 375O -10, 430L -10, 630G 0",
  }, { r: "296L 0, 440O 48, 475S 48, 565G 90, 585L 90, 675S 42, 765G 0, 810O 6, 875S 0", x: "296L 0, 440O 4.1, 475S 4.1, 565G 6.1, 585L 6.1, 675S 3.6, 765G 0" }),
  ve: goc.ve,
};
