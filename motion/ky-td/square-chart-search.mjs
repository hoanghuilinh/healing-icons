import { spec } from "./_td.mjs";
import goc, { soi, duongKinh } from "../ky/square-chart-search.mjs";
const DUR = 1000;
export default {
  y: "Kính lúp văng ra ngoài lấy đà rồi chúi sâu vào giữa ô biểu đồ, phồng to để soi, cả ô trĩu nghiêng xuống theo kính, cột giữa đang cao thì thụp bẹp xuống né, kính lùi về thì cột giữa bật vọt lên lại",
  spec: spec(DUR, soi(DUR, {
    cham: 160, cao: [1, 1, 1], tre: [0, 0, 0],
    nhip: [[[60, "L", 0], [225, "S", -1], [340, "L", -1], [530, "G", 0]], [[10, "L", 0], [165, "S", -7.3], [345, "L", -7.3], [515, "O", 1.1], [640, "G", -0.6], [750, "G", 0]], [[20, "L", 0], [170, "S", -0.4], [340, "L", -0.4], [520, "G", 0]]],
    nghieng: 6, keo: [-0.6, 1.6], nhipK: [[50, "L", 0], [225, "S", 1], [330, "L", 1], [520, "G", -0.25], [670, "G", 0]],
  }, { di: duongKinh(DUR, { T0: 140, T1: 650, toi: [-5.6, 4.6], vong: 1.6, da: "130O 1.1, 330G 0, 660L 0, 760G .4, 890G 0" }), r: "130O 14, 330G 0, 480L 0, 660G 9, 790G -2, 910G 0", s: "130O .9, 310G 1.07, 480L 1.07, 660G .95, 780G 1.03, 900G 1", ho: "130L 1, 270G .85, 520L .85, 660G 1" }), { tron: true }),
  ve: goc.ve,
};
