import { spec } from "./_td.mjs";
import goc, { soi, duongKinh } from "../ky/square-chart-search.mjs";
const DUR = 1000;
export default {
  y: "Kính lúp văng ra ngoài lấy đà rồi chúi sâu vào giữa ô biểu đồ, phồng to để soi, cột giữa đang cao thì thụp bẹp xuống né, cột trái rướn hết cỡ lên ngó, cả ô ngả ra, kính lùi về thì cột giữa bật vọt lên lại",
  spec: spec(DUR, soi(DUR, {
    cham: 160, cao: [1, 1, 1], tre: [0, 0, 0],
    nhip: [[[110, "L", 0], [270, "O", 4.2], [350, "L", 4.2], [520, "G", -1.2], [660, "G", 0]], [[10, "L", 0], [165, "S", -7], [330, "L", -7], [500, "O", 1.1], [640, "G", -0.6], [750, "G", 0]], [[20, "L", 0], [160, "S", -2.2], [355, "L", -2.2], [520, "O", 0.6], [670, "G", 0]]],
    nghieng: -8, keo: [-1.6, 1.25], nhipK: [[50, "L", 0], [225, "S", 1], [330, "L", 1], [520, "G", -0.25], [670, "G", 0]],
  }, { di: duongKinh(DUR, { T0: 140, T1: 650, toi: [-5.6, 4.6], vong: 1.6, da: "130O 1.1, 330G 0, 660L 0, 760G .4, 890G 0" }), r: "130O 14, 330G 0, 480L 0, 660G 9, 790G -2, 910G 0", s: "130O .9, 310G 1.07, 480L 1.07, 660G .95, 780G 1.03, 900G 1", ho: "130L 1, 270G .85, 520L .85, 660G 1" }), { tron: true }),
  ve: goc.ve,
};
