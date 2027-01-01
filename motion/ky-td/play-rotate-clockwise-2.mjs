import { spec } from "./_td.mjs";
import { vongNganh, quay } from "../ky/play-rotate-clockwise.mjs";
import goc, { MUI } from "../ky/play-rotate-clockwise-2.mjs";
const DUR = 1100;
export default {
  y: "Mũi vòng vung ngược một vòng rộng rồi quật sang trái đập trúng đỉnh nút phát, nút văng lùi lộn nhào trọn một vòng, vừa chạm đất thì lao nhọn sang phải húc trả, cả vòng bật văng sang phải rồi trôi về",
  spec: spec(DUR, {
    ...vongNganh(DUR, {
      vong: {
        r: quay(DUR, [[0, 216.667, 0, -96, 83, 83], [250, 383.333, -96, 21, 66, 5], [383.333, 433.333, 21, 23, 5, 20], [433.333, 583.333, 23, -24, 20, 83], [733.333, 850, -24, 26, 10, 66], [850, 966.667, 26, -5, 50, 50], [966.667, 1066.667, -5, 0, 50, 50]]), s: "216.667S 1.05, 250L 1.05, 383.333F .87, 433.333L .87, 566.667O 1.06, 666.667L 1.06, 800O 1, 950S 1",
        tx: "216.667S 1.5, 250L 1.5, 383.333F -1.95, 433.333L -2.25, 566.667O .3, 666.667L .3, 783.333O 2.2, 950S -.5, 1050S 0",
      },
      cung: { ca: { mui: MUI } },
    }),
    phat: {
      o: "12 12", r: quay(DUR, [[416.667, 750, 0, -360, 33, 50]]), tx: "216.667S .4, 383.333L .05, 433.333L -1.7, 550O -2, 650S -1.9, 750F 3.3, 816.667L 3.3, 966.667S -.5, 1050S 0",
      ty: "433.333L 0, 533.333O -1.2, 666.667F 0", sx: "383.333L 1, 433.333L .86, 533.333S 1, 666.667L .94, 750F 1.1, 816.667L 1.06, 966.667S 1", sy: "383.333L 1, 433.333L 1.12, 533.333S 1, 666.667L 1.06, 750F .93, 816.667L .96, 966.667S 1",
    },
  }, { tron: true }),
  ve: goc.ve,
};
