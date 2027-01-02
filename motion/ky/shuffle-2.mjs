import { mang, mo, net, spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
// ===== shuffle-2: hai sợi dây cong bắt chéo, đường dưới là hình soi gương của đường trên qua y = 12. Dây lệch khỏi chỗ nghỉ theo pháp tuyến, mỗi khung hình hiện một nấc vẽ sẵn (cả hai dây) nên nét luôn dày 2. =====
const so = (n) => +n.toFixed(1), N = 120, MAU = 300, GOC = [[2.3333, 17.6667], [14.7226, 17.6667], [6.6666, 7], [19, 7]], DAI = 2.6667;
/** Đường trên lúc nghỉ, chia đều theo độ dài: [x, y, hướng]. */
const NEN = (() => {
  const P = Array.from({ length: MAU + 1 }, (_, i) => { const t = i / MAU, u = 1 - t, b = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3]; return [0, 1].map((k) => b.reduce((s, x, j) => s + x * GOC[j][k], 0)); });
  for (let i = 1; i <= 40; i++) P.push([19 + (DAI * i) / 40, 7]);
  const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const Q = Array.from({ length: N + 1 }, (_, k) => { const s = (S.at(-1) * k) / N; let i = S.findIndex((x) => x >= s - 1e-9); if (!i) i = 1; const f = (s - S[i - 1]) / (S[i] - S[i - 1]); return [0, 1].map((j) => P[i - 1][j] + (P[i][j] - P[i - 1][j]) * f); });
  return Q.map((p, k) => { const a = Q[Math.max(0, k - 1)], b = Q[Math.min(N, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [...p, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
})();
const RONG = 0.36, chuong = (x) => (Math.abs(x) < 1 ? (1 + Math.cos(Math.PI * x)) / 2 : 0), MANH = 6, GHIM = 0.6; // GHIM: sóng tới mũi thì thấp đi bấy nhiêu, để mũi chỉ vểnh chứ không quay hướng
/** Dáng dây [sóng ở đâu, sóng cao, đuôi vẩy, cả dây võng thẳng lên]: dương là về phía trên (với đường trên). */
const day = ([c, a, v, w]) => NEN.map(([x, y, ux, uy], k) => { const s = k / N, o = a * (1 - GHIM * chuong((1 - s) / 0.35)) * chuong((s - c) / RONG) + v * chuong(s / 0.4); return [x + uy * o, y - ux * o - w * Math.sin(Math.PI * s) ** 1.6]; });
const guong = (P) => P.map(([x, y]) => [x, 24 - y]);
const viet = (P, a, b, m, canh) => {
  const d = (i) => { const p = P[Math.max(0, i - 1)], q = P[Math.min(N, i + 1)], k = Math.min(N, i + 1) - Math.max(0, i - 1); return [(q[0] - p[0]) / k, (q[1] - p[1]) / k]; }, s = (V) => V.map((x) => `${so(x)}`.replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
  let q = P[a].map(so), ra = `M${s(q)}`, i = a;
  for (let k = 1; k <= m; k++) { const j = Math.round(a + ((b - a) * k) / m), f = (j - i) / 3, u = d(i), v = d(j), W = [[P[i][0] + u[0] * f, P[i][1] + u[1] * f], [P[j][0] - v[0] * f, P[j][1] - v[1] * f], P[j]].map((p) => p.map(so)); ra += "c" + s(W.flatMap(([x, y]) => [x - q[0], y - q[1]])); q = W[2]; i = j; }
  if (canh) { const u = d(N), g = Math.atan2(u[1], u[0]) + canh * (Math.PI * 3) / 4; ra += "l" + s([Math.cos(g) * -5.1855 * -1, Math.sin(g) * 5.1855]); }
  return ra;
};
const cach = (p, D) => Math.min(...D.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1])));
const A0 = day([0, 0, 0, 0]), B0 = guong(A0), HO = [[8.429, 8], [13.3333, 15.6413]].map((p) => cach(p, A0));
const tren = (k) => viet(day(k.slice(0, 4)), 0, N, MANH, -1);
/** Đường dưới hở ra đúng chỗ đường trên đi qua. an: nửa trái chui dưới nét đậm (Fill Duo). */
const duoi = (k, an) => {
  const A = day(k.slice(0, 4)), B = guong(day(k.slice(4))), C = B.map((p) => cach(p, A)), x = C.indexOf(Math.min(...C)); let i = x, j = x;
  while (i > 0 && C[i] < (an ? 0.5 : HO[0])) i--; while (j < N && C[j] < HO[1]) j++;
  return viet(B, 0, i, 2) + viet(B, j, N, 3, 1);
};
/** a, b: { song: sóng ở đâu (0 đuôi, 1 mũi), cao, vay, vong } của từng dây; ca: kênh của cả hình. */
export const nhayDay = (dur, { a, b, ca }, sai = 0.5, yen = 0.16) => {
  const F = [a, b].flatMap((m) => ["song", "cao", "vay", "vong"].map((k) => (m[k] ? doc("tx", m[k], dur) : () => 0))), nho = new Map(), D = (k) => { const s = k.join(); if (!nho.has(s)) nho.set(s, [day(k.slice(0, 4)), day(k.slice(4))].map((P) => P.filter((_, i) => i % 6 === 0))); return nho.get(s); };
  const Z = gomNac(dur, (t) => F.map((f) => f(t)), F.map((f) => f(0)), (p, q) => { const x = D(p), y = D(q); return Math.max(...x.flatMap((P, h) => P.map((v, i) => Math.hypot(v[0] - y[h][i][0], v[1] - y[h][i][1])))) / 1.35; }, "n", sai, yen);
  return { nac: Z.nac, spec: spec(dur, { ca: gon({ o: "12 12", ...ca }), ...Object.fromEntries(Object.entries(Z.parts).map(([k, p]) => [k, { ...p, up: "ca" }])) }, { tron: true }) };
};
const NA = "M2.3333 17.6667c12.3893 0 4.3333-10.6667 16.6667-10.6667h2.6667l-3.6667-3.6667", NB = ["M13.3333 15.6413c1.176.8267 2.9133 1.3587 5.6667 1.3587h2.6667l-3.6667 3.6667", "M2.3333 6.3333c3.096 0 4.916.6667 6.096 1.6667"];
const TO = {
  a: "M19 8h2.6667c.552 0 1-.448 1-1 0-.276-.112-.5267-.2933-.7067l-3.6667-3.6667c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.96 1.96h-.252c-6.8347 0-8.1107 3.1613-9.236 5.9493-1.064 2.636-1.904 4.7173-7.4307 4.7173-.552 0-1 .448-1 1s.448 1 1 1c6.876 0 8.156-3.1707 9.2853-5.968 1.0587-2.6253 1.896-4.6987 7.3813-4.6987Z",
  b: ["M21.6667 16h-2.6667c-2.3 0-3.9667-.3853-5.092-1.176-.4493-.316-1.076-.2107-1.3933.244-.3173.452-.208 1.076.244 1.3933 1.4733 1.036 3.516 1.54 6.2413 1.54h.252l-1.96 1.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.6667-3.6667c.1813-.1813.2933-.4307.2933-.7067 0-.552-.448-1-1-1Z", "M2.3333 7.3333c2.532 0 4.3147.468 5.4493 1.4293.188.16.4173.2373.6453.2373.284 0 .5653-.12.764-.3533.3573-.4213.3053-1.0533-.116-1.4093-1.512-1.28-3.7173-1.9027-6.7427-1.9027-.552 0-1 .448-1 1s.448 1 1 1Z"],
  duo: "M10.2748 13.2591 11.3861 10.7305C10.2909 8.0898 8.746 5.332 2.3333 5.332 1.7813 5.332 1.3333 5.7799 1.3333 6.332 1.3333 6.8842 1.7813 7.332 2.3333 7.332 7.86 7.332 8.7 9.4133 9.764 12.0495 9.9251 12.4485 10.0916 12.8549 10.2748 13.2591Z",
};
export const veNhay = (nac) => {
  const yb = (c) => NB.map((d) => net("ny", d, c)).join(""), na = netNac(nac, "n", tren);
  return {
    outline: yb(2) + netNac(nac, "n", (k) => duoi(k), 2) + net("ny", NA) + na, "outline-duo": yb(1) + net("ny", NA) + netNac(nac, "n", (k) => duoi(k) + tren(k)),
    fill: TO.b.map((d) => mang("ny", d, 2)).join("") + netNac(nac, "n", (k) => duoi(k), 2) + mang("ny", TO.a) + na, "fill-duo": mo(0.4, mang("ny", TO.duo, 2), mang("ny", TO.b[0], 2), netNac(nac, "n", (k) => duoi(k, 1), 2)) + mang("ny", TO.a) + na,
  };
};
const DUR = 800, song = { song: "0L -.36, 83.333L -.36, 616.667S 1.36", cao: "0L 2.8, 766.667L 2.8" }, B = nhayDay(DUR, { a: song, b: song, ca: { tx: "116.667S -.9, 150L -.9, 433.333S .9, 483.333L .9, 633.333S -.3, 766.667S 0" } }, 0.6);
export default {
  y: "Hai sợi dây bị vẩy ở đuôi: trên mỗi dây một gợn sóng chạy từ đuôi qua chỗ bắt chéo tới mũi, hai gợn lướt qua nhau ở giữa, tới đầu thì mũi bị hất vểnh ra ngoài rồi dây phẳng lại",
  spec: B.spec, ve: veNhay(B.nac),
};
