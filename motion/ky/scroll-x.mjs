import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua, hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
const so = (n) => +n.toFixed(2), am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
// ===== Dùng chung cho scroll-x, scroll-y: vòng giữa đổi dáng mà nét luôn dày 2, hai ngoặc hai đầu trục. =====
/** Viên nang nửa rộng a, nửa cao b (đường tim nét), đầu tròn theo cạnh ngắn. */
export const nang = ([a, b]) => { const r = so(Math.min(a, b)), u = so(a - r), v = so(b - r), A = (x, y) => `a${r} ${r} 0 0 1 ${x} ${y}`; return `M${so(12 - a)} ${12 + v}${v ? `v${-2 * v}` : ""}${A(r, -r)}${u ? `h${2 * u}` : ""}${A(r, r)}${v ? `v${2 * v}` : ""}${A(-r, r)}${u ? `h${-2 * u}` : ""}${A(-r, -r)}Z`; };
/** Hình bầu dục cùng hai nửa trục. */
export const bauDuc = ([a, b]) => `M${so(12 - a)} 12a${so(a)} ${so(b)} 0 0 1 ${so(2 * a)} 0 ${so(a)} ${so(b)} 0 0 1 ${so(-2 * a)} 0Z`;
/**
 * truc "x" hay "y". vong: { tam(t): tâm dời dọc trục, co(t): [nửa rộng, nửa cao] lúc t, nut: dãy mốc để lấy mẫu, r: nghiêng }.
 * dau, cuoi: { t, gap } của ngoặc ở đầu trục (trái, trên) và cuối trục; t: dời theo trục, gap: mỗi cánh khép vào bao nhiêu độ (âm là bẹt ra).
 */
