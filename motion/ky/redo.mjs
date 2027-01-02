import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { nacTheo, netNac } from "./redo-2.mjs";
import { gomNac } from "./rect-login.mjs";
// ===== Mũi tên vòm là con cá heo: thân là một đoạn của vòm, mũi dính ở đầu thân và luôn xoay theo chiều bơi. Thân vẽ sẵn theo nấc nên nét luôn dày 2. =====
const so = (n, k = 2) => +n.toFixed(k), RAD = 180 / Math.PI, DAY = 15, GOC = [21, 15];
const V1 = [[2.3333, 14.9999], [3.5956, 11.1299], [7.1666, 8.3334], [11.3333, 8.3334]], V2 = [[11.3333, 8.3334], [15.3412, 8.3334], [18.6058, 10.8874], [20.0102, 14.4917]];
const giua = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
const cat = ([a, b, c, d], u, v) => {
  const sau = ([p, q, r, s], k) => { const x = giua(p, q, k), y = giua(q, r, k), z = giua(r, s, k), m = giua(x, y, k), n = giua(y, z, k); return [giua(m, n, k), n, z, s]; }, lat = (P) => [...P].reverse();
  const P = u > 0 ? sau([a, b, c, d], u) : [a, b, c, d], k = (v - u) / (1 - u); return k < 1 ? lat(sau(lat(P), 1 - k)) : P;
};
/** Thân từ chỗ `duoi` tới chỗ `mui` (0 là đầu trái, 1 là đỉnh vòm, 2 là đầu phải), vòm cao thêm `cao`, đầu phải chúi thêm `roi`. Trả các đoạn cong, điểm đầu và hướng (độ). */
export const than = ([duoi, mui, cao, roi]) => {
  const X = ([x, y]) => [x, DAY - (DAY - y) * (1 + cao / 6.6666)], R = (P) => P.map((p, i) => { const [x, y] = X(p); return [x, y + roi * [0, 0, 0.75, 1][i]]; }), ra = [];
  if (duoi < 0.999) ra.push(cat(V1.map(X), duoi, Math.min(1, mui)));
  if (mui > 1.001) ra.push(cat(R(V2), Math.max(0, duoi - 1), mui - 1));
  const [, , c, d] = ra.at(-1); return { ra, e: d, g: Math.atan2(d[1] - c[1], d[0] - c[0]) * RAD };
};
const s2 = (V) => V.map((x) => `${so(x)}`.replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
// Ghi một số lẻ cho nhẹ, sai số không dồn vì mỗi điểm tính từ chỗ đã làm tròn.
const duong = (k) => { const { ra } = than(k); let q = ra[0][0].map((x) => so(x, 1)); return `M${s2(q)}` + ra.map(([, ...D]) => { const o = s2(D.flatMap(([x, y]) => [so(x, 1) - q[0], so(y, 1) - q[1]])); q = D.at(-1).map((x) => so(x, 1)); return "c" + o; }).join(""); };
const NGHI = than([0, 2, 0, 0]), LX = GOC[0] - NGHI.e[0], LY = GOC[1] - NGHI.e[1];
/** Mốc (mặc định 0): duoi, mui: chỗ của đuôi và mũi, mui viết lệch so với 2 (âm là lùi về trái); cao, roi; lac: đầu mũi gật thêm (độ); canh: hai cánh ngắn đi (0 đến 1); root. */
export const vomNhay = (dur, { duoi, mui, cao, roi, lac, canh, root }, sai = 0.25) => {
  const f = [duoi, mui, cao, roi].map((m, i) => { const g = m ? doc("tx", m, dur) : () => 0; return i === 1 ? (t) => 2 + g(t) : g; }), K = lac ? doc("tx", lac, dur) : () => 0, nut = nutCua(duoi, mui, cao, roi, lac);
  // Một phần mười vòm dài chừng một đơn vị nên duoi, mui nhân 10 khi so dáng.
  const DV = [10, 10, 1, 1], G = gomNac(dur, f.map((g, i) => (t) => (g(t) - (i === 1 ? 2 : 0)) * DV[i]), sai), N = nacTheo(dur, G.chon, "n"), nac = N.nac.map((m) => G.N[+m].map((x, i) => x / DV[i] + (i === 1 ? 2 : 0)));
  let truoc = 0; const nho = new Map(), D = (t) => { if (!nho.has(t)) { const { e, g } = than(f.map((h) => h(t))); let r = g - NGHI.g; while (r - truoc > 180) r -= 360; while (r - truoc < -180) r += 360; truoc = r; r += K(t); const c = Math.cos(r / RAD), s = Math.sin(r / RAD); nho.set(t, [e[0] + LX * c - LY * s - GOC[0], e[1] + LX * s + LY * c - GOC[1], r]); } return nho.get(t); };
  const o = GOC.join(" "), k = (i, sa, le) => gonMoc((t) => D(t)[i], dur, sa, nut, 0, le);
  const dau = { o, tx: k(0, 0.03, 2), ty: k(1, 0.03, 2), r: k(2, 0.5, 1) };
  // Đầu mũi: lúc cánh ngắn đi thì hai cánh là hai nét riêng cùng rút về đỉnh mũi.
  return { nac, spec: spec(dur, { ...(root ? { root } : {}), ...N.parts, dau: gon({ ...dau, ...(canh ? { op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } : {}) }), ...(canh ? { canh: gon({ ...dau, d: canh, op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` }) } : {}) }, { tron: true }) };
};
const CUNG = "m2.3333 14.9999c1.2623-3.87 4.8333-6.6665 9-6.6665 4.0079 0 7.2725 2.554 8.6769 6.1583", MUI = "M21 9 21 15 15 15";
const TC = "m2.3333 16c-.1028 0-.2071-.0156-.3099-.0495-.5248-.1712-.8125-.7357-.6407-1.2604 1.4336-4.4004 5.4336-7.3568 9.9505-7.3568 4.2279 0 8 2.6673 9.6093 6.7949.2005.5149-.0547 1.0944-.5691 1.2949-.5143.2031-1.0937-.0528-1.2956-.5684-1.3268-3.4056-4.2943-5.5215-7.7448-5.5215-3.6497 0-6.8841 2.4017-8.0495 5.9765-.138.4219-.5287.6901-.9505.6901Z", TM = "m21 16h-6c-.5521 0-1-.4479-1-1s.4479-1 1-1h5v-5c0-.5521.4479-1 1-1s1 .4479 1 1v6c0 .5521-.4479 1-1 1Z";
export const veVom = (nac) => {
  const canh = net("canh", "M21 15V9", 1, AN) + net("canh", "M21 15H15", 1, AN), nacVe = (c) => netNac(nac, "n", duong, c);
  return {
    outline: net("ny", CUNG, 2) + nacVe(2) + net("dau", MUI) + canh, "outline-duo": net("ny", CUNG) + nacVe(1) + net("dau", MUI) + canh,
    fill: mang("ny", TC, 2) + nacVe(2) + mang("dau", TM) + canh, "fill-duo": mo(0.4, mang("ny", TC, 2), nacVe(2)) + mang("dau", TM) + canh,
  };
};
// ===== redo =====
const DUR = 950, B = vomNhay(DUR, {
  mui: "183.333S -1.34, 216.667L -1.34, 466.667S 0", cao: "183.333S -1.6, 216.667L -1.6, 333.333S 4.2, 483.333S -.6, 550S -2.4, 583.333L -2.4, 716.667S 1.1, 833.333S 0", roi: "400L 0, 516.667S 3, 566.667L 3, 716.667S -1, 850S 0",
  lac: "183.333S 8, 216.667L 8, 333.333S 0, 483.333S 6, 700S -4, 850S 0", canh: "150S .25, 383.333L .25, 516.667S 0",
});
export default {
  y: "Cá heo phóng qua vòm: cung rút hết về đầu trái thụp xuống lấy đà, rồi mũi phóng vọt lên kéo vòm nhô cao, lượn qua đỉnh và cắm đầu xuống bên phải quá chỗ nghỉ, vòm bẹp xuống khi đáp rồi nẩy lên, mũi ngóc về chỗ",
  spec: B.spec, ve: veVom(B.nac),
};
