import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// Ô là con mèo ở góc dưới phải, hai đầu khung hở là hai cánh cửa. s: cạnh ô nới thêm; cánh [góc mở (độ, dương là ra ngoài), dài thêm, khung lùi].
const A = 20.3333, K = 0.5523, RAD = Math.PI / 180;
/** Ô vuông bo tròn cạnh 8 + s, góc dưới phải đứng yên; no: nới mép. */
export const oVuongGoc = (s, no = 0, c0 = 8) => {
  const a = A - c0 - s - no, b = A + no, r = 2.6667 + 0.3 * Math.max(0, s) + no, k = r * (1 - K), g = gon;
  return `M${g(a + r)} ${g(a)}H${g(b - 2.6667 - no - 0.15 * Math.max(0, s))}C${g(b - 1.194 - no * (1 - K) - 0.067 * Math.max(0, s))} ${g(a)} ${g(b)} ${g(a + k)} ${g(b)} ${g(a + r)}V${g(b - 2.6667 - no)}C${g(b)} ${g(b - (2.6667 + no) * (1 - K))} ${g(b - (2.6667 + no) * (1 - K))} ${g(b)} ${g(b - 2.6667 - no)} ${g(b)}H${g(a + r)}C${g(a + k)} ${g(b)} ${g(a)} ${g(b - 1.194 - no * (1 - K) - 0.067 * Math.max(0, s))} ${g(a)} ${g(b - 2.6667 - no - 0.15 * Math.max(0, s))}V${g(a + r)}C${g(a)} ${g(a + k)} ${g(a + k)} ${g(a)} ${g(a + r)} ${g(a)}Z`;
};
// Cánh nối vào đầu góc bo, cong dần: q dương là xoè ra ngoài, âm là cụp vào. Cánh kia là bản soi qua đường chéo.
const canh = ([q, l, m]) => { const t = q * RAD, n = 3.3333 + l, p = [A - m, 6.3333 - m], c = [p[0], p[1] + n * 0.45]; return { p, c, e: [c[0] + Math.sin(t) * n * 0.55, c[1] + Math.cos(t) * n * 0.55] }; };
const w = ([x, y]) => `${gon(x)} ${gon(y)}`, soi = ([x, y]) => [y, x];
const khung = (v) => { const { p, c, e } = canh(v), m = v[2], t = gon(3.6667 - m), g = gon(6.3333 - m), b = gon(17.6667 - m), R = "A2.67 2.67 0 0 0"; return `M${w(e)}Q${w(c)} ${w(p)}${R} ${b} ${t}H${g}${R} ${t} ${g}V${b}${R} ${w(soi(p))}Q${w(soi(c))} ${w(soi(e))}`; };
// Fill Duo không có khe: góc kề của nền bị kéo loe ra theo đầu cánh, cánh cụp thì mép lõm vào.
const nen = (v) => { const { e } = canh(v), m = v[2], T = 21.3333, t = gon(2.6667 - m), g = gon(6.3333 - m), b = gon(17.6667 - m), R = "A3.67 3.67 0 0 1", f = Math.max(0, Math.min(1, v[0] / 50)), x = f * 0.75 * Math.max(0, e[0] + 1 - T + m), y = -m + f * 0.25 * (e[1] - 6.3333 + m), k = [[19.6917 - m + x * 0.35, 2.6667 - m], [T - m + x * 0.75, 4.3083 + y], [T - m + x, 6.3333 + y], [T + (2 - f) * (e[0] + 1 - T) + m * 0.3, e[1] - 0.6 + f], [T, 14]], S = soi; return `M${g} ${t}H${b}C${w(k[0])} ${w(k[1])} ${w(k[2])}Q${w(k[3])} ${w(k[4])}V17.67${R} 17.67 ${gon(T)}H14Q${w(S(k[3]))} ${w(S(k[2]))}C${w(S(k[1]))} ${w(S(k[0]))} ${t} ${b}V${g}${R} ${g} ${t}Z`; };
/** Khe (giữa hai đường nét) từ cánh tới ô cạnh 8 + s. */
export const kheCanh = (s, v) => { const { p, c, e } = canh(v), r = 2.6667 + 0.3 * Math.max(0, s), y0 = A - 8 - s + r, x0 = A - r; let d = 99; for (let i = 0; i <= 12; i++) { const t = i / 12, f = (j) => (1 - t) ** 2 * p[j] + 2 * t * (1 - t) * c[j] + t * t * e[j], x = f(0), y = f(1); d = Math.min(d, y > y0 ? x - A : Math.hypot(Math.max(0, x - x0), y0 - y) - r); } return d; };
/** meo: cạnh ô nới thêm; cua: góc cánh (ô chạm tới đâu thì cánh bị xô ra ít nhất tới đó); dai: cánh dài thêm; lui: khung lùi; xoe: cánh mở tới góc này mà vẫn vướng ô thì khung bị đẩy lùi theo. */
export const cuaMeo = (dur, { meo, cua, dai, lui, xoe = 70, nac = [0.35, 3, 0.3, 0.3] }) => {
  const [s, q0, l, m] = [meo, cua, dai, lui].map((k) => doc("tx", k, dur)), HE = (x) => 2.66 + 0.04 * x; // khe nới dần để ở 24 px không dính
  const giai = (t) => { let x = q0(t), y = m(t); if (s(t) > 0.3) while (y < 9 && kheCanh(s(t), [x, l(t), y]) < HE(s(t))) if (x < xoe) x += 1; else y += 0.05; return [x, l(t), y]; };
  const P = dangNe(dur, "o", (t) => [s(t)], [nac[0]]), B = dangNe(dur, "k", giai, nac.slice(1));
  const k = lopGon(B, khung, "net"), o = (c) => lopGon(P, ([x]) => oVuongGoc(x), "net", c);
  return { spec: spec(dur, { ...P.bp, ...B.bp }, { tron: true }), ve: {
    outline: k + o(2), "outline-duo": mo(0.3, lopGon(P, ([x]) => oVuongGoc(x), "mang", 2)) + k + o(1),
    fill: k + lopGon(P, ([x]) => oVuongGoc(x, 1), "mang", 2), "fill-duo": mo(0.4, lopGon(B, nen, "mang", 2)) + lopGon(P, ([x]) => oVuongGoc(x, 1, 7.3333), "mang"),
  } };
};
export default {
  y: "Cửa mèo: ô ở góc dưới phải co mình nấp, hai đầu khung hở là hai cánh cửa khép vào trước mặt, rồi mèo phóng vọt chéo lên trái, to gấp rưỡi, xô hai cánh cửa bật toang ra hai bên, thò đầu nhìn một nhịp rồi rút về góc, hai cánh vẫy lại một cái rồi yên",
  ...cuaMeo(900, {
    meo: "140S -1.4, 185L -1.4, 355G 4.1, 490L 4.1, 680S -.5, 810S 0", cua: "150S -24, 210L -24, 370S 66, 420S 56, 510L 56, 700S -16, 800S 5, 880S 0",
    dai: "150S .5, 210L .5, 370S .9, 510L .9, 700S 0", xoe: 76, lui: "240L 0, 360S 1, 490L 1, 680S -.3, 800S 0",
  }),
};
