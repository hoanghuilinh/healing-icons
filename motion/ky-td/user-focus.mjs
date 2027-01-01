import { spec } from "./_td.mjs";
import goc, { bonGoc } from "../ky/user-focus.mjs";
export default {
  y: "Người bước hẳn sang trái rồi sang phải, khung ngắm nới ra lướt đuổi theo sau, người đứng lại giữa khung thì bốn góc sập vào khoá nét, người giật nảy một nhịp",
  spec: spec(940, {
    ...bonGoc([[150, "O", 1.5], [510, "L", 1.5], [585, "F", -.6], [650, "L", -.6], [820, "G", 0]]),
    khung: { o: "12 12", tx: "40L 0, 225S -3, 405S 3, 515G 0" },
    nguoi: { o: "12 13", s: "90O .92, 340S 1.05, 485G 1, 580L 1, 640O .9, 760G 1.04, 860G 1", tx: "185S -3.7, 360S 3.5, 480G 0", ty: "175S 0, 265S -1.5, 355S 0, 420S -.9, 480S 0, 580L 0, 640O -.5, 780G 0" },
    dau: { o: "12 8.6667", up: "nguoi", tx: "60L 0, 205O -.6, 385S .7, 520G 0", ty: "585L 0, 655O -.4, 800G 0" },
    vai: { o: "12 17.6667", up: "nguoi" },
  }),
  ve: goc.ve,
};
