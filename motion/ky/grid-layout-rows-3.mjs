import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
import { vachKhoet } from "./grid-layout-3.mjs";
// Bể nước: khung là bể, hai vạch p (trên), q (dưới) là mặt nước. Mặt nước nghiêng bằng XIÊN DỌC (hai đầu vạch trượt thẳng đứng dọc vách, không rời vách): r và k cùng một góc thì bằng đúng skewY, sx bù phần ngắn lại.
// Bản tô: ba tấm xén bằng mặt nạ trượt đi theo p, q nên khe luôn 2, góc luôn bo, không có nấc nào.
const BE = [2.6667, 2, 21.3333, 22], KHOI = oBo(BE, 2.3333);
const [P0, P1] = vachKhoet("p", BE, 8.3333), [Q0, Q1] = vachKhoet("q", BE, 15.6667);
const VIEN = net("khung", "M20.3333 19.6667V4.3333C20.3333 3.597 19.7364 3 19 3L5 3C4.2636 3 3.6667 3.597 3.6667 4.3333V19.6667C3.6667 20.4031 4.2636 21 5 21H19C19.7364 21 20.3333 20.4031 20.3333 19.6667Z");
const nuoc = (c) => net("p", "M20.3333 9H3.6667", c) + net("q", "M20.3333 15H3.6667", c), tam = (lo, id, c) => khoet(lo, mang("khung", KHOI, c), id);
const VE = {
  outline: nuoc(2) + VIEN,
  "outline-duo": mo(0.3, khoet(den("p", "M-20-20H44V9H-20Z") + den("q", "M-20 15H44V44H-20Z"), mang("khung", "M3.6667 3.3333H20.3333V20.6667H3.6667Z", 2), "n")) + VIEN + nuoc(1),
  fill: tam(P1 + Q0, "b", 2) + tam(P0, "a") + tam(Q1, "c"), "fill-duo": mo(0.4, tam(P1 + Q0, "b", 2)) + tam(P0, "a") + tam(Q1, "c"),
};
/** Kênh xiên dọc quanh trục đứng x = 12: a là dãy mốc góc nghiêng (ms). */
export const xienDoc = (dur, a) => { const f = doc("r", a, dur); return { r: a, k: a, sx: gonMoc((t) => 1 / Math.cos((f(t) * Math.PI) / 180), dur, 0.002, nutCua(a), 1, 4) }; };
/** root: kênh cả bể, đã là ms; p, q: góc nghiêng mặt nước so với bể (dương là đầu phải xuống); pty, qty: mặt nước dềnh. Mốc p, q đếm bằng khung 60 Hz. */
export const beNuoc = (dur, { root, p, q, pty, qty }) => {
  const mat = (o, a, ty) => ({ o, ...xienDoc(dur, k60(a)), ...(ty ? { ty: k60(ty) } : {}) });
  return { spec: spec(dur, { root, khung: { o: "12 12" }, p: mat("12 8.6667", p, pty), q: mat("12 15.3333", q, qty) }), ve: VE };
};
export default {
  y: "Bể nước lắc: cả bể chao sang phải, hai mặt nước ở lại nằm ngang rồi dồn quá lên phía vách, bể trả về thì nước sánh ngược sang bên kia, lớp dưới trễ hơn lớp trên, nhỏ dần rồi lặng ngang",
  ...beNuoc(950, {
    root: { o: "12 12", r: k60("5S -2.5, 15S 10, 18L 10, 27S -6, 36S 2, 45S 0") },
    p: "6S 3, 16S -9.5, 20S -10.5, 29S 10.5, 37S -6, 44S 3, 51S 0", q: "8S 3, 18S -9.5, 22S -10, 31S 10, 39S -5.5, 46S 2.5, 53S 0",
  }),
};
