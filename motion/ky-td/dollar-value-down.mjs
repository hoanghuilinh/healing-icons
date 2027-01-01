import goc, { H, giaTien } from "../ky/dollar-value-down.mjs";
import { spec } from "./_td.mjs";
const DUR = 1020;
export default {
  y: "Đường giá vểnh mũi lên cao dồn đồng tiền lùi về phía trái, rồi sập xuống thành con dốc dài, đồng tiền lăn nghiêng tuột theo dốc ra tận mép, mũi tên cắm phập xuống chân dốc, đường bật gãy khúc lại hất đồng tiền nẩy lăn về",
  spec: spec(DUR, giaTien(DUR, H, {
    y0: "200S 1.2, 235L 1.2, 420F -3.6, 490O -4, 560L -4, 770S .5, 930G 0", x0: "200S 0, 420F -1.8, 560L -1.8, 770S 0",
    y1: "200S 1.5, 235L 1.5, 420F -4, 490O -4.6, 560L -4.6, 770S .6, 930G 0",
    y2: "200S -2.4, 235L -2.4, 420F 3, 490O 3.5, 560L 3.5, 770S -.5, 930G 0", x2: "200S 0, 235L 0, 420F 1.2, 560L 1.2, 770S 0",
    y3: "200S -5, 235L -5, 410F 3, 475O 3.5, 560L 3.5, 770S -.6, 930G 0", x3: "200S .3, 235L .3, 410F 2.6, 475O 2.9, 560L 2.9, 770S -.2, 930G 0", nga: "235L 0, 420F 4, 560L 4, 770S 0",
    lan: "200S -3, 260L -3, 455F 4.2, 525O 5.4, 580L 5.4, 790S -.8, 950G 0", xoay: "200S -24, 260L -24, 455F 36, 525O 48, 580L 48, 790S -9, 950G 0", nay: "130S .12, 330L .12, 440F .25, 580L .25, 680O 1.3, 790F .1, 930G 0",
  }), { tron: true }),
  ve: goc.ve,
};
