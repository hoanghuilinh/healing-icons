import { spec } from "./_td.mjs";
import goc, { CHAM, HINH, ti, xoCoc } from "../ky/chevron-right-to-line.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 980, NGA = "345L 0, 430S 8, 500S 4.5, 635S 20, 655L 20, 830S -4.5, 950S 0", K = ti(20).toFixed(3);
// Khác bản trong khung: xô hai nhịp, nhịp đầu cọc mới lung lay.
export default {
  y: "Dấu lùi ra ngoài khung rồi húc vào cọc, nhịp đầu cọc chỉ lung lay rồi trả lại, dấu choãi cánh ghì nhịp nữa cho cọc ngả hẳn, cọc bật đứng dậy hất văng dấu về",
  spec: spec(DUR, {
    ...nhipGoc("g", HINH, {
      tien: xoCoc(NGA, [315, 655], `185S -5.2, 315F ${CHAM}, 655L ${K}, 835S -2.2, 955S 0`, DUR),
      m: "185S -6, 310S -12, 410S 8, 500S -4, 620S 7, 655L 7, 820S -7, 955S 0",
      c: "95S -5, 185S 2, 300S 8, 380S -9, 480S 5, 575S -9, 660S 0, 740S 7, 860S -2, 955S 0",
    }, DUR),
    v: { o: "19 20.333", r: NGA },
  }, { tron: true }),
  ve: goc.ve,
};
