import { spec } from "./_td.mjs";
import goc, { DUOI, TREN, vanNap } from "../ky/chevron-maximize-diagonal-2.mjs";
const DUR = 900, N = {
  r: "235S 30, 295L 30, 425O -9, 600S 3, 790G 0",
  tien: "235S -3.2, 295L -3.2, 420O 7.8, 485L 7.8, 700G -.7, 850G 0",
  m: "235S 6, 295L 6, 405S -16, 580S 7, 780G 0",
  c: "115S 18, 235S -4, 295L -4, 360S -26, 475S 11, 605S -5, 760G 0",
};
export default {
  y: "Như nắp chai vặn lò xo: hai góc ấn vào giữa, cùng xoay quanh tâm cho thật căng, khựng một nhịp rồi nắp bật xoay ngược lại và nổ bung, hai góc bắn hẳn ra ngoài khung rồi trôi về",
  spec: spec(DUR, { ...vanNap("t", TREN, N, DUR), ...vanNap("d", DUOI, N, DUR) }, { tron: true }),
  ve: goc.ve,
};
