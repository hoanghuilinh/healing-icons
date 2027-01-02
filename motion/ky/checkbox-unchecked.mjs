import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Ô mềm như cái gối: bốn cạnh lõm, phồng riêng, nét luôn dày 2 =====
// goi(dur, { tren, duoi, hong, vai }, kenh): mốc theo số khung 60 Hz.
//   tren, duoi: giữa nóc, giữa đáy dời xuống bao nhiêu (nóc dương là lõm, đáy âm là lõm); hong: mỗi hông phình ra; vai: hai góc trên tụt xuống (góc toè ra theo một phần ba).
//   kenh: kênh liên tục của cả ô (tx, ty, r, o). sai, yen: độ lệch cho phép của nấc lúc chạy, lúc gần đứng yên (to hơn thì nhẹ dữ liệu hơn).
const s2 = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1."), noi = (...V) => V.map(s2).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
const A = 3.6667, B = 20.3333, K = 2.6667, C = 1.1939;
export const GOC = "M17.6667 3.6667H6.3333C4.8606 3.6667 3.6667 4.8606 3.6667 6.3333V17.6667C3.6667 19.1395 4.8606 20.3333 6.3333 20.3333H17.6667C19.1395 20.3333 20.3333 19.1395 20.3333 17.6667V6.3333C20.3333 4.8606 19.1395 3.6667 17.6667 3.6667Z";
/** Mỗi cạnh là một cung võng giữa hai đỉnh, góc bo nối theo đúng hướng cạnh nên không gồ. */
export const hinhGoi = ([t, d, h, v]) => {
  const D = [[A - v / 3, A + v], [B + v / 3, A + v], [B, B], [A, B]], N = [[0, t - v], [h, 0], [0, d], [-h, 0]], U = K / (B - A), ket = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
  const canh = D.map((p, i) => {
    const q = D[(i + 1) % 4], c = p.map((x, j) => (x + q[j]) / 2 + 2 * N[i][j]), hoa = (a, b) => ket(ket(p, c, a), ket(c, q, a), b);
    return { a: hoa(U, U), c: hoa(U, 1 - U), b: hoa(1 - U, 1 - U) };
  });
  const vuon = (p, q, l) => { const w = Math.hypot(q[0] - p[0], q[1] - p[1]); return p.map((x, i) => x + ((x - q[i]) * l) / w); };
  return `M${noi(...canh[0].a)}` + canh.map((e, i) => { const s = canh[(i + 1) % 4], l = (Math.hypot(s.a[0] - e.b[0], s.a[1] - e.b[1]) * (K - C)) / (K * Math.SQRT2); return `Q${noi(...e.c, ...e.b)}C${noi(...vuon(e.b, e.c, l), ...vuon(s.a, s.c, l), ...s.a)}`; }).join("") + "Z";
};
export const goi = (dur, k, kenh, sai = 0.27, yen = 0.1) => {
  const F = ["tren", "duoi", "hong", "vai"].map((n) => (k[n] ? doc("tx", k60(k[n]), dur) : () => 0));
  const Z = gomNac(dur, (t) => F.map((f) => f(t)), [0, 0, 0, 0], (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]))), "n", sai, yen), up = kenh ? "goi" : undefined;
  const bp = Object.fromEntries(Object.entries(Z.parts).map(([n, p]) => [n, gon({ ...p, up })]));
  const lop = (m, c) => m("ny", GOC, c) + m("x", "", c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + Z.nac.map((v, i) => `<path data-part="n${i}" d="${hinhGoi(v)}" ${AN}/>`).join("") + "</g>";
  const vien = lop(net, 1);
  return { spec: spec(dur, { ...bp, ...(kenh ? { goi: Object.fromEntries(Object.entries(kenh).map(([n, m]) => [n, n === "o" ? m : k60(m)])) } : {}) }, { tron: true }), nac: Z.nac, ve: { outline: vien, "outline-duo": mo(0.3, lop(mang, 2)) + vien, fill: vien, "fill-duo": vien } };
};
export default {
  y: "Ô trống mềm như cái gối: nóc bị ấn lõm sâu xuống, hai hông phình ra, buông tay thì nóc bật vồng lên quá đà làm hông thót lại, rồi phẳng về",
  ...goi(900, {
    tren: "4S -.5, 17S 5.2, 21L 5.2, 29O -1.7, 39S .8, 48S -.2, 53S 0", vai: "4S 0, 17S 1.2, 21L 1.2, 27O 0", hong: "4S -.2, 17S 1.6, 21L 1.6, 29O -1, 39S .5, 48S -.1, 53S 0", duoi: "22L 0, 30O -.5, 40S 0",
  }),
};
