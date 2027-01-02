import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// Ô là găng đấm gắn cánh tay ở góc trên phải. Toạ độ [u, v] tính từ góc neo (20.3333, 3.6667): u sang trái, v xuống dưới.
const X = 20.3333, Y = 3.6667, p = (u, v) => `${gon(X - u)} ${gon(Y + v)}`;
/** di: góc xa của găng chạy chéo thêm bao nhiêu; to: cạnh găng to thêm. Mới nhích thì hình là bao lồi của đầu tay và găng; đi xa thì cánh tay hẹp đều rồi lượn lõm ra nắm đấm vuông bo góc. */
export const gang = ([di, to], no = 0, c0 = 8) => {
  const xa = c0 + di, canh = Math.min(c0 + to, xa), gan = xa - canh, r = 2.6667 - 0.75 * Math.min(1, gan / 2.5), R = Math.min(2.6667 + Math.max(0, to) * 0.3, canh / 2), q = r + no, Q = R + no, e = xa + no, h = Math.SQRT1_2, a = [gan + R, xa - R];
  const cung = (u, v, b = Q) => `A${gon(b)} ${gon(b)} 0 0 1 ${p(u, v)}`, k = Math.min(2.2, gan - 0.3 * r - no * (1 - h));
  if (k > 0.4) { const g = gan - no, I = g + q * Math.SQRT2, K = Math.min(k, a[1] - I); return `M${p(r - h * q, r + h * q)}L${p(g - k, I - k)}Q${p(g, I)} ${p(g, I + K)}V${gon(Y + a[1])}${cung(a[0], e)}H${gon(X - a[1])}${cung(e, a[1])}V${gon(Y + a[0])}${cung(a[1], g)}H${gon(X - I - K)}Q${p(I, g)} ${p(I - k, g - k)}L${p(r + h * q, r - h * q)}${cung(r - h * q, r + h * q, q)}Z`; }
  const D = [a[0] - r, a[1] - r], l = Math.hypot(...D), c = (r - R) / l, s = Math.sqrt(1 - c * c), n = [(D[0] * c - D[1] * s) / l, (D[1] * c + D[0] * s) / l]; // n: pháp tuyến ngoài của mép tay phía trái
  return `M${p(r + n[0] * q, r + n[1] * q)}L${p(a[0] + n[0] * Q, a[1] + n[1] * Q)}${cung(a[0], e)}L${p(a[1], e)}${cung(e, a[1])}L${p(e, a[0])}${cung(a[1] + n[1] * Q, a[0] + n[0] * Q)}L${p(r + n[1] * q, r + n[0] * q)}${cung(r + n[0] * q, r + n[1] * q, q)}Z`;
};
// Khung hở: hai vách bên trái và đáy bị đấm lùi ra m, hai đầu hở co theo một phần; góc bị đấm tròn hơn.
const KH = 16.6667, khung = ([m]) => { const e = KH + m, r = 2.6667 + Math.max(0, m) * 0.5; return `M${p(10.6667 + m * 0.5, 0)}H${gon(X - KH + 2.6667 - m)}A2.67 2.67 0 0 0 ${p(e, 2.6667)}V${gon(Y + e - r)}A${gon(r)} ${gon(r)} 0 0 0 ${p(e - r, e)}H${gon(X - 2.6667)}A2.67 2.67 0 0 0 ${p(0, e - 2.6667)}V${gon(Y + 10.6667 + m * 0.5)}`; };
const nen = ([m]) => { const e = KH + m, r = 3.6667 + Math.max(0, m) * 0.5; return `M${p(2.6667, -1)}H${gon(X - e + 2.6667)}A3.67 3.67 0 0 0 ${p(e + 1, 2.6667)}V${gon(Y + e + 1 - r)}A${gon(r)} ${gon(r)} 0 0 0 ${p(e + 1 - r, e + 1)}H${gon(X - 2.6667)}A3.67 3.67 0 0 0 ${p(-1, e - 2.6667)}V${gon(Y + 2.6667)}A3.67 3.67 0 0 0 ${p(2.6667, -1)}Z`; };
/** Nấc đổi dáng theo tốc độ: chậm thì nấc `min`, nhanh thì gấp đôi, gấp ba, để lượt đi và lượt về dùng chung dáng cho nhẹ; gần chỗ nghỉ mà chậm thì mịn `MIN` để lắng êm. Đưa kết quả cho `dangNe` với nấc `MIN`. */
export const MIN = 0.25;
export const nacNhanh = (f, min) => (t) => { const x = f(t), v = Math.abs(f(t + 8) - f(t - 8)) / min, g = v > 3 ? min * 3 : v > 2 ? min * 2 : Math.abs(x) < 1.4 && v < 1.2 ? MIN : min; return Math.round(x / g) * g; };
/** di: mốc găng chạy chéo, gần tới nơi mới to ra (chạy quá 3,5 thì thêm `to` mỗi đơn vị); lui: mốc khung lùi (găng tới đâu thì khung bị đẩy ra ít nhất tới đó, khe giữa hai nét 0,9). */
export const damGang = (dur, { di, to, lui, nac = [0.5, 0.5] }) => {
  const [d, l] = [di, lui].map((m) => doc("tx", m, dur)), G = nacNhanh(d, nac[0]), A = dangNe(dur, "g", (t) => [G(t)], [MIN]), B = dangNe(dur, "k", (t) => [Math.max(nacNhanh(l, nac[1])(t), G(t) + 8 + 2.9 - KH)], [MIN]);
  const g = ([d]) => [d, d < 0 ? d : Math.max(0, d - 3.5) * to], k = lopGon(B, khung, "net"), o = (c) => lopDang(A, (v) => gang(g(v)), "net", c);
  return { spec: spec(dur, { ...A.bp, ...B.bp }, { tron: true }), ve: {
    outline: k + o(2), "outline-duo": mo(0.3, lopDang(A, (v) => gang(g(v)), "mang", 2)) + k + o(1),
    fill: k + lopDang(A, (v) => gang(g(v), 1), "mang", 2), "fill-duo": mo(0.4, lopGon(B, nen, "mang", 2)) + lopDang(A, (v) => gang(g(v), 1, 7.3333), "mang"),
  } };
};
export default {
  y: "Găng đấm lò xo: ô ở góc trên phải co rúm lại, rồi chiếc găng phóng chéo xuống trái, cánh tay kéo dài từ góc neo, găng to dần tới khi đấm vào góc đối diện làm khung lùi ra, khựng một nhịp, rồi bị lò xo giật về góc, lún một chút rồi yên",
  ...damGang(900, {
    di: "130S -1.5, 160L -1.5, 350S 8, 440L 8, 635S -.6, 770S 0", to: 0.5,
    lui: "440L 0, 455L 2.3, 640S -.35, 790S 0",
  }),
};
