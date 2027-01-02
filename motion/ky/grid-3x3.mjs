import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { itDang, nenDuong } from "./grid-layout-9.mjs";
// Mặt vợt: bốn dây, mỗi dây một đường cong bậc ba giữ nét dày 2, vẽ sẵn theo nấc. Một dáng gồm [toe, u, w]: toe là bốn dây cong toả khỏi tâm (âm là thóp vào),
// u là hai dây dọc cùng võng ngang (dương sang phải), w là hai dây ngang cùng võng dọc (dương xuống).
const s = (n) => +n.toFixed(2), A = 8.3333, B = 15.6667, D = 3, C = 21;
/** Một dây: p0 là chỗ hai đầu, p1 là chỗ giữa dây, co: hai đầu rút vào. */
const day = (p0, p1, co, doc_) => { const q = s(p0 + (p1 - p0) / 0.75), a = s(D + co), b = s(C - co), M = (p, t) => (doc_ ? `${s(p)} ${t}` : `${t} ${s(p)}`); return p0 === p1 ? `M${M(p0, a)}L${M(p0, b)}` : `M${M(p0, a)}C${M(q, 10)} ${M(q, 14)} ${M(p0, b)}`; };
const cho = (toe, chung) => [[A, A - toe + chung], [B, B + toe + chung]], rut = (toe, chung) => 0.2 * Math.abs(toe) + 0.2 * Math.abs(chung);
const hai = (toe, chung, d) => nenDuong(cho(toe, chung).map(([p, q]) => day(p, q, rut(toe, chung), d)).join("")), doc2 = ([t, u]) => hai(t, u, true), ngang2 = ([t, , w]) => hai(t, w, false);
/** Ruột ô giữa: bốn góc là giao điểm bốn dây, bốn cạnh cong theo dây. */
const ruot = ([t, u, w]) => {
  const X = cho(t, u), Y = cho(t, w), cong = ([p, q], v) => { const k = (v - D) / (C - D), h = Math.min(k, 1 - k) * 2; return p + (q - p) * h * (2 - h); };
  const g = (i, j) => { let x = X[i][0], y = Y[j][0]; for (let n = 0; n < 12; n++) { x = cong(X[i], y); y = cong(Y[j], x); } return [x, y]; }, a = g(0, 0), b = g(1, 0), c = g(1, 1), d = g(0, 1), v = (p) => p.map(s).join(" ");
  const canh = (p, m, q) => { const k = [(4 * m[0] - p[0] - q[0]) / 2, (4 * m[1] - p[1] - q[1]) / 2]; return `C${v([p[0] + (k[0] - p[0]) * 0.667, p[1] + (k[1] - p[1]) * 0.667])} ${v([q[0] + (k[0] - q[0]) * 0.667, q[1] + (k[1] - q[1]) * 0.667])} ${v(q)}`; };
  const mx = (a[0] + b[0]) / 2, my = (a[1] + d[1]) / 2;
  return t || u || w ? nenDuong(`M${v(a)}${canh(a, [mx, Y[0][1]], b)}${canh(b, [X[1][1], my], c)}${canh(c, [mx, Y[1][1]], d)}${canh(d, [X[0][1], my], a)}Z`) : "M8.6667 8.6667H15.3333V15.3333H8.6667Z";
};
/** toe, u, w: ba dãy mốc của dáng dây; root: cả vợt. Mốc đếm bằng khung 60 Hz. */
export const matVot = (dur, { toe, u, w, root }) => {
  const F = [toe, u, w].map((m) => (m ? doc("tx", k60(m), dur) : () => 0)), P = dangNe(dur, "n", itDang(dur, (t) => F.map((f) => f(t)), 0.3, 0.1), [0.01, 0.01, 0.01]);
  const v = (c) => lopDang(P, doc2, "net", c), h = (c) => lopDang(P, ngang2, "net", c);
  return {
    spec: spec(dur, { root: Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" ? m : k60(m)])), ...P.bp }, { tron: true }),
    ve: { outline: h(2) + v(1), "outline-duo": mo(0.3, lopDang(P, ruot, "mang", 2)) + h(1) + v(1), fill: h(2) + v(1), "fill-duo": mo(0.4, h(2)) + v(1) },
  };
};
export default {
  y: "Mặt vợt: bốn dây thóp nhẹ vào, bóng vô hình nện trúng ô giữa làm bốn dây cong toả hết cỡ ra bốn phía, ghì một nhịp, rồi dây bật thóp ngược lại, cả vợt xoay lắc trong lúc dây rung nhỏ dần rồi căng thẳng",
  ...matVot(900, {
    toe: "6S -.8, 8L -.8, 11O 2.1, 15L 2.1, 19S -1.2, 21L -1.2, 25S 1.2, 29S -.9, 33S .6, 38S -.3, 44S 0",
    root: { o: "12 12", r: "8L 0, 11O -3, 15L -3, 20S 8, 27S -5, 34S 2, 42S 0" },
  }),
};
