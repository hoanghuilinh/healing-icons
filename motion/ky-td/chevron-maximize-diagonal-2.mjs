import { spec } from "./_td.mjs";
import goc, { DUOI, TREN, vanNap } from "../ky/chevron-maximize-diagonal-2.mjs";
const DUR = 930, N = {
  r: "110S 14, 140L 14, 255S 30, 280L 30, 500S -8, 665S 3, 840G 0",
  tien: "110S -1.8, 140L -1.8, 255S -3.2, 280L -3.2, 500S 8, 540L 8, 750S -.7, 890G 0",
  m: "255S 4, 280L 4, 460S 0",
  c: "55S 10, 112S -2, 140L -2, 200S 12, 257S -3, 280L -3, 385S -14, 510S 8, 650S -4, 800G 0",
};
// Khác bản trong khung: vặn hai nấc.
export default {
  y: "Như nắp chai vặn lò xo: hai góc ấn vào giữa, cùng xoay quanh tâm từng nấc một, nấc sau căng hơn, rồi nắp bật xoay ngược lại và bung, hai góc bắn hẳn ra ngoài khung rồi trôi về",
  spec: spec(DUR, { ...vanNap("t", TREN, N, DUR), ...vanNap("d", DUOI, N, DUR) }, { tron: true }),
  ve: goc.ve,
};
