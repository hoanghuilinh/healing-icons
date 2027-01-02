import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// Toạ độ [u, v] tính từ góc neo vào trong: [0, 0] góc neo, ô nghỉ tới 7,3333, khung tới 16,6667 (đường giữa nét).
const O = 7.3333, KH = 16.6667, di = ([x, y], [X, Y], l) => { const k = l / Math.hypot(X - x, Y - y); return [x + (X - x) * k, y + (Y - y) * k]; };
/** neo: "tren trai", "tren phai", "duoi phai", "duoi trai". Trả { o(a, v, b, no, them, r0), khung(B, C, D, no) }, mọi điểm theo [u, v]. */
export const gocNeo = (neo) => {
  const X = neo.includes("phai") ? [20.3333, -1] : [3.6667, 1], Y = neo.includes("duoi") ? [20.3333, -1] : [3.6667, 1], chieu = X[1] * Y[1] > 0, p = ([u, v]) => `${gon(X[0] + X[1] * u)} ${gon(Y[0] + Y[1] * v)}`;
  // Góc bo ở đỉnh v, tiếp tuyến cách đỉnh r; góc gần phẳng thì dùng đường cong bậc hai cho êm. quay: chiều cung theo thứ tự a, v, b.
  const bo = (a, v, b, r, quay) => { const P = di(v, a, r), Q = di(v, b, r), c = ((P[0] - v[0]) * (Q[0] - v[0]) + (P[1] - v[1]) * (Q[1] - v[1])) / r / r, g = Math.acos(Math.max(-1, Math.min(1, c))); if (g > 2.5) return `L${p(P)}Q${p(v)} ${p(Q)}`; const R = gon(r * Math.tan(g / 2)); return `L${p(P)}A${R} ${R} 0 0 ${quay === chieu ? 1 : 0} ${p(Q)}`; };
  return {
    /** Ô: a chân trên trục v, d đỉnh, b chân trên trục u. no 1: mép ngoài nét; lui: nới qua viền khung; r0: góc bo ở góc neo, có thì khép kín. */
    o: (a, d, b, { no = 0, lui = 0, r0 = 0 } = {}) => {
      const A = [0, O + a], D = [O + d[0], O + d[1]], B = [O + b, 0], dai = ([x, y], [X, Y]) => { const l = Math.hypot(X - x, Y - y); return [(X - x) / l, (Y - y) / l]; }, e = dai(A, D), f = dai(B, D), c = -(e[0] * f[0] + e[1] * f[1]), sin = e[0] * f[1] - e[1] * f[0], t = Math.abs(sin) > 0.02 ? (no * (1 - c)) / sin : 0;
      // Hai cạnh lùi ra no theo pháp tuyến; đỉnh là chỗ hai cạnh mới gặp nhau.
      const A2 = [-lui, A[1] + (no - lui * e[1]) / e[0]], B2 = [B[0] + (no - lui * f[0]) / f[1], -lui], D2 = [D[0] + e[0] * t - e[1] * no, D[1] + e[1] * t + e[0] * no];
      return `M${p(A2)}${bo(A2, D2, B2, 1.3333 + Math.max(0, t), false)}L${p(B2)}${r0 ? `L${p([r0 - lui, -lui])}A${gon(r0)} ${gon(r0)} 0 0 ${chieu ? 0 : 1} ${p([-lui, r0 - lui])}Z` : ""}`;
    },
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
/** Đỉnh ô nới tới n thì góc khung bị đẩy ra bấy nhiêu. */
const DAY = 5.9;
// Ô góc là tờ giấy gấp chéo: hai chân chạy trước dọc hai cạnh trong khi đỉnh còn bị gấp (mép chéo thẳng), rồi đỉnh lật ra. Dáng ô [đỉnh, chân]; dáng khung [góc đối, hai vai].
/** Làm tròn cả dáng cùng lúc: giữ dáng cũ tới khi có số lệch quá nấc thì lấy đúng giá trị thật của mọi số, nên các số không rung lệch nhau. Gần hình nghỉ nấc nhỏ dần (luỹ thừa 0,6). */
export const giuDang = (dur, f, nac) => {
  const F = 1000 / 60, g = (x) => Math.sign(x) * Math.abs(x) ** 0.6, M = [];
  for (let i = 0; i * F < dur + F; i++) { const v = f(i * F).map((x) => (Math.abs(x) < 0.03 ? 0 : x)), cu = M.at(-1); M.push(!cu || v.every((x, k) => Math.abs(x - f((i + 1) * F)[k]) < 0.004) || v.some((x, k) => Math.abs(g(x) - g(cu[k])) >= nac) ? v : cu); }
  return (t) => M[Math.round(t / F)];
};
export const moGap = (dur, { dinh, chan, goc, vai, nac = 0.25 }) => {
  const G = gocNeo("tren trai"), [n, f, d, u] = [dinh, chan, goc, vai].map((m) => doc("tx", m, dur));
  const A = dangNe(dur, "o", giuDang(dur, (t) => [n(t), f(t)], nac), [0.05, 0.05]), B = dangNe(dur, "k", giuDang(dur, (t) => [Math.max(d(t), n(t) - DAY), u(t)], nac), [0.05, 0.05]);
  return { spec: spec(dur, { ...A.bp, ...B.bp }, { tron: true }), ve: veGocNeo(A, B, ([x, c], t) => G.o(c, [x, x], c, t), ([x, c], no) => G.khung([c, 0], [x, x], [0, c], no)) };
};
export default {
  y: "Mở tờ giấy gấp chéo: góc ô ở góc trên trái gập vào trong, hai chân chạy xa dọc hai cạnh kéo mép gấp căng gần thẳng thành đường chéo, rồi nửa giấy lật phạch ra, góc nhọn bung tới góc dưới phải húc khung bật ra, rồi cả tờ gập về góc",
  ...moGap(920, {
    dinh: "130S -1.9, 235S -.3, 300S 1.6, 455S 8.3, 560L 8.3, 735S -.8, 850S 0", chan: "110S -.9, 125L -.9, 320G 6.2, 580L 6.2, 745S -.5, 850S 0",
    goc: "469L 0, 470L 2.4, 575L 2.4, 735S -.4, 850S 0", vai: "380L 0, 470S .5, 575L .5, 735S -.2, 850S 0",
  }),
};
