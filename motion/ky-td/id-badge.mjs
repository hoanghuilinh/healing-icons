import { spec } from "./_td.mjs";
import goc from "../ky/id-badge.mjs";
export default {
  y: "Thẻ treo đu đưa hết cỡ quanh kẹp như con lắc: kẹp ngả trước, thẻ nặng văng xa theo sau, ảnh và hai dòng chữ xô trễ trong thẻ, rồi đu nhỏ dần và treo thẳng",
  spec: spec(1040, {
    root: { o: "12 .6", r: "130G -3, 330G 9, 550G -6.5, 750G 3, 930G 0" },
    the: { o: "12 5.6667", r: "160G -5, 385G 13, 605G -10, 805G 4.5, 985G 0" },
    anh: { o: "8.3333 13", up: "the", tx: "170G .3, 300G .9, 460G -1, 680G .8, 860G -.3, 1000G 0" },
    d1: { o: "15.8333 11", up: "the", tx: "185G .3, 320G .9, 480G -1.1, 700G .8, 875G -.3, 1010G 0" },
    d2: { o: "15.8333 15", up: "the", tx: "200G .3, 345G 1, 505G -1.3, 725G .9, 890G -.3, 1020G 0" },
  }),
  ve: goc.ve,
};
