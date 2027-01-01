import { spec } from "./_td.mjs";
import goc, { HINH, bang } from "../ky/rect-arrow-down.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1100;
export default {
  y: "Mũi tên giậm mạnh xuống bàn đạp, bảng lùn bẹp và bè ra hai bên, rồi bung như lò xo nhảy hẳn khỏi mặt đất chở mũi lên cao, lơ lửng một nhịp, rơi xuống lún nhẹ rồi đứng yên",
  spec: spec(DUR, {
    ...bang(DUR, HINH.bang, {
      tren: "150S -2, 183.333L -2, 316.667F 6.2, 366.667L 6.6, 533.333O -6, 616.667L -6, 750F 1.9, 800L 1.9, 933.333S -.5, 1033.333S 0", day: "150S .1, 266.667L .1, 316.667O 2.6, 366.667L 2.6, 433.333S 1.6, 550O -4, 616.667L -4, 750F .7, 800L .7, 933.333S 0",
      trai: "150S .8, 266.667L .8, 316.667O -2.2, 366.667L -2.3, 533.333O 1.5, 616.667L 1.2, 750F -.8, 800L -.8, 933.333S .2, 1033.333S 0", phai: "150S -.8, 266.667L -.8, 316.667O 2.2, 366.667L 2.3, 533.333O -1.5, 616.667L -1.2, 750F .8, 800L .8, 933.333S -.2, 1033.333S 0",
    }),
    ...tenManh(DUR, HINH.ten, {
      mui: "150S -2.6, 183.333L -2.6, 266.667F 1.3, 316.667O 3.8, 366.667L 3.8, 533.333O -5.4, 616.667L -5.4, 750F 1, 800L 1, 933.333S -.3, 1033.333S 0", duoi: "150S -1.6, 183.333L -1.6, 266.667F 2.2, 316.667O 6.1, 366.667L 6.6, 533.333O -5, 616.667L -5, 750F 1.6, 800L 1.6, 933.333S -.4, 1033.333S 0",
      cup: "150S 6, 216.667L 6, 283.333S -9, 366.667L -9, 533.333S 7, 616.667L 7, 750F -5, 933.333S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
