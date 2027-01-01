import { spec } from "./_td.mjs";
import goc from "../ky/person-dress-arrow-down.mjs";
import { nguoi, tenDoc } from "../ky/person-dress.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên rướn lên rồi rơi phịch xuống sâu, luồng gió hất tung tà váy bên phải sang bên rồi thổi qua tà bên trái, người ngả ra sau, váy phập phồng rồi rủ xuống",
  spec: spec(DUR, {
    ...tenDoc(DUR, 1, "12L 0, 140O -3.2, 190L -3.2, 340F 7.4, 400O 7, 480O 7.8, 700L 7.6, 920G 0", "12L 0, 140O -2.4, 200L -2.4, 380F 7.4, 480O 7.8, 700L 7.6, 920G 0", "60L 0, 230S 1, 720L 1, 910S 0"),
    ...nguoi(DUR, 8, true, {
      p0: "130O -2, 300L -2, 440S 7, 590S 1, 710S 3, 840G -2, 950G 0",
      t0: "410L 0, 530S 7, 680S 1, 860G -2, 960G 0",
      gx: "270L 0, 390O -1.2, 430L -1.2, 520S .4, 700L 0",
      p1: "130O -2, 300L -2, 440S 13, 590S 0, 710S 4, 840G -2, 950G 0", p2: "130O -4, 300L -4, 460S 26, 620S -2, 740S 6, 860G -6, 965G 0",
      t1: "410L 0, 530S 13, 680S 3, 870G -2, 960G 0", t2: "410L 0, 540S 26, 700S 4, 880G -6, 970G 0",
      ng: "300L 0, 450O -5, 630G -3, 800G 1.3, 920G 0", dy: "300L 0, 430O .6, 570G -.9, 750G .3, 910G 0", hx: "300L 0, 460O .6, 630G .3, 810G 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