export const cuon = (dur, truc, { vong, dau, cuoi }, sai = 0.1) => {
  const op = hienDong(dur), T = "t" + truc, d = truc === "x" ? 1 : -1, Z = gomNac(dur, vong.co, [3, 3], (p, q) => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])), "n", sai, 0.06);
  const canh = (v, m, r) => gon({ o: truc === "x" ? `${v} 12` : `12 ${v}`, [T]: m.t, r, op });
  return { nac: Z.nac, spec: spec(dur, {
    bi: gon({ o: "12 12", [T]: gonMoc(vong.tam, dur, 0.03, nutCua(...vong.nut)), r: vong.r }), ...Object.fromEntries(Object.entries(Z.parts).map(([k, p]) => [k, { ...p, up: "bi" }])), yen: yenNghi(dur),
    a1: canh(2, dau, d > 0 ? dau.gap : am(dau.gap)), a2: canh(2, dau, d > 0 ? am(dau.gap) : dau.gap), b1: canh(22, cuoi, d > 0 ? am(cuoi.gap) : cuoi.gap), b2: canh(22, cuoi, d > 0 ? cuoi.gap : am(cuoi.gap)),
  }, { tron: true }) };
};
const TRON = "M9 12a3 3 0 1 1 6 0 3 3 0 1 1-6 0Z", DIA = "M8 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0Z";
/** to: bốn đường tô của hai ngoặc [Fill, Fill, Fill Duo, Fill Duo]. */
export const veCuon = (truc, nac, to, dang) => {
  const P = (u, v) => (truc === "x" ? `${u} ${v}` : `${v} ${u}`), L = [5.6667, 8.3333, 15.6667, 18.3333];
  const canh = (c) => [["a1", 2, L[0], L[1]], ["a2", 2, L[0], L[2]], ["b1", 22, L[3], L[1]], ["b2", 22, L[3], L[2]]].map(([k, v, x, y]) => net(k, `M${P(v, 12)} ${P(x, y)}`, c, AN)).join("");
  const ngoac = (c, h) => (h ? h.map((d) => mang("yen", d, c)) : [[2, L[0]], [22, L[3]]].map(([v, x]) => net("yen", `M${P(x, L[1])} ${P(v, 12)} ${P(x, L[2])}`, c))).join("") + canh(c);
  const vien = (c) => net("ny", TRON, c) + netNac(nac, "n", dang, c), long = (c) => mang("ny", TRON, c) + nac.map((k, i) => mang("n" + i, dang(k), c, AN)).join("");
  const dac = (c) => mang("ny", DIA, c) + netNac(nac, "n", dang, c).replace('fill="none"', c === 2 ? "" : 'fill="currentColor"').replace('style="', c === 2 ? 'style="fill:var(--hi-c2,currentColor);' : 'style="');
  return { outline: vien(2) + ngoac(1), "outline-duo": mo(0.3, long(2)) + vien(1) + ngoac(1), fill: dac(2) + ngoac(1, to.slice(0, 2)), "fill-duo": mo(0.4, dac(2)) + ngoac(1, to.slice(2)) };
};
// ===== scroll-x =====
export const TO = [
  "M6.3733 7.6267c-.3907-.3907-1.024-.3907-1.4147 0L1.2933 11.2933c-.3907.3907-.3907 1.024 0 1.4147l3.6667 3.6667c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.96-2.96 2.96-2.96c.3907-.3907.3907-1.024 0-1.4147Z",
  "M19.04 7.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.96 2.96-2.96 2.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.6667-3.6667c.3907-.3907.3907-1.024 0-1.4147l-3.6667-3.6667Z",
  "M6.3733 7.6267C5.9827 7.236 5.3493 7.236 4.9587 7.6267L1.2933 11.2933C.9027 11.684.9027 12.3174 1.2933 12.708L4.96 16.3747C5.1547 16.5693 5.4107 16.668 5.6667 16.668 5.9227 16.668 6.1787 16.5707 6.3733 16.3747 6.764 15.984 6.764 15.3507 6.3733 14.96L3.4133 12 6.3733 9.0401C6.764 8.6494 6.764 8.0173 6.3733 7.6267Z",
  "M19.04 7.6267C18.6493 7.236 18.016 7.236 17.6253 7.6267 17.2347 8.0173 17.2347 8.6507 17.6253 9.0414L20.5853 12.0013 17.6253 14.9613C17.2347 15.352 17.2347 15.9853 17.6253 16.376 17.82 16.5707 18.076 16.6693 18.332 16.6693 18.588 16.6693 18.844 16.572 19.0387 16.376L22.7053 12.7093C23.096 12.3187 23.096 11.6853 22.7053 11.2946L19.0387 7.628 19.04 7.6267Z",
];
/** Thanh cuộn theo hai đầu: trai, phai là chỗ tim hai đầu tròn so với giữa; cao: nửa cao (bỏ trống thì tự mảnh đi khi dài ra). */
export const thanh = (dur, trai, phai, cao) => {
  const [L, R] = [trai, phai].map((m) => doc("tx", m, dur)), H = cao && doc("tx", cao, dur), e = (t) => (R(t) - L(t)) / 2;
  return { tam: (t) => (L(t) + R(t)) / 2, co: (t) => { const b = H ? 3 + H(t) : 3 - 0.17 * Math.max(0, e(t)); return [Math.max(H ? 1 : b, b + e(t)), b]; }, nut: [trai, phai] };
};
const DUR = 950;
const B = cuon(DUR, "x", {
  vong: thanh(DUR, "116.667S 1.3, 133.333L 1.3, 266.667O -3.6, 450L -3.6, 600S .9, 733.333S -.15, 850S 0", "116.667S 1.3, 133.333L 1.3, 266.667S .2, 333.333S -.5, 466.667O 3.6, 550L 3.6, 683.333S -.4, 816.667S 0"),
  dau: { t: "116.667S .5, 133.333L .5, 250O -.85, 450L -.85, 600S .3, 716.667S 0", gap: "133.333L 0, 250O -14, 450L -14, 600S 4, 716.667S 0" },
  cuoi: { t: "116.667S .6, 150L .6, 283.333S 0, 333.333L 0, 450O .85, 550L .85, 700S -.3, 833.333S 0", gap: "333.333L 0, 450O -14, 550L -14, 700S 4, 833.333S 0" },
});
export default {
  y: "Vòng tròn vươn dài sang trái thành thanh cuộn, đầu trái hích mũi trái bẹt ra, rồi đầu phải phóng sang hích mũi phải, thanh dài hết cỡ một nhịp rồi đuôi chạy theo thu về vòng tròn ở giữa",
  spec: B.spec, ve: veCuon("x", B.nac, TO, nang),
};
