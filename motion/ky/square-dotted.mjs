import { spec, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// Mười sáu hạt theo chiều kim đồng hồ, hạt 0 ở góc trên trái; góc là 0, 4, 8, 12.
const B = 8.3333, so = (v) => +v.toFixed(3);
export const HAT = Array.from({ length: 16 }, (_, i) => { const k = i >> 2, x = -B + ((i % 4) * B) / 2, y = -B; return [[x, y], [-y, x], [-x, -y], [y, -x]][k]; });
/** Hướng nhô ra của hạt: thẳng góc với cạnh, hạt góc đi chéo. */
export const RA = HAT.map(([x, y], i) => (i % 4 ? [Math.abs(x) > B - 0.01 ? Math.sign(x) : 0, Math.abs(y) > B - 0.01 ? Math.sign(y) : 0] : [0.8 * Math.sign(x), 0.8 * Math.sign(y)]));
/** hat(i): [[khung, đường cong, cỡ, dời x, dời y], ...]. */
export const dayDen = (dur, hat, nen, root) => {
  const k = (o) => Object.fromEntries(Object.entries(o).map(([n, m]) => [n, k60(m)]));
  return spec(dur, { ...(root ? { root: { o: "12 12", ...k(root) } } : {}), nen: { o: "12 12", s: k60(nen) }, ...Object.fromEntries(HAT.map(([x, y], i) => { const M = hat(i), c = (j) => k60(M.map(([f, e, ...v]) => `${f}${e} ${so(v[j]) + 0}`).join(", ")); return [`h${i}`, { o: `${so(12 + x)} ${so(12 + y)}`, s: c(0), ...(M.some((m) => m[2 + 1]) ? { tx: c(1) } : {}), ...(M.some((m) => m[4]) ? { ty: c(2) } : {}) }]; })) });
};
const hat = (i, c) => mang(`h${i}`, `M${so(11 + HAT[i][0])} ${so(12 + HAT[i][1])}a1 1 0 1 1 2 0a1 1 0 1 1-2 0Z`, c), ve = (c) => HAT.map((_, i) => hat(i, c(i))).join("");
const NEN = "M18 3.3333H6C4.5272 3.3333 3.3333 4.5272 3.3333 6V18C3.3333 19.4728 4.5272 20.6667 6 20.6667H18C19.4728 20.6667 20.6667 19.4728 20.6667 18V6C20.6667 4.5272 19.4728 3.3333 18 3.3333Z";
export const VE = { outline: ve((i) => (i % 4 ? 1 : 2)), "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + ve(() => 1), fill: ve((i) => (i % 4 ? 1 : 2)), "fill-duo": mo(0.4, ve(() => 2)) };
// Đốm sáng chạy nhanh dần: tới hạt i ở khung T(i), hết một vòng về hạt 0 thì cả dây phồng, lan ra hai phía.
const T = (i) => Math.round(9 + 24 * (1 - (1 - i / 16) ** 1.3)), BUNG = 34;
export default {
  y: "Dây đèn: hạt góc trên trái rụt lại rồi loé phồng lên, đốm sáng đuổi dọc dây càng lúc càng nhanh, tới hạt nào thì hạt ấy nhô ra phồng to, chạy hết một vòng về chỗ cũ thì cả dây cùng bừng phồng ra rồi dịu xuống",
  spec: dayDen(950, (i) => {
    const t = T(i), [x, y] = RA[i], b = BUNG + Math.round(Math.min(i, 16 - i) * 0.4), m = (f, e, s, r) => [f, e, s, r * x, r * y], dau = i ? [m(t - 5, "L", 1, 0), m(t - 3, "S", 0.78, -0.5)] : [m(6, "S", 0.7, -0.9)];
    return [...dau, m(t, "S", 1.72, 1.5), ...(t + 7 < b - 1 ? [m(t + 7, "S", 1, 0), m(b - 1, "L", 1, 0)] : [m(b - 1, "S", 1.1, 0.2)]), m(b + 4, "S", 1.6, 1.5), m(b + 11, "S", 0.92, -0.25), m(b + 17, "S", 1, 0)];
  }, "33L 1, 39S 1.08, 46S .98, 53S 1"),
  ve: VE,
};
