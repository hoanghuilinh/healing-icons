import goc, { G } from "../ky/circle-chevron-up.mjs";
import { nhipGocTron } from "../ky/circle-chevron-down.mjs";
import { doc } from "./_td.mjs";
const DUR = 1160, f = (m) => doc("x", m, DUR), M = f("130S 24, 145L 24, 255S -12, 360S 23, 375L 23, 490S -15, 600S 24, 615L 24, 740S -20, 775L -20, 870S 12, 1040S -3, 1145G 0");
const R = f("775L 0, 890S 9, 1030S -5, 1145G 0"); // xoè cánh lượn xuống, chao sang hai bên
export default {
  y: "Như chim trong lồng vỗ cánh: đập một cái nhấc mình, cái thứ hai đội nóc làm lồng nhổm lên, cái thứ ba thật mạnh nhấc bổng cả lồng, rồi xoè cánh chao qua chao lại lượn xuống",
  spec: nhipGocTron(G, DUR, [{
    tien: "130S -2.6, 145L -2.6, 255S .2, 360S -1, 375L -1, 490S 4.5, 600S 2, 615L 2, 705S 4.3, 785S 8.1, 820L 8.1, 1040S -.4, 1145G 0",
    x: "775L 0, 890S 1, 1030S -.7, 1145G 0",
    ma: (t) => M(t) + R(t), mb: (t) => M(t) - R(t),
    c: "90S -11, 155S 0, 205S 12, 265S -3, 315S -11, 375S 0, 435S 13, 500S -3, 555S -11, 615S 0, 680S 14, 760S -5, 850S -6, 980S 3, 1120G 0",
  }], {
    h: 270,
    dat: "450L 0, 530S 1.1, 615S .5, 685L .5, 780S 4.2, 815L 4.2, 1040S -.35, 1145G 0",
    doc: "450L 0, 530S .025, 615S 0, 690L 0, 775S .045, 810L .045, 1040S -.035, 1145G 0",
    ngang: "450L 0, 530S -.02, 615S 0, 690L 0, 775S -.035, 810L -.035, 1040S .025, 1145G 0",
  }),
  ve: goc.ve,
};
