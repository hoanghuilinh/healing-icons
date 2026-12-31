import { spec } from "./_td.mjs";
import goc, { quatDat } from "../ky/earth-check.mjs";
const DUR = 960;
export default {
  y: "Nét tích thu mình lùi xuống rồi quất vọt lên thật xa, đuôi nét hất vào mép quả đất làm quả đất nảy lên và quay tít trọn một vòng, hơi quá đà rồi dừng đúng chỗ",
  spec: spec(DUR, quatDat(DUR, {
    D: { r: "150O -16, 195L -16, 335S 15, 390L 15, 540G -4, 680G 0", s: "150O .84, 195L .84, 335S 1.2, 390L 1.2, 540G .96, 680G 1", tx: "150O 1.2, 195L 1.2, 335S 1.2, 390L 1.2, 540G -.2, 680G 0", ty: "150O 1.6, 195L 1.6, 335S -3.4, 390L -3.3, 540G .4, 680G 0" },
    d: "150O .3, 195L .3, 325F 0",
    q: "275L 0, 620S 25.2, 760G 23.6, 890G 24", tx: "275L 0, 380O -2.2, 540G .5, 680G 0", ty: "275L 0, 380O -2.8, 540G .7, 680G 0",
  }).bp, { tron: true }),
  ve: goc.ve,
};
