import { roi } from "./square-caret-down.mjs";
import { mem, oHat } from "./square-dotted-arrow-bottom-left.mjs";
import { giuNac } from "./open-external.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Bi-a: mũi tên là cơ, hạt ở góc trên trái là bi cái, mười hạt kia chuyền nhau theo hai lối quanh viền =====
const G = 12.3333, N = 20.3333, A = 3.6667, B = 7.8333, C = 12, D = 16.1667;
const T = { chop: [G, G], canh: [[N, G], [G, N]], duoi: [N, N] }, s = (n) => `${+n.toFixed(2) + 0}`;
// Hạt 0 là bi cái; 1 tới 5 là lối trên (rồi quặt xuống bên phải), 6 tới 10 là lối trái (rồi quặt ngang ở đáy).
const TREN = [[B, A], [C, A], [D, A], [N, A], [N, B]], HAT = [[A, A], ...TREN, ...TREN.map(([x, y]) => [y, x])];
const NEN = "M6 3.3333C4.5272 3.3333 3.3333 4.5272 3.3333 6V18C3.3333 19.4728 4.5272 20.6667 6 20.6667H12.3333V12.3333H20.6667V6C20.6667 4.5272 19.4728 3.3333 18 3.3333Z";
/** Mảng nhạt không bám từng hạt mà theo trung bình năm hạt kề (hạt gần nặng hơn), lấy 0,6 độ lệch, nên cạnh phồng mềm; góc lấy 0,45 bi cái, nhô tối đa 0,8 để không thành mấu. v: quãng dời như nenO. */
const emDem = ([c, ...q]) => {
  const h = (i) => (i < 0 ? [h(-i)[1], h(-i)[0]] : i ? (i > 5 ? [0, 0] : [q[2 * i - 2], q[2 * i - 1]]) : [Math.max(c, -2), Math.max(c, -2)]);
  return [Math.max(c * 0.45, -0.8), ...[1, 2, 3, 4, 5].flatMap((i) => [0, 1].map((k) => [1, 2, 3, 2, 1].reduce((s, w, j) => s + (w / 15) * h(i + j - 2)[k], 0)))];
};
/** Ô nhạt: q là quãng dời của hạt 0 (một số, hai trục bằng nhau) rồi x, y của hạt 1 tới 5; nửa kia soi gương qua đường chéo. */
const nenO = ([c, ...q]) => {
  if (!c && q.every((v) => !v)) return NEN;
  const M = 3.3333, L = 20.6667, d = (x, y, i) => [x + q[2 * i - 2], y + q[2 * i - 1]], nua = [d(B, M, 1), d(C, M, 2), d(D, M, 3), d(L, M, 4), d(L, B, 5), [L, G]];
  return `M${G} ${G}V${L}${mem([...nua.map(([x, y]) => [y, x]).reverse(), [M + c, M + c], ...nua], [2, 6, 10], 2.6667 + Math.max(0, -c))}Z`;
};
/** mui, duoi: mốc đầu cơ, đuôi cơ; cham: lúc cơ chạm bi cái; buoc: mỗi lần chuyền mấy ms; lan: hạt lăn bao xa (1,67 là tới sát hạt kế); nay: bật ra ngoài viền; cuoi: hạt cuối văng bao xa; cai: bi cái bật ra mỗi trục; ve: hạt về chỗ trong mấy ms. */
export const biA = (dur, mui, duoi, { cham, buoc, lan = 1.67, nay, cuoi, cai, ve, nac = 0.25 }) => {
  const M = doc("tx", mui, dur), dinh = (t) => G - M(t) * Math.SQRT1_2;
  // Cánh cơ luôn xoè theo hai đầu mép khuyết của ô, nên càng chọc sâu càng khép lại như cơ bi-a, không quệt hạt hai bên.
  const n = Math.round(dur * 0.06), cup = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(1)}L ${+Math.max(-12, (Math.atan2(G - dinh(t), N - dinh(t)) * 180) / Math.PI).toFixed(2)}`).join(", ");
  const di = (i, u) => { const t = cham + i * buoc; return `${t}L 0, ${t + buoc + (i === 4 ? 40 : 0)}${i === 4 ? "O" : "L"} ${s(u)}, ${t + buoc + 45 + (i === 4 ? 15 : 0)}L ${s(u)}, ${t + buoc + 45 + ve}S ${s(-0.1 * u)}, ${t + buoc + 130 + ve}S 0`; };
  const LOI = [[lan, -nay], [lan, -nay], [lan, -nay], [Math.max(lan * 0.7, nay), lan * 0.85], [nay * 1.15, cuoi]].map(([x, y], i) => ({ tx: di(i, x), ty: di(i, y) }));
  const c = `${cham}L 0, ${cham + 60}O ${-cai}, ${cham + 115}L ${-cai}, ${cham + 330}S .3, ${cham + 450}S 0`;
  return oHat(dur, T, HAT, { ten: { mui, duoi, cup }, hat: [{ tx: c, ty: c }, ...LOI, ...LOI.map(({ tx, ty }) => ({ tx: ty, ty: tx }))], nen: { f: (() => { const F = [c, ...LOI.flatMap((l) => [l.tx, l.ty])].map((m) => doc("tx", m, dur)); return giuNac(dur, (t) => emDem(F.map((g) => g(t))), F.map(() => nac)); })(), nac: Array(11).fill(0.05), ve: nenO } });
};
export default {
  y: "Bi-a: mũi tên lùi lấy đà rồi khép cánh thành cây cơ chọc suốt ô trúng hạt ở góc trên trái, cú va chạm chuyền từ hạt này sang hạt kế theo hai lối quanh viền, hạt cuối mỗi lối văng xa nhất rồi lăn về",
  ...biA(1000, `175S -1.9, 205L -1.9, ${roi(205, -1.9, 335, 9.7)}, 380O 10.1, 430L 10.1, 715S -.6, 860G 0`, "175S -1.3, 215L -1.3, 360S 2, 430L 2, 730S -.3, 870G 0", { cham: 335, buoc: 48, nay: 0.9, cuoi: 1.75, cai: 1.4, ve: 190 }),
};
