import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { boGoc } from "./merge-2.mjs";
import { giuNac, tenNe } from "./open-external.mjs";
// ===== Cửa sổ là cái lều vải: mũi tên chui từ dưới lên, đội thanh đầu và nóc vồng theo =====
// v: thanh đầu vồng lên (âm là võng xuống), m: hai mép đáy vươn vào (âm là dạt ra). Mỗi dáng một đường liền.
const T = { chop: [12, 11.6667], canh: [[8.6667, 15], [15.3333, 15]], duoi: [12, 23] }, NOC = 0.86, B = 2.6667, TRAI = 2.3333;
/** Hai mái dốc bao nhiêu (tang của góc) để đỉnh đã bo tròn cao đúng v; đỉnh bo bán kính BO, đi vào mỗi mái BO lần độ dốc; võng xuống thì bo to hơn cho mềm. */
const BO_ = (v) => (v < 0 ? 24 : 12), doc_ = (v) => { const BO = BO_(v); let a = 0, b = v < 0 ? 0.35 : 1.2; for (let i = 0; i < 40; i++) { const k = (a + b) / 2; if ((12 - TRAI) * k - BO * (Math.hypot(1, k) - 1) < Math.abs(v)) a = k; else b = k; } return Math.sign(v) * a; };
/** Ba đỉnh của đường mái: chân trái ở cao độ y, đỉnh, chân phải; n: cả đường nở ra ngoài n. */
const mai = (y, v, n = 0) => { const k = doc_(v), x = TRAI - n, z = y - n * Math.hypot(1, k) + n * k; return [[x, z], [12, z - (12 - x) * k], [24 - x, z]]; }, bo = (v) => BO_(v) * Math.abs(doc_(v));
const khung = ([v, m]) => boGoc([[8 + m, 19], [TRAI, 19], ...mai(3.6667, NOC * v), [24 - TRAI, 19], [16 - m, 19]], [B, B, bo(NOC * v), B, B]);
const thanh = ([v]) => boGoc(mai(8.3333, v), [bo(v)]), dauKin = (n, y, v, w) => { const [a, b, c] = mai(y, w); return boGoc([...mai(3.6667, NOC * v, n), [c[0] + n, y], b, [a[0] - n, y]], [B + n, bo(NOC * v), B + n, 0, bo(w), 0], 99, true); }, dau = ([v]) => dauKin(0, 8.3333, v, v);
// Fill Duo: mép dưới của dải đầu ở 8, cách mũi tên xa hơn các style kia 1,33 nên vồng ít hơn chừng ấy để mũi vẫn chạm.
const dauDuo = (duo) => ([v]) => dauKin(1, 8, v, v > 0 ? duo * v : v), tam = ([v]) => boGoc([...mai(3.6667, NOC * v, 1), [24 - TRAI + 1, 20], [TRAI - 1, 20]], [B + 1, bo(NOC * v), B + 1, B + 1, B + 1], 99, true);
/** moc: v, m; ten: mốc mũi tên. */
export const doiLeu = (dur, { v, m, nac = 0.26, duo = 0.56 }, ten) => {
  const V = doc("tx", v, dur), M = doc("tx", m, dur), P = dangNe(dur, "k", giuNac(dur, (t) => [V(t), M(t)], [nac, 0.65]), [0.01, 0.01]), D = dangNe(dur, "d", giuNac(dur, (t) => [V(t)], [nac]), [0.01]);
  const K = tenNe(dur, T, ten, [{ P: D, ve: thanh }, { P: D, ve: dauDuo(duo), day: 0, loc: ([, y]) => y < 9.5 }]);
  const vien = lopDang(P, khung, "net") + lopDang(D, thanh, "net");
  return {
    spec: spec(dur, { ...P.bp, ...D.bp, ...nhe(K.bp) }, { tron: true }),
    ve: noi({ outline: vien + veTen(T, 2), "outline-duo": mo(0.3, lopDang(D, dau, "mang", 2)) + vien + veTen(T, 1), fill: lopDang(P, khung, "net") + lopDang(D, dau, "dac") + veTen(T, 2), "fill-duo": mo(0.4, lopDang(D, tam, "mang", 2)) + lopDang(D, dauDuo(duo), "mang") + veTen(T, 1) }, T),
  };
};
export default {
  y: "Cửa sổ như cái lều vải: mũi tên thụt xuống nấp dưới đáy, hai mép đáy dạt ra nhường đường, rồi nó chui vọt lên đội thanh đầu và cả nóc vồng cao lên, hai mép đáy khép lại dưới đuôi, rồi vải căng phắt lại vỗ mũi tên tụt xuống, thanh đầu võng một nhịp rồi phẳng",
  ...doiLeu(920, { v: "300L 0, 400O 2.9, 470L 2.9, 566.7F -1, 625O -1.3, 770S 0", m: "75S -2.3, 285L -2.3, 375O 1.5, 470L 1.5, 566.7F -1.95, 680L -1.95, 790G 0" }, {
    mui: "175S -5, 210L -5, 300F .93, 400O 3.73, 470L 3.73, 566.7F -.07, 645O -2, 830S 0", duoi: "1L .15, 70S .25, 210L .25, 315F 3.6, 420O 5.6, 465L 5.6, 575S .25, 830L .25, 919G .15", cup: "60S 0, 165S 10, 225L 10, 300F 4, 390O -5, 470L -5, 600S 0",
  }),
};
