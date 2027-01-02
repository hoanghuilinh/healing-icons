import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// ===== Dùng chung cho scale-from-* loại một vạch góc: ô góc và khung, viết một lần cho mọi góc neo =====
// Toạ độ [u, v] tính từ góc neo vào trong: [0, 0] góc neo, ô nghỉ tới 7,3333, khung tới 16,6667 (đường giữa nét).
const O = 7.3333, KH = 16.6667, di = ([x, y], [X, Y], l) => { const k = l / Math.hypot(X - x, Y - y); return [x + (X - x) * k, y + (Y - y) * k]; };
/** neo: "tren trai", "tren phai", "duoi phai", "duoi trai". Trả { o(a, v, b, no, them, r0), khung(B, C, D, no) }, mọi điểm theo [u, v]. */
export const gocNeo = (neo) => {
  const X = neo.includes("phai") ? [20.3333, -1] : [3.6667, 1], Y = neo.includes("duoi") ? [20.3333, -1] : [3.6667, 1], chieu = X[1] * Y[1] > 0, p = ([u, v]) => `${gon(X[0] + X[1] * u)} ${gon(Y[0] + Y[1] * v)}`;
  // Góc bo ở đỉnh v, tiếp tuyến cách đỉnh r; góc gần phẳng thì dùng đường cong bậc hai cho êm. quay: chiều cung theo thứ tự a, v, b.
  const bo = (a, v, b, r, quay) => { const P = di(v, a, r), Q = di(v, b, r), c = ((P[0] - v[0]) * (Q[0] - v[0]) + (P[1] - v[1]) * (Q[1] - v[1])) / r / r, g = Math.acos(Math.max(-1, Math.min(1, c))); if (g > 2.5) return `L${p(P)}Q${p(v)} ${p(Q)}`; const R = gon(r * Math.tan(g / 2)); return `L${p(P)}A${R} ${R} 0 0 ${quay === chieu ? 1 : 0} ${p(Q)}`; };
  return {
    /** Ô: a chân trên trục v, d đỉnh, b chân trên trục u. no 1: mép ngoài nét; lui: nới qua viền khung; r0: góc bo ở góc neo, có thì khép kín. */
    o: (a, d, b, { no = 0, lui = 0, r0 = 0 } = {}) => { const A = [-lui, O + a + no], D = [O + d[0] + no, O + d[1] + no], B = [O + b + no, -lui]; return `M${p(A)}${bo(A, D, B, 1.3333 + no, false)}L${p(B)}${r0 ? `${`L${p([r0 - lui, -lui])}`}A${gon(r0)} ${gon(r0)} 0 0 ${chieu ? 0 : 1} ${p([-lui, r0 - lui])}Z` : ""}`; },
    /** Khung: ba góc B (trục u), C (góc đối), D (trục v) nới ra bao nhiêu. */
    khung: (B, C, D, no = 0) => { const r = 2.6667 + no, a = [-no, -no], b = [KH + B[0] + no, B[1] - no], c = [KH + C[0] + no, KH + C[1] + no], d = [D[0] - no, KH + D[1] + no]; return `M${p(di(a, b, r))}${bo(a, b, c, r, true)}${bo(b, c, d, r, true)}${bo(c, d, a, r, true)}${bo(d, a, b, r, true)}Z`; },
  };
};
/** A, B: dãy dáng ô, khung (dangNe); o(dáng, tuỳ chọn), k(dáng, no): đường vẽ. */
export const veGocNeo = (A, B, o, k) => ({
  outline: lopGon(A, (v) => o(v), "net", 2) + lopGon(B, (v) => k(v), "net"),
  "outline-duo": mo(0.3, lopGon(A, (v) => o(v, { r0: 2.6667 }), "mang", 2)) + lopGon(A, (v) => o(v), "net") + lopGon(B, (v) => k(v), "net"),
  fill: lopGon(A, (v) => o(v, { no: 1, r0: 2.6667 }), "mang", 2) + lopGon(B, (v) => k(v), "net"),
  "fill-duo": mo(0.4, lopGon(B, (v) => k(v, 1), "mang", 2)) + lopGon(A, (v) => o(v, { no: 1, lui: 1, r0: 3.6667 }), "mang"),
});
/** Cạnh ô nới tới n thì khung bị đẩy ra bấy nhiêu (khe giữa hai nét giữ 1,2, để ở 16 px còn thấy). */
export const DAY = 6.1;
/** Ô và khung luôn là chữ nhật. rong, cao: mốc ô nới theo ngang, theo dọc; kNgang, kDoc: mốc hai cạnh xa của khung, ô đẩy tới đâu thì khung ra ít nhất tới đó. */
export const keoGoc = (dur, neo, { rong, cao = rong, kNgang, kDoc = kNgang, nac = [0.35, 0.3] }) => {
  const G = gocNeo(neo), [w, h, l, d] = [rong, cao, kNgang, kDoc].map((m) => doc("tx", m, dur));
  const A = dangNe(dur, "o", (t) => [w(t), h(t)], [nac[0], nac[0]]), B = dangNe(dur, "k", (t) => [Math.max(l(t), w(t) - DAY), Math.max(d(t), h(t) - DAY)], [nac[1], nac[1]]);
  return { spec: spec(dur, { ...A.bp, ...B.bp }, { tron: true }), ve: veGocNeo(A, B, ([x, y], t) => G.o(y, [x, y], x, t), ([x, y], no) => G.khung([x, 0], [x, y], [0, y], no)) };
};
export default {
  y: "Kéo góc cửa sổ: ô ở góc dưới phải co lại một chút, rồi góc đỉnh bị kéo chéo lên trái từng nấc, nấc một, nấc hai, khựng lại, nấc ba mạnh nhất húc hai cạnh xa của khung nới ra theo, rồi tuột tay, ô bật về góc, khung sập theo sau",
  ...keoGoc(940, "duoi phai", {
    rong: "115S -1.3, 135L -1.3, 225G 2.3, 295L 2.3, 375G 4.9, 445L 4.9, 560G 8.4, 645L 8.4, 775S -.7, 880S 0",
    kNgang: "559L 0, 560L 2.3, 665L 2.3, 800S -.4, 890S 0",
  }),
};
