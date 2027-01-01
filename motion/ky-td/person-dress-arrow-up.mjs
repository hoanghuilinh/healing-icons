import { spec } from "./_td.mjs";
import goc from "../ky/person-dress-arrow-up.mjs";
import { nguoi, tenDoc } from "../ky/person-dress.mjs";
const DUR = 1020;
export default {
  y: "Mũi tên lún xuống rồi bay vút lên cao, người nhún rồi nhảy bổng khỏi đất theo, váy khép, rơi xuống chạm đất thì váy xoè bung rồi rủ lại",
  spec: spec(DUR, {
    ...tenDoc(DUR, -1, "12L 0, 140O 2.8, 180L 2.8, 340O -8.4, 480L -8.2, 650F .5, 810G 0", "12L 0, 140O 1.8, 190L 1.8, 410O -8, 480L -8.2, 650F .5, 810G 0"),
    ...nguoi(DUR, 8, true, {
      gx: "230L 0, 460S -1, 740L -1, 930S 0",
      gy: "230L 0, 420O -3.7, 470L -3.6, 630F 0",
      dy: "50L 0, 190O 1.5, 230L 1.5, 350S .3, 430G 1.2, 630L .2, 700O 1.5, 850G -.2, 950G 0",
      t1: "50L 0, 190O 6, 230L 6, 380O -5, 470L -5, 630G 15, 710O 18, 870G -5, 970G 0", t2: "50L 0, 190O 6, 230L 6, 380O -8, 470L -8, 630G 15, 730O 22, 890G -7, 980G 0",
      p1: "50L 0, 190O 6, 230L 6, 380O -5, 470L -5, 630G 14, 710O 16, 870G -5, 970G 0", p2: "50L 0, 190O 6, 230L 6, 380O -8, 470L -8, 630G 13, 730O 18, 890G -7, 980G 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
