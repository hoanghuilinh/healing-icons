import { spec, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Khung là sợi dây chun căng qua bốn góc; bốn chấm ngoài kéo bốn cạnh lõm vào rồi buông =====
const n = (x) => `${+x.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), G = 8.3333, TAM = 4.1667, NGHI = "M20.3333 3.6667H3.6667V20.3333H20.3333V3.6667Z";
/** [d, g, c]: cạnh trên dưới, cạnh trái phải lõm bao nhiêu ở giữa (âm là cong ra), bốn góc chạy ra c. */
const chun = ([d, g, c]) => { if (!d && !g && !c) return NGHI; const k = (x) => `${+x.toFixed(1) + 0}`.replace(/^(-?)0\./, "$1."), h = G + c, a = (...v) => v.map(k).join(" ").replace(/ -/g, "-"); return `M${n(12 + h)} ${n(12 - h)}q${a(-h, 2 * d, -2 * h, 0, 2 * g, h, 0, 2 * h, h, -2 * d, 2 * h, 0, -2 * g, -h)} 0-${k(2 * h)}Z`; };
/** Ghi hàm thành mốc thẳng, bỏ mốc nào lệch dưới 0,015 đơn vị. */
const gonMoc = (f, dur) => { const T = Array.from({ length: Math.round(dur / 8) + 1 }, (_, i) => Math.min(dur, i * 8)), g = (a, b) => { let x = 0, k = -1; for (let i = a + 1; i < b; i++) { const e = Math.abs(f(T[i]) - f(T[a]) - ((f(T[b]) - f(T[a])) * (i - a)) / (b - a)); if (e > x) { x = e; k = i; } } return x < 0.015 ? [b] : [...g(a, k), ...g(k, b)]; }; return [0, ...g(0, T.length - 1)].map((i) => `${T[i]}L ${+f(T[i]).toFixed(2) + 0}`).join(", "); };
/** lom: [trên dưới, trái phải] mốc cạnh lõm; goc: mốc góc; cham: [trên dưới, trái phải] mốc chấm chạy ra xa tâm (âm là chụm vào); tam: cỡ chấm giữa. */
export const dayChun = (dur, { lom, goc, cham, tam }) => {
  const F = lom.map((m) => doc("tx", m, dur)), C = goc ? doc("tx", goc, dur) : () => 0, P = dangNe(dur, "k", giuNac(dur, (t) => [F[0](t), F[1](t), C(t)], [0.3, 0.3, 0.3]), [0.01, 0.01, 0.01]);
  // Chấm không bao giờ vào gần cạnh dây hơn 0,7, tính cả dáng trước và dáng sau.
  const H = cham.map((m, i) => { const f = doc("tx", m, dur); return (t) => (t < 1 || t > dur - 1 ? 0 : Math.min(f(t), ...[-17, -8, 0, 8, 17].map((e) => { const u = Math.max(0, t + e); return 1.4 + C(u) - F[i](u); }))); });
  const di = H.map((f) => [1, -1].map((h) => gonMoc((t) => h * f(t), dur))), cho = { tren: [0, -1], duoi: [0, 1], trai: [-1, 0], phai: [1, 0], giua: [0, 0] };
  const bp = Object.fromEntries(Object.entries(cho).map(([k, [x, y]]) => [k, { o: `${12 + x * TAM} ${12 + y * TAM}`, ...(x ? { tx: di[1][x > 0 ? 0 : 1] } : y ? { ty: di[0][y > 0 ? 0 : 1] } : { s: tam }) }]));
  const c5 = (c) => Object.entries(cho).map(([k, [x, y]]) => mang(k, `M${n(11 + x * TAM)} ${n(12 + y * TAM)}a1 1 0 1 0 2 0a1 1 0 1 0-2 0Z`, c)).join(""), K = (c) => lopDang(P, chun, "net", c);
  return { lom: F, cham: H, C, spec: spec(dur, { ...P.bp, ...bp }, { tron: true }), ve: { outline: K(2) + c5(1), "outline-duo": mo(0.3, lopDang(P, chun, "mang", 2)) + K(1) + c5(1), fill: K(2) + c5(1), "fill-duo": mo(0.4, c5(2)) + K(1) } };
};
const { lom, cham, C, ...moi } = dayChun(880, {
  lom: ["85L 0, 265S 2.3, 290L 2.3, 365F -1.35, 400L -1.35, 490S .75, 620S -.3, 740S 0", "110L 0, 290S 2.3, 320L 2.3, 395F -1.35, 430L -1.35, 520S .75, 650S -.3, 770S 0"],
  cham: ["100S .3, 255S -1.35, 305L -1.35, 400O 1.2, 560S -.3, 700S .1, 800S 0", "125S .3, 280S -1.35, 335L -1.35, 430O 1.2, 590S -.3, 730S .1, 820S 0"],
  tam: "100L 1, 280S 1.25, 320L 1.25, 420O .92, 600S 1",
});
export const so = { lom, cham, C };
export default { y: "Khung là sợi dây chun căng qua bốn góc: các chấm chụm vào giữa kéo bốn cạnh lõm theo, rồi buông, dây bật căng cong vồng ra và hất chấm văng theo, rung thêm một nhịp nhỏ rồi thẳng lại", ...moi };
