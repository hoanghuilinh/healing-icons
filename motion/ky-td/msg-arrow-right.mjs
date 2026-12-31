import { spec } from "./_td.mjs";
import goc, { banTen } from "../ky/msg-arrow-right.mjs";
const DUR = 980;
export default {
  y: "Bong bóng lăn vặn mình cuốn mũi tên sâu vào gầm như lên dây cót, căng hết cỡ thì buông, quay ngược thật nhanh bắn mũi tên vọt hẳn ra ngoài, đuôi quất xuống, cả bong bóng giật lùi rồi lăn về yên",
  spec: spec(DUR, banTen(DUR, {
    ten: { tx: "210S -4.8, 275L -4.8, 420O 3.4, 540L 3.4, 720G -.5, 880G 0", ty: "210S -1.6, 275L -1.6, 420O .1, 540L .1, 720G .1, 880G 0", r: "210S 14, 275L 14, 420O -3, 540L -3, 720G 6, 880G 0" },
    than: { r: "225S 19, 285L 19, 480O -25, 545L -25, 745G 7, 930G 0", tx: "225S .6, 285L .6, 450O -3.4, 545L -3.4, 745G .3, 930G 0" },
    goc: { r: "225S 19, 278L 19, 360O 0", tx: "225S .6, 278L .6, 360O 0" }, hep: [(t) => 1 + 9 * Math.min(1, Math.max(0, (t - 278) / 60)), 9],
  }), { tron: true }),
  ve: goc.ve,
};
