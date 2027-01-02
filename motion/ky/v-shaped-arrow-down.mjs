import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Họ v-shaped-arrow-*: cả icon chỉ một nét gập, L là chiều dài một nhánh, NUA là nửa góc mở lúc nghỉ =====
export const L = 10.0774, NUA = 55.785;
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** Nấc đổi dáng: lúc chạy nhanh bỏ qua lệch nhỏ hơn `nac`, từ `lang` (phần thời lượng) trở đi nấc mịn `min` để đoạn lắng không đứng rồi nhích. Chỉ đưa cho `dangNe`. */
export const nacMin = (dur, f, nac, min, lang = 0.66) => { let g = null; return (t) => { const v = f.map((x) => x(t)), n = t > dur * lang ? min : nac; if (!g || v.every((x) => Math.abs(x) < 1e-3) || v.some((x, i) => Math.abs(x - g[i]) > n[i])) g = v; return g; }; };
/** Một nét gập đổi dáng, màu nào cũng chung một lớp nét. */
export const veNet = (F, duong) => { const k = lopDang(F, duong, "net"); return { outline: k, "outline-duo": k, fill: k, "fill-duo": k }; };
// ===== Chiếc võng: hai đầu buộc vào hai cọc, giữa bị ngồi xuống =====
/** y: chỗ gập xuống bao nhiêu; x: hai đầu chụm vào; h: hai đầu trĩu xuống; b: hai nhánh chùng cong (dương là cong xuống, 0 là dây căng thẳng). */
const day = ([y, x, h, b]) => {
  const A = [3.6667 + x, 10 + h], P = [12, 15.6667 + y], dx = P[0] - A[0], dy = P[1] - A[1], l = Math.hypot(dx, dy), q = [(A[0] + P[0]) / 2 - (dy / l) * b * 2, (A[1] + P[1]) / 2 + (dx / l) * b * 2];
  if (!b) return `M${s(A[0])} ${s(A[1])}L12 ${s(P[1])}L${s(24 - A[0])} ${s(A[1])}`;
  return `M${s(A[0])} ${s(A[1])}Q${s(q[0])} ${s(q[1])} 12 ${s(P[1])}Q${s(24 - q[0])} ${s(q[1])} ${s(24 - A[0])} ${s(A[1])}`;
};
export const vong = (dur, { y, x, h, b }, nac = [0.14, 0.14, 0.14, 0.14]) => {
  const f = [y, x, h, b].map((m) => doc("tx", m, dur)), F = dangNe(dur, "v", nacMin(dur, f, nac, [0.05, 0.05, 0.05, 0.03]), [0.02, 0.02, 0.02, 0.02]);
  return { spec: spec(dur, F.bp, { tron: true }), ve: veNet(F, day) };
};
export default {
  y: "Chiếc võng mắc hai đầu: dây rút lên căng một chút, rồi có người ngồi phịch xuống giữa, chỗ gập bị kéo nhọn sâu xuống, hai cọc oằn chụm vào, võng nhún thêm một nhịp, người đứng dậy thì dây bật lên quá tay, chùng cong rồi về nếp cũ",
  ...vong(920, {
    y: "150S -1.5, 180L -1.5, 325S 5.4, 380S 4.6, 440S 6.2, 495L 6.2, 640S -1.2, 875S 0",
    x: "150S -.5, 200L -.5, 330S 1.5, 440S 2.1, 495L 2.1, 625S -.6, 875S 0",
    h: "180L 0, 330S .7, 440S 1.1, 495L 1.1, 620S -.5, 875S 0",
    b: "140S .55, 190L .55, 270S 0, 520L 0, 620S .65, 860S 0",
  }),
};
