import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// Ô là con mèo ở góc dưới phải, hai đầu khung hở là hai cánh cửa. s: cạnh ô nới thêm; cánh [góc mở (độ, dương là ra ngoài), dài thêm]; cả khung lùi bằng tx, ty.
const A = 20.3333, K = 0.5523, KHE = 2.82, RAD = Math.PI / 180;
/** Ô vuông bo tròn cạnh 8 + s, góc dưới phải đứng yên; no: nới mép. */
export const oVuongGoc = (s, no = 0, c0 = 8) => {
  const a = A - c0 - s - no, b = A + no, r = 2.6667 + 0.3 * Math.max(0, s) + no, k = r * (1 - K), g = gon;
  return `M${g(a + r)} ${g(a)}H${g(b - 2.6667 - no - 0.15 * Math.max(0, s))}C${g(b - 1.194 - no * (1 - K) - 0.067 * Math.max(0, s))} ${g(a)} ${g(b)} ${g(a + k)} ${g(b)} ${g(a + r)}V${g(b - 2.6667 - no)}C${g(b)} ${g(b - (2.6667 + no) * (1 - K))} ${g(b - (2.6667 + no) * (1 - K))} ${g(b)} ${g(b - 2.6667 - no)} ${g(b)}H${g(a + r)}C${g(a + k)} ${g(b)} ${g(a)} ${g(b - 1.194 - no * (1 - K) - 0.067 * Math.max(0, s))} ${g(a)} ${g(b - 2.6667 - no - 0.15 * Math.max(0, s))}V${g(a + r)}C${g(a)} ${g(a + k)} ${g(a + k)} ${g(a)} ${g(a + r)} ${g(a)}Z`;
};
// Cánh nối vào đầu góc bo, cong dần: q dương là xoè ra ngoài, âm là cụp vào. Cánh kia là bản soi qua đường chéo.
const canh = ([q, l, m]) => { const t = q * RAD, n = 3.3333 + l, p = [A - m, 6.3333 - m], c = [p[0], p[1] + n * 0.45]; return { p, c, e: [c[0] + Math.sin(t) * n * 0.55, c[1] + Math.cos(t) * n * 0.55] }; };
const w = ([x, y]) => `${gon(x)} ${gon(y)}`, soi = ([x, y]) => [y, x];
const khung = (v) => { const { p, c, e } = canh([...v, 0]), R = "A2.67 2.67 0 0 0"; return `M${w(e)}Q${w(c)} ${w(p)}${R} 17.67 3.67H6.33${R} 3.67 6.33V17.67${R} ${w(soi(p))}Q${w(soi(c))} ${w(soi(e))}`; };
// Fill Duo không có khe: góc kề của nền bị kéo loe ra theo đầu cánh, cánh cụp thì mép lõm vào. Khung lùi thì phần nền hở ở góc dưới phải nằm dưới ô.
const nen = (v) => { const { e } = canh([...v, 0]), T = 21.3333, R = "A3.67 3.67 0 0 1", f = Math.max(0, Math.min(1, v[0] / 50)), x = f * 0.75 * Math.max(0, e[0] + 1 - T), y = f * 0.25 * (e[1] - 6.3333), k = [[19.6917 + x * 0.35, 2.6667], [T + x * 0.75, 4.3083 + y], [T + x, 6.3333 + y], [T + (2 - f) * (e[0] + 1 - T), e[1] - 0.6 + f], [T, 14]], S = soi; return `M6.33 2.67H17.67C${w(k[0])} ${w(k[1])} ${w(k[2])}Q${w(k[3])} ${w(k[4])}V17.67${R} 17.67 21.33H14Q${w(S(k[3]))} ${w(S(k[2]))}C${w(S(k[1]))} ${w(S(k[0]))} 2.67 17.67V6.33${R} 6.33 2.67Z`; };
/** Khe (giữa hai đường nét) từ cánh tới ô cạnh 8 + s. */
export const kheCanh = (s, v) => { const { p, c, e } = canh(v), r = 2.6667 + 0.3 * Math.max(0, s), y0 = A - 8 - s + r, x0 = A - r; let d = 99; for (let i = 0; i <= 12; i++) { const t = i / 12, f = (j) => (1 - t) ** 2 * p[j] + 2 * t * (1 - t) * c[j] + t * t * e[j], x = f(0), y = f(1); d = Math.min(d, y > y0 ? x - A : Math.hypot(Math.max(0, x - x0), y0 - y) - r); } return d; };
/** meo: cạnh ô nới thêm; cua: góc cánh; mo: [cánh dài thêm khi cụp hết, khi mở hết] (cánh quay về phía mắt thì ngắn lại); lui: khung lùi khi không bị ô đẩy. Ô chèn tới đâu thì cả khung bị đẩy lùi tới đó, khe giữa hai mép giữ ít nhất 0,7. */
export const cuaMeo = (dur, { meo, cua, mo: [cup, xoe], lui, nac = [0.3, 4] }) => {
  const [s, q, m] = [meo, cua, lui].map((k) => doc("tx", k, dur)), ds = cua.match(/-?[\d.]+(?=,|$)/g).map(Number), lo = Math.min(...ds), hi = Math.max(...ds), dang = (x) => [x, x < 0 ? (cup * x) / lo : (xoe * x) / hi];
  // Khe tính theo dáng đã làm tròn, gồm cả hai dáng quanh chỗ đổi dáng (giữa hai khung hình).
  const tron = (x, k) => Math.round(x / nac[k]) * nac[k], F = 1000 / 60;
  const day = (t) => { const D = [-6, 6].map((d) => Math.round((t + d) / F) * F).map((i) => [tron(s(i), 0), tron(q(i), 1)]), du = (c) => D.every(([x]) => x < 0.05 || D.every(([, g]) => kheCanh(x, [...dang(g), c]) >= KHE)); let a = Math.max(-1, m(t)), b = 9; if (du(a)) return a; for (let i = 0; i < 20; i++) { const c = (a + b) / 2; if (du(c)) b = c; else a = c; } return b; };
  // Mỗi khung hình một mốc, đặt ngay chỗ đổi dáng (nơi cần lùi nhiều nhất), nối thẳng. Sát mức lùi hết cỡ thì giữ luôn mức đó, hai sườn chỉ lên rồi chỉ xuống, nên khung không rung.
  const V = Array.from({ length: Math.round(dur / F) }, (_, i) => day((i + 0.5) * F)), het = Math.max(...V), W = V.map((v) => (v > het * 0.85 ? het : v)), suon = W.map((v, i) => (v > 0 ? Math.min(Math.max(...W.slice(0, i + 1)), Math.max(...W.slice(i))) : v));
  const moc = [[0, 0], ...suon.map((v, i) => [(i + 0.5) * F, +v.toFixed(2)]), [dur, 0]].filter(([, v], i, L) => !L[i - 1] || !L[i + 1] || v !== L[i - 1][1] || v !== L[i + 1][1]), xa = moc.map(([t, v]) => `${+t.toFixed(2)}L ${-v}`).join(", ");
  const P = dangNe(dur, "o", (t) => [s(t)], [nac[0]]), B = dangNe(dur, "k", (t) => [q(t)], [nac[1]], { up: "khung" });
  const k = lopGon(B, ([x]) => khung(dang(x)), "net"), o = (c) => lopGon(P, ([x]) => oVuongGoc(x), "net", c);
  return { spec: spec(dur, { khung: { o: "12 12", tx: xa, ty: xa }, ...P.bp, ...B.bp }, { tron: true }), ve: {
    outline: k + o(2), "outline-duo": mo(0.3, lopGon(P, ([x]) => oVuongGoc(x), "mang", 2)) + k + o(1),
    fill: k + lopGon(P, ([x]) => oVuongGoc(x, 1), "mang", 2), "fill-duo": mo(0.4, lopGon(B, ([x]) => nen(dang(x)), "mang", 2)) + lopGon(P, ([x]) => oVuongGoc(x, 1, 7.3333), "mang"),
  } };
};
export default {
  y: "Cửa mèo: ô ở góc dưới phải co mình nấp, hai đầu khung hở là hai cánh cửa khép vào trước mặt, rồi mèo phóng vọt chéo lên trái, to gần gấp rưỡi, xô hai cánh cửa bật mở ra hai bên, hất khung lùi lại, thò đầu nhìn một nhịp rồi rút về góc, hai cánh vẫy lại một cái rồi yên",
  ...cuaMeo(900, {
    meo: "140S -1.3, 180L -1.3, 360G 3.7, 490L 3.7, 680S -.5, 810S 0", cua: "140S -18, 185L -18, 300S 44, 510L 44, 700S -12, 800S 4, 880S 0",
    mo: [0.4, -0.9], lui: "615L 0, 690S -.3, 800S 0",
  }),
};
