import { spec, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { hinhTheo } from "./follow-obj-down.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
export const H = hinhTheo([0, -1], true);
// Tấm là dây ná cao su: hai đầu giữ ngang chỗ cũ, giữa bị kéo võng thành chữ V bo tròn (không phải cung tròn như tấm đệm của follow-obj-down), dài thêm bằng toạ độ nên bề dày luôn đúng 4.
// s: giữa tấm võng xuống bao nhiêu so với hai đầu (âm là bật vồng lên).
const so = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), [CX, CY] = H.vat.tam, R0 = 8.3333, GAP = 5.5;
const day = (no) => ([s]) => {
  const D = 2 + no, B = 1.3333 + no, k = `A${so(B)} ${so(B)} 0 0`;
  if (!s) return `M${so(CX - R0 - no + B)} ${so(CY - D)}H${so(CX + R0 + no - B)}${k} 1 ${so(CX + R0 + no)} ${so(CY - D + B)}V${so(CY + D - B)}${k} 1 ${so(CX + R0 + no - B)} ${so(CY + D)}H${so(CX - R0 - no + B)}${k} 1 ${so(CX - R0 - no)} ${so(CY + D - B)}V${so(CY - D + B)}${k} 1 ${so(CX - R0 - no + B)} ${so(CY - D)}Z`;
  const h = Math.sign(s), dai = (a) => (R0 - GAP * Math.sin(a)) / Math.cos(a), vong = (a) => GAP * (1 - Math.cos(a)) + dai(a) * Math.sin(a);
  let x = 0, y = 1.2; for (let i = 0; i < 40; i++) { const m = (x + y) / 2; if (vong(m) < Math.abs(s)) x = m; else y = m; }
  const S = Math.sin(x), C = Math.cos(x), e = dai(x) + no, tam = Math.abs(s) - GAP;
  const P = (b, t, n) => `${so(CX + b * ((GAP + n) * S + t * C))} ${so(CY + h * (tam + (GAP + n) * C - t * S))}`, A = (r, w, den) => `A${so(r)} ${so(r)} 0 0 ${h > 0 ? w : 1 - w} ${den}`;
  return `M${P(-1, 0, -D)}${A(GAP - D, 0, P(1, 0, -D))}L${P(1, e - B, -D)}${A(B, 1, P(1, e, B - D))}L${P(1, e, D - B)}${A(B, 1, P(1, e - B, D))}L${P(1, 0, D)}${A(GAP + D, 1, P(-1, 0, D))}L${P(-1, e - B, D)}${A(B, 1, P(-1, e, D - B))}L${P(-1, e, B - D)}${A(B, 1, P(-1, e - B, -D))}Z`;
};
const CHAM = 1.6; // đuôi tên hạ chừng này thì chạm mặt tấm (khe còn 0,4)
/** keo: mốc đuôi tên bị kéo xuống (dương là xuống), tới lúc tha; vong: mốc võng của tấm từ lúc tha; nhac: hai đầu tấm nhấc lên bao nhiêu phần của độ võng; buong: lúc đuôi tên rời tấm; duoi: mốc đuôi tên từ lúc đó (dương là lên). */
export const na = (dur, { keo, tha, vong, nhac, buong, mui, duoi, cup }) => {
  const K = doc("tx", keo, dur), V = doc("tx", vong, dur), U = doc("tx", duoi, dur), S = (t) => (t <= tha ? Math.max(0, K(t) - CHAM) / (1 - nhac) : V(t)), giua = (t) => S(t) * (1 - nhac);
  const o = H.vat.tam.join(" "), vat = nhe({ vat: khung(dur, o, undefined, (t) => ({ ty: -nhac * S(t) })) }).vat, P = dangNe(dur, "v", (t) => [S(t)], [0.45], { up: "vat", o, tranh: [vat.ty] });
  const to = (m, no) => lopDang(P, day(no), "mang", m), nv = lopDang(P, day(0), "net");
  return {
    spec: spec(dur, { vat, ...P.bp, ...nhe(tenKeo(dur, H.ten, { mui, cup, duoi: ghi((t) => (t <= tha ? -K(t) : t <= buong ? -giua(t) - CHAM : U(t)), dur) })) }, { tron: true }),
    ve: noi({ outline: nv + veTen(H.ten, 2), "outline-duo": mo(0.3, to(2, 0)) + nv + veTen(H.ten, 1), fill: to(1, 1) + veTen(H.ten, 2), "fill-duo": mo(0.4, to(2, 1)) + veTen(H.ten, 1) }, H.ten),
  };
};
export default {
  y: "Tấm là dây ná cao su: mũi tên tì đuôi vào giữa dây rồi bị kéo lùi xuống, dây võng nhọn thành chữ V, ghì căng thêm một chút, buông tay thì dây bật thẳng hất mũi tên vọt lên, dây vồng quá đà rồi rung tắt dần",
  ...na(940, {
    keo: "205S 3.05, 275S 3.25", tha: 275, vong: "275L 3.3, 350F -.5, 402O -2.5, 510S 1.5, 615S -.8, 710S .3, 790S 0", nhac: 0.5, buong: 350,
    mui: "205S -2.5, 275S -2.8, 350F .5, 405O 1.7, 510L 1.7, 700G -.35, 850G 0", duoi: "350L -1.35, 455O 3.9, 510L 3.9, 710G -.35, 860G 0", cup: "205S 6, 275S 9, 395O -7, 500L -7, 680G 0",
  }),
};
