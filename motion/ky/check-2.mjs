import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin, veNet } from "./v-shaped-arrow-down.mjs";
// ===== Dùng chung: dấu tích vẽ liền một đường, hai nhánh uốn quanh khuỷu =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), RAD = Math.PI / 180;
/** Một nhánh từ khuỷu E ra ngọn. N: ba điểm [c1, c2, ngọn] (nhánh thẳng chỉ cần [ngọn]); q: chiều mở (1 là thuận kim đồng hồ). m: mở thêm (độ); c: ngọn cong thêm về phía mở (độ); l: dài gấp mấy. */
export const nhanh = ([ex, ey], N, q, m, c, l = 1) => {
  const B = N.at(-1), P = N.length > 1 ? N : [1 / 3, 2 / 3, 1].map((k) => [ex + (B[0] - ex) * k, ey + (B[1] - ey) * k]), L = Math.hypot(B[0] - ex, B[1] - ey);
  const D = P.map(([x, y]) => { const dx = x - ex, dy = y - ey, g = q * (m + (c * Math.hypot(dx, dy)) / L) * RAD; return [ex + l * (dx * Math.cos(g) - dy * Math.sin(g)), ey + l * (dx * Math.sin(g) + dy * Math.cos(g))]; });
  return N.length > 1 || Math.abs(c) >= 0.5 ? D : [D[2]];
};
const di = (P) => `${P.length > 1 ? "C" : "L"}${P.map((p) => p.map(s).join(" ")).join(" ")}`;
/** Nối đầu nhánh ngắn, khuỷu, ngọn nhánh dài thành một đường. */
export const noiTich = (E, A, B) => `M${A.at(-1).map(s).join(" ")}${di(A.length > 1 ? [A[1], A[0], E] : [E])}${di(B)}`;
/** H: { nghi: đường lúc nghỉ, E: khuỷu, A, B: nhánh ngắn, nhánh dài }; dáng [ma, ca, mb, cb, lb - 1]: hai nhánh mở, cong và nhánh dài dài thêm. */
export const hinhTich = ({ nghi, E, A, B }) => (v) => (v.every((x) => !x) ? nghi : noiTich(E, nhanh(E, A, -1, v[0], v[1]), nhanh(E, B, 1, v[2], v[3], 1 + v[4])));
/** than: mốc dời, nghiêng cả dấu quanh khuỷu; nhip: { ma, ca, mb, cb, l } mốc uốn hai nhánh (l: nhánh dài dài thêm bao nhiêu phần). */
export const mocTich = (dur, H, than, nhip, nac = [1.2, 1.5, 1.2, 1.5, 0.015]) => {
  const f = ["ma", "ca", "mb", "cb", "l"].map((k) => (nhip[k] ? doc("tx", nhip[k], dur) : () => 0)), o = H.E.join(" ");
  const F = dangNe(dur, "v", nacMin(dur, f, nac, [0.4, 0.6, 0.25, 0.4, 0.004]), [0.1, 0.1, 0.1, 0.1, 0.002], { o, up: "c", tranh: Object.values(than) });
  return { spec: spec(dur, { c: { o, ...than }, ...F.bp }, { tron: true }), ve: veNet(F, hinhTich(H)) };
};
export const H = { nghi: "M3.6667 12.6667L8.6667 17.6667L20.3333 6", E: [8.6667, 17.6667], A: [[3.6667, 12.6667]], B: [[20.3333, 6]] };
export default {
  y: "Ký nhanh một nét: ngòi bút nhún xuống ở nét ngắn, nét dài rạp cong xuống, rồi cổ tay quất vọt lên quá tay, ngọn nét đá cong sang phải như đuôi chữ ký, nhấc cả dấu khỏi giấy rồi buông về",
  ...mocTich(820, H, {
    ty: "140S 1.3, 175L 1.3, 355S -1.4, 415L -1.4, 610S .25, 750G 0",
  }, {
    ma: "140S 6, 175L 6, 340S -11, 415L -11, 610S 2, 750G 0", mb: "140S 2, 180L 2, 355S -24, 415L -24, 620S 3, 770G 0",
    cb: "140S -7, 205L -7, 390S 26, 430L 26, 630S -5, 770G 0", l: "140S -.05, 170L -.05, 355S .17, 415L .17, 610S -.02, 750G 0",
  }),
};
