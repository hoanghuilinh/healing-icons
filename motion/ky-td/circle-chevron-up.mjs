import goc, { G } from "../ky/circle-chevron-up.mjs";
import { nhipGocTron } from "../ky/circle-chevron-down.mjs";
import { doc } from "./_td.mjs";
const DAT = "460L 0, 540S .5, 620S 0, 685L 0, 790S 4.2, 820L 4.2, 1090S -.35, 1185G 0", DUR = 1200, f = (m) => doc("x", m, DUR), M = f("130S 24, 145L 24, 255S -12, 360S 23, 375L 23, 500S -13, 600S 24, 615L 24, 740S -20, 785L -20, 920S 10, 1090S -3, 1185G 0");
const R = f("785L 0, 930S 8, 1080S -5, 1185G 0"); // xoè cánh lượn xuống, chao sang hai bên
export default {
  y: "Như chim trong lồng vỗ cánh: đập một cái nhấc mình, cái thứ hai chạm nóc làm lồng nhích nhẹ, cái thứ ba mạnh nhất nhấc bổng cả lồng, rồi xoè cánh chao qua chao lại lượn xuống",
  spec: nhipGocTron(G, DUR, [{
    tien: ((g, d) => (t) => g(t) + d(t))(doc("x", "130S -2.6, 145L -2.6, 255S .2, 360S -1, 375L -1, 505S 3.2, 600S 1.2, 615L 1.2, 740S 3.9, 815L 3.9, 1090S -.05, 1185G 0", DUR), doc("x", DAT, DUR)),
    x: "785L 0, 930S 1, 1080S -.7, 1185G 0",
    ma: (t) => M(t) + R(t), mb: (t) => M(t) - R(t),
    c: "90S -11, 155S 0, 205S 12, 265S -3, 315S -11, 375S 0, 435S 13, 500S -3, 555S -11, 615S 0, 680S 14, 760S -5, 850S -6, 980S 3, 1120G 0",
  }], {
    h: 270,
    dat: DAT,
    doc: "460L 0, 540S .012, 620S 0, 680L 0, 785S .045, 815L .045, 1090S -.035, 1185G 0",
    ngang: "460L 0, 540S -.01, 620S 0, 680L 0, 785S -.035, 815L -.035, 1090S .025, 1185G 0",
  }),
  ve: goc.ve,
};
