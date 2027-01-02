import { spec, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { hinhTheo } from "./follow-obj-down.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { tenNe } from "./open-external.mjs";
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
const CHAM = 1.4; // đuôi tên hạ chừng này thì chạm mặt tấm (khe còn 0,6)
/** keo: mốc đuôi tên bị kéo xuống (dương là xuống), tới lúc tha; vong: mốc võng của tấm từ lúc tha; nhac: hai đầu tấm nhấc lên bao nhiêu phần của độ võng; buong: lúc đuôi tên rời tấm; duoi: mốc đuôi tên từ lúc đó (dương là lên); buoc: nấc độ võng; ne: đuôi tên giữ khe với cả dáng tấm trước lẫn sau mỗi lần đổi dáng (tấm đổi theo khung hình 60 Hz, tên chạy liên tục). */
export const na = (dur, { keo, tha, vong, nhac, buong, mui, duoi, cup, buoc = 0.3, ne = false }) => {
  const K = doc("tx", keo, dur), V = doc("tx", vong, dur), U = doc("tx", duoi, dur), S = (t) => (t <= tha ? Math.max(0, K(t) - CHAM) / (1 - nhac) : V(t)), giua = (t) => S(t) * (1 - nhac);
  const o = H.vat.tam.join(" "), vat = nhe({ vat: khung(dur, o, undefined, (t) => ({ ty: -nhac * S(t) })) }).vat, P = dangNe(dur, "v", (t) => [S(t)], [buoc], { up: "vat", o, tranh: [vat.ty] });
  const ten = { mui, cup, duoi: ghi((t) => (t <= tha ? -K(t) : t <= buong ? -giua(t) - CHAM : U(t)), dur) }, dv = doc("ty", vat.ty, dur);
  const T = ne ? tenNe(dur, H.ten, ten, [{ P, ve: day(0), dich: (t) => [0, dv(t)], dau: "duoi" }]).bp : tenKeo(dur, H.ten, ten);
  const to = (m, no) => lopDang(P, day(no), "mang", m), nv = lopDang(P, day(0), "net");
  return {
    spec: spec(dur, { vat, ...P.bp, ...nhe(T) }, { tron: true }),
    ve: noi({ outline: nv + veTen(H.ten, 2), "outline-duo": mo(0.3, to(2, 0)) + nv + veTen(H.ten, 1), fill: to(1, 1) + veTen(H.ten, 2), "fill-duo": mo(0.4, to(2, 1)) + veTen(H.ten, 1) }, H.ten),
  };
};
export default {
  y: "Tấm là dây ná cao su: mũi tên tì đuôi vào giữa dây rồi bị kéo lùi xuống, dây võng nhọn thành chữ V, ghì căng thêm một chút, buông tay thì dây bật thẳng hất mũi tên vọt lên, dây vồng quá đà rồi rung tắt dần",
  ...na(940, {
    keo: "170S 2.9, 235S 3.1", tha: 235, vong: "235L 3.4, 310F -.5, 362O -2.5, 470S 1.5, 575S -.8, 670S .3, 750S 0", nhac: 0.5, buong: 310,
    mui: "170S -2.2, 235S -2.5, 310F .5, 365O 1.7, 480L 1.7, 680G -.35, 840G 0", duoi: "310L -1.15, 425O 3.9, 480L 3.9, 690G -.35, 850G 0", cup: "170S 6, 235S 9, 355O -7, 470L -7, 680G 0",
  }),
};
