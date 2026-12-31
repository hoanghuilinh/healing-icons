import { spec } from "./_td.mjs";
import goc from "../ky/person-arrow-up.mjs";
import { nguoi, tenDoc } from "../ky/person-dress.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên lún xuống rồi phóng vút lên cao, người khép tay, vươn dài chân cao hết cỡ, chới với nghiêng về phía mũi tên rồi hạ gót xuống",
  spec: spec(DUR, {
    ...tenDoc(DUR, -1, "150O 2.8, 190L 2.8, 350O -9, 520L -8.8, 760G .5, 910G 0", "150O 1.8, 200L 1.8, 430O -8.6, 520L -8.8, 760G .5, 910G 0"),
    ...nguoi(DUR, 7.6667, false, {
      dy: "50L 0, 200O 2.8, 240L 2.8, 420O -3, 600L -2.9, 800G .5, 930G 0",
      hy: "200L 0, 430O -.4, 600L -.4, 800G .1, 930G 0",
      ng: "240L 0, 430G 1, 520S 5, 630S -2, 790G 0", hx: "240L 0, 520S .5, 640S 0",
      t0: "50L 0, 200O 12, 240L 12, 420O -7, 600L -7, 810G 2, 940G 0", p0: "50L 0, 200O 12, 240L 12, 420O -7, 600L -7, 810G 2, 940G 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
