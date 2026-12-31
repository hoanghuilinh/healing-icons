import { spec } from "./_td.mjs";
import goc from "../ky/person-dress-arrow-down.mjs";
import { nguoi, tenDoc } from "../ky/person-dress.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên rướn lên rồi rơi phịch xuống sâu, luồng gió hất tung tà váy bên phải ngược lên rồi thổi qua tà bên trái, người ngả ra sau, váy phập phồng rồi rủ xuống",
  spec: spec(DUR, {
    ...tenDoc(DUR, 1, "140O -3.2, 190L -3.2, 340F 7.4, 400O 7, 480O 7.8, 700L 7.6, 920G 0", "140O -2.4, 200L -2.4, 380F 7.4, 480O 7.8, 700L 7.6, 920G 0", "60L 0, 230S 1, 720L 1, 910S 0"),
    ...nguoi(DUR, 8, true, {
      p0: "130O -2, 310L -2, 430O 38, 570S 8, 680S 8, 810G -2, 950G 0",
      t0: "330L 0, 450O 34, 590S 8, 700S 11, 860G -2, 960G 0",
      gx: "60L 0, 230S -.6, 700L -.6, 910S 0",
      p1: "130O -2, 310L -2, 430O -14, 570S 12, 690S 4, 820G -2, 950G 0", p2: "130O -4, 310L -4, 430O -32, 580S 20, 700S 2, 840G -6, 960G 0",
      t1: "330L 0, 450O -12, 590S 13, 710S 7, 860G -2, 960G 0", t2: "330L 0, 450O -32, 610S 20, 720S 5, 880G -6, 970G 0",
      ng: "300L 0, 450O -5, 630G -3, 800G 1.3, 920G 0", dy: "300L 0, 430O .6, 570G -.9, 750G .3, 910G 0", hx: "300L 0, 460O .6, 630G .3, 810G 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
