import { spec, net, mo, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho obj-size-*: ô vuông giữa khung đổi cỡ thật bằng toạ độ, mỗi mũi là hai cánh quay quanh chóp (m0a, m0b...), lúc nghỉ là một nét liền (m0y...) =====
const so = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** Ô vuông tâm 12 12; [a, b] nửa bề ngang, nửa bề cao tính tới tim nét, bo lớn dần theo cỡ. no: nở ra (bản tô 1). */
export const oVuong = (no) => ([a, b]) => { const W = a + no, L = b + no, r = 1.3333 * Math.max(0.8, Math.min(1.9, Math.min(a, b) / 3)) + no, k = `a${so(r)} ${so(r)} 0 0 1`; return `M${so(12 - W + r)} ${so(12 - L)}h${so(2 * (W - r))}${k} ${so(r)} ${so(r)}v${so(2 * (L - r))}${k} ${so(-r)} ${so(r)}h${so(2 * (r - W))}${k} ${so(-r)} ${so(-r)}v${so(2 * (r - L))}${k} ${so(r)} ${so(-r)}Z`; };
// Bốn mũi: trên, phải, dưới, trái. Chóp cách tâm 10, cánh dài 4,2426 xoè 45 độ.
export const MUI = [[0, -1], [1, 0], [0, 1], [-1, 0]], XA = 10, CANH = 4.2426;
export const veMui = (c) => MUI.map(([a, b], i) => { const X = 12 + a * XA, Y = 12 + b * XA; const P = (h) => `${X - 3 * a - 3 * h * b} ${Y - 3 * b + 3 * h * a}`; return net(`m${i}y`, `M${P(1)}L${X} ${Y} ${P(-1)}`, c) + [1, -1].map((h) => net(`m${i}${h > 0 ? "a" : "b"}`, `M${X} ${Y}L${P(h)}`, c, AN)).join(""); }).join("");
/** Đầu cánh tính từ tâm tới mép trong của nét khi mũi đi ra r, xoè thêm x độ. */
export const mepCanh = (r, x) => XA + r - CANH * Math.cos((45 + x) * (Math.PI / 180)) - 1;
/** Một mũi: ra(t) đi ra, xoe(t) cánh xoè thêm (độ). */
export const muiDi = (dur, i, ra, xoe) => { const [a, b] = MUI[i], o = `${12 + a * XA} ${12 + b * XA}`, op = yenDong(dur), f = (h) => ({ ...khung(dur, o, undefined, (t) => ({ tx: a * ra(t), ty: b * ra(t), r: h * xoe(t) })), op: op.dong }); return { [`m${i}y`]: { o, op: op.yen }, [`m${i}a`]: f(-1), [`m${i}b`]: f(1) }; };
/** co: mốc nửa cỡ ô tính theo phần của 3; ra, xoe: mốc riêng của mũi; ô to tới sát cánh thì mũi bị đẩy ra (khe giữ `khe`). lech: bốn mũi văng so le (ms). */
export const tho = (dur, { ngang, doc: d, ra, xoe, lech = [0, 0, 0, 0], khe = 0.45 }) => {
  const [A, B, R, X] = [["s", ngang], ["s", d], ["tx", ra], ["tx", xoe]].map(([k, m]) => doc(k, m, dur)), P = dangNe(dur, "o", (t) => [3 * A(t), 3 * B(t)], [0.2, 0.2]);
  const mui = (i) => { const co = i % 2 ? A : B, r = (t) => { const u = Math.max(0, t - lech[i]); return Math.max(R(u), 3 * co(t) + 1 + khe - mepCanh(0, X(u))); }; return muiDi(dur, i, r, (t) => X(Math.max(0, t - lech[i]))); };
  const to = (c, no) => lopDang(P, oVuong(no), "mang", c), nv = (c) => lopDang(P, oVuong(0), "net", c);
  return {
    spec: spec(dur, { ...P.bp, ...nhe(Object.assign({}, ...MUI.map((_, i) => mui(i)))) }, { tron: true }),
    ve: { outline: nv(2) + veMui(1), "outline-duo": mo(0.3, to(2, 0)) + nv(1) + veMui(1), fill: to(2, 1) + veMui(1), "fill-duo": mo(0.4, to(2, 1)) + veMui(1) },
  };
};
export default {
  y: "Thổi bóng: bốn mũi tên khép vào bóp ô vuông nhỏ lại, ô hít một hơi phồng lên đẩy bốn mũi lùi ra, xẹp bớt lấy hơi, rồi thổi hơi thứ hai to gần gấp đôi, hích bốn mũi dạt sát mép, cánh xoè bẹt, xì hơi thì tất cả về chỗ",
  ...tho(960, {
    ngang: "130S .8, 160L .8, 265O 1.34, 300L 1.34, 365S 1.12, 385L 1.12, 470O 1.8, 545S 1.7, 580L 1.7, 750G .94, 870G 1", doc: "130S .8, 160L .8, 265O 1.34, 300L 1.34, 365S 1.12, 385L 1.12, 470O 1.8, 545S 1.7, 580L 1.7, 750G .94, 870G 1",
    ra: "130S -1.5, 160L -1.5, 270O -1.2, 365S -.7, 385L -.7, 480O .5, 580L .5, 760G -.25, 880G 0", xoe: "130S -5, 160L -5, 265O 4, 365S 0, 385L 0, 470O 11, 560L 11, 730G 0", khe: 0.65,
  }),
};
