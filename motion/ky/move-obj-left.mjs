import { spec, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { hinhTheo } from "./follow-obj-down.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
export const H = hinhTheo([-1, 0], true);
// Tấm đứng uốn thành cung tròn, chiều dài tim tấm giữ nguyên, bề dày luôn đúng: như tấm cong của follow-obj-down nhưng thuộc tính nằm chung ở nhóm và nấc thưa hơn nên nhẹ bằng nửa. c dương: bụng phồng về phía mũi tên (trái), hai đầu ghì lại phía sau.
const so = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1."), [CX, CY] = H.vat.tam, L0 = H.vat.dai / 2;
const tam = (no) => ([c]) => {
  const D = 2 + no, B = 1.3333 + no, R = L0 + no, k = `${so(B)} ${so(B)} 0 0 1`;
  if (!c) return `M${so(CX - D)} ${so(CY - R + B)}a${k} ${so(B)} ${so(-B)}h${so(2 * (D - B))}a${k} ${so(B)} ${so(B)}v${so(2 * (R - B))}a${k} ${so(-B)} ${so(B)}h${so(2 * (B - D))}a${k} ${so(-B)} ${so(-B)}Z`;
  let x = 0, y = 2; for (let i = 0; i < 40; i++) { const m = (x + y) / 2; if ((L0 * (1 - Math.cos(m))) / m < Math.abs(c)) x = m; else y = m; }
  // Bốn góc là cung tròn tiếp xúc đúng với mặt cong và với hai đầu tấm (đầu tấm nằm trên tia đi qua tâm cong), nên bản tô không có bướu ở mặt lõm. n: phía mặt tấm (-1 trước, 1 sau), u: đầu trên (-1), dưới (1).
  const r = L0 / x, h = Math.sign(c), P = (m, g) => `${so(CX + h * (r - m * Math.cos(g)))} ${so(CY + m * Math.sin(g))}`, A = (b, s, den) => `A${so(b)} ${so(b)} 0 0 ${s} ${den}`, s = c > 0 ? 1 : 0;
  const mat = (n) => { const lom = n * h > 0, m = lom ? r - D : r + D, t = lom ? m + B : m - B; return { m, g: R / r - Math.asin(B / t), dau: Math.sqrt(t * t - B * B) }; }, T = mat(-1), S = mat(1);
  return `M${P(T.m, -T.g)}${A(B, 1, P(T.dau, -R / r))}L${P(S.dau, -R / r)}${A(B, 1, P(S.m, -S.g))}${A(S.m, 1 - s, P(S.m, S.g))}${A(B, 1, P(S.dau, R / r))}L${P(T.dau, R / r)}${A(B, 1, P(T.m, T.g))}${A(T.m, s, P(T.m, -T.g))}Z`;
};
/** Đuôi mũi tên dính vào giữa tấm (khe 0,4 khi lui - duoi = 1,6), kéo tấm phồng theo rồi bứt ra. tam: { lui: cả tấm đi theo mũi, cong }; cong về 0 trước khoảng 78% lượt. */
export const but = (dur, ten, { lui, cong }) => {
  const c = doc("tx", cong, dur), am = lui.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${-v}`; }).join(", "), P = dangNe(dur, "v", (t) => [c(t)], [0.4], { up: "vat", o: H.vat.tam.join(" "), tranh: [lui] });
  const to = (m, no) => lopDang(P, tam(no), "mang", m), nv = lopDang(P, tam(0), "net");
  return {
    spec: spec(dur, { vat: { o: H.vat.tam.join(" "), tx: am }, ...P.bp, ...nhe(tenKeo(dur, H.ten, ten)) }, { tron: true }),
    ve: noi({ outline: nv + veTen(H.ten, 2), "outline-duo": mo(0.3, to(2, 0)) + nv + veTen(H.ten, 1), fill: to(1, 1) + veTen(H.ten, 2), "fill-duo": mo(0.4, to(2, 1)) + veTen(H.ten, 1) }, H.ten),
  };
};
export default {
  y: "Mũi tên lùi lại cho đuôi dính chặt vào tấm cao su như đầu hút thông tắc, rồi giằng ra, bụng tấm bị kéo phồng theo đuôi, hai đầu tấm ghì lại phía sau, căng hết cỡ thì bựt một cái, mũi tên văng đi, tấm quất ngược lại rồi rung tắt dần",
  ...but(940, {
    mui: "130S -1.5, 155L -1.5, 300S 1, 322L 1, 385O 1.5, 490L 1.5, 680G -.35, 840G 0", duoi: "130S -1.6, 155L -1.6, 300S 1.3, 322L 1.3, 395O 3.3, 490L 3.3, 690G -.35, 850G 0", cup: "155L 0, 300S 12, 322L 12, 390O -8, 490L -8, 660G 0",
  }, { lui: "155L 0, 300S 2.9, 322L 2.9, 425S -1.1, 540S .5, 660S -.15, 760S 0", cong: "155L 0, 300S 3.2, 322L 3.2, 400O -2.4, 425L -2.4, 530S 1.2, 630S -.5, 710S 0" }),
};
