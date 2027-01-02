import { spec, doc, tach, ghi } from "./_td.mjs";
import goc from "../ky/hand-wave.mjs";
const DUR = 1100, TRE = 34, RAD = Math.PI / 180, C = Math.SQRT1_2;
// Cả cánh tay đưa ngang, lòng bàn tay xoay quanh cổ tay cùng chiều. Ngón mềm đi trễ TRE ms: xô dọc trục bàn tay như bản trong khung.
const goct = doc("r", "150S -12, 360S 32, 590S -14, 800S 16, 1020S 0", DUR), g = (t) => goct(Math.max(0, t));
const dang = (t) => { const A = g(t) * RAD, h = Math.tan((g(t - TRE) - g(t)) * RAD) / 2, c = Math.cos(A), s = Math.sin(A), m = [1 - h, h, -h, 1 + h]; return tach(c * m[0] - s * m[1], s * m[0] + c * m[1], c * m[2] - s * m[3], s * m[2] + c * m[3]); };
const k = (x) => ghi((t) => dang(t)[x], DUR);
export default {
  y: "Cả cánh tay vung rộng sang phải rồi sang trái, bàn tay ló ra khỏi khung cả hai bên, ngón tay mềm quật theo sau, lượt cuối nhỏ dần rồi yên",
  spec: spec(DUR, {
    root: { o: "12 12", tx: "150S -1.4, 360S 1.2, 590S -4.2, 800S 1.6, 1020S 0", ty: "150S .3, 260S -.8, 360S .6, 475S -1, 590S .6, 695S -.4, 800S .2, 1020S 0" },
    tay: { o: "15.3333 16.6667", r: k("r"), k: k("k"), sx: k("sx"), sy: k("sy") },
  }),
  ve: goc.ve,
};
