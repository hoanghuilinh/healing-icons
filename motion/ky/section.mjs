import { spec, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { dangNe } from "./merge.mjs";
import { vachCong } from "./menu.mjs";
import { MIN, nacNhanh } from "./scale-from-top-right-2.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
/** Bỏ bớt mốc thừa trong dãy mốc do `ghi` sinh ra. */
export const thua = (day) => nhe({ x: { o: "0 0", ty: day } }).x.ty;
// Khối giữa là túi hơi, hai vạch là hai tấm ép. ep: mỗi mặt lún vào (đơn vị), tren, duoi: bụng phồng ở giữa mặt trên, mặt dưới; phoi: lún 1 thì hai đầu phòi ra bao nhiêu.
const tui = ([ep, tren, duoi], no = 0, phoi = 0) => {
  const be = Math.max(ep * phoi, -0.3), a = 2.3333 - be - no, b = 21.6667 + be + no, h = 4.3333 - ep + no, r = Math.min(2.6667 + no, h), g = gon, R = g(r), x0 = a + r, x1 = b - r, W = x1 - x0;
  // Mỗi mặt: góc bo nối êm vào một đường vồng lồi đều; d: -1 mặt trên, 1 mặt dưới; p, q: góc đầu, góc cuối; bụng càng phồng thì vai càng thoải (cao).
  const mat = (v, d, p, q, s) => { const y = 12 + d * h, ngoai = `${g(y - d * r)}`; if (!v) return `V${ngoai}A${R} ${R} 0 0 1 ${g(p)} ${g(y)}H${g(q)}A${R} ${R} 0 0 1 ${g(q + s * r)} ${ngoai}`; const e = y + (d * v) / 0.75, m = Math.min(0.7, v / 0.75 / (0.34 * W)), k = 0.5523 + 0.12 * m, cao = Math.min(h, r * (1 + m)), vai = (q, c) => [`${g(q + c * r)} ${g(y - d * (cao - k * (cao - m * r)))}`, `${g(q + c * r * k)} ${g(y - d * m * r * k)}`], [P1, P2] = vai(p, -s), [Q1, Q2] = vai(q, s), dau = g(y - d * cao); return `V${dau}C${P1} ${P2} ${g(p)} ${g(y)}C${g(p + s * 0.34 * W)} ${g(e)} ${g(q - s * 0.34 * W)} ${g(e)} ${g(q)} ${g(y)}C${Q2} ${Q1} ${g(q + s * r)} ${dau}`; };
  return `M${g(a)} 12${mat(tren, -1, x0, x1, 1)}${mat(duoi, 1, x1, x0, -1)}Z`;
};
/** ep: mốc đầu là lúc túi bắt đầu nở lại, trước đó túi bẹp đúng theo hai tấm. ep, tren, duoi, phoi: mốc của túi; vT, vD: mốc tấm trên, tấm dưới đi vào trong (âm là văng ra), túi phồng tới đâu thì tấm phải nhường tới đó (khe 0,6); cT, cD: tấm cong lên ra phía ngoài; nT, nD: góc nghiêng. */
export const epHoi = (dur, { ep, tren, duoi, phoi = 0, vT, vD, cT, cD, nT = "0L 0", nD = "0L 0", nac = 0.5 }) => {
  const [e0, t1, d1, a, c, ca, cb] = [ep, tren, duoi, vT, vD, cT, cD].map((m) => doc("tx", m, dur)), NHA = parseFloat(ep), e = (t) => (t < NHA ? Math.max(0, Math.min(a(t + 13), c(t + 13)) - 2.0667) : e0(t)), han = (q) => (t) => Math.min(...[-12, -6, 0, 6, 12].map((u) => 2.0667 + e(t + u) - q(t + u))); // xét cả dáng ngay trước và ngay sau
  const yT = thua(ghi((t) => Math.min(a(t), han((z) => Math.max(0, t1(z) - ca(z)))(t)), dur)), yD = thua(ghi((t) => -Math.min(c(t), han((z) => Math.max(0, d1(z) - cb(z)))(t)), dur));
  const P = dangNe(dur, "t", (t) => [e, t1, d1].map((q) => nacNhanh(q, nac)(t)), [MIN, MIN, MIN]), A = dangNe(dur, "a", (t) => [ca(t)], [0.45], { up: "tamt", tranh: [yT] }), B = dangNe(dur, "b", (t) => [cb(t)], [0.45], { up: "tamd", tranh: [yD] });
  const vach = (c0) => lopGon(A, ([q]) => vachCong(5, 19, 3, -q), "net", c0) + lopGon(B, ([q]) => vachCong(5, 19, 21, q), "net", c0);
  return { spec: spec(dur, { ...P.bp, ...A.bp, ...B.bp, tamt: { o: "12 3", ty: yT, r: nT }, tamd: { o: "12 21", ty: yD, r: nD } }, { tron: true }), ve: {
    outline: lopGon(P, (v) => tui(v, 0, phoi), "net") + vach(2), "outline-duo": mo(0.3, lopGon(P, (v) => tui(v, 0, phoi), "mang", 2)) + lopGon(P, (v) => tui(v, 0, phoi), "net") + vach(1),
    fill: lopGon(P, (v) => tui(v, 1, phoi), "mang") + vach(2), "fill-duo": mo(0.4, vach(2)) + lopGon(P, (v) => tui(v, 1, phoi), "mang"),
  } };
};
export default {
  y: "Ép túi hơi: hai vạch là hai tấm ép nhấc ra một chút rồi kẹp sập vào, khối giữa bẹp dí còn hơn một nửa, hơi dồn lên phồng bụng trên hất tấm trên cong vút bật ra, rồi dồn xuống phồng bụng dưới hất tấm dưới bật theo sau một nhịp, khối xẹp về phẳng, hai tấm đậu lại",
  ...epHoi(920, {
    ep: "375L 2.23, 500S -.5, 700S 0", tren: "370L 0, 465O 1.9, 480L 1.9, 575S 0", duoi: "475L 0, 575O 1.9, 600L 1.9, 740S 0",
    vT: "120S -.9, 150L -.9, 275G 4.3, 375L 4.3, 490S -.5, 530L -.5, 680S .4, 820S 0", vD: "120S -.9, 150L -.9, 275G 4.3, 475L 4.3, 585O -.5, 620L -.5, 760S .4, 860S 0",
    cT: "385L 0, 460O 1.15, 570S -.5, 690S 0", cD: "490L 0, 570O 1.15, 665S -.5, 780S 0",
  }),
};
