import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Dùng chung cho grid-layout* khung liền (Fill là hai tấm rời cách nhau khe trắng 2): vách ngăn chạy, hai tấm hai bên dài ra, ngắn đi, góc luôn tròn đều. =====
//   vachKhoet(part, [x0, y0, x1, y1], giua, { doc, bo }): hai mặt nạ [tấm trước, tấm sau] đi liền theo bộ phận `part` (chỉ cần tx hoặc ty, không có nấc nào).
//   Tham số 2: mép ngoài của cả khoang gộp hai tấm; giua: toạ độ giữa khe; doc: true khi vách đứng (chạy ngang). Tấm vẽ bằng đường bao cả khoang: khoet(mặt nạ, mang("yen", KHOANG), "a").
//   Mỗi lần khoet trong cùng một hình cần id khác nhau. Outline: vách là một nét mang cùng bộ phận `part`; nền Outline Duo giãn bằng sy / sx theo cùng mốc (xem cuaCuon).
//   Mặt nạ nới ra ngoài hai đầu vách 4 đơn vị: nới 1 thì ở 16, 20 px còn sợi mờ dọc theo phần bị xén.
const so = (n) => +n.toFixed(4);
export const vachKhoet = (part, [x0, y0, x1, y1], giua, { doc = false, bo = 2.3333 } = {}) => {
  const [a, b] = doc ? [y0, y1] : [x0, x1], p = (u, v) => (doc ? `${so(v)} ${so(u)}` : `${so(u)} ${so(v)}`);
  return [-1, 1].map((s) => {
    const m = giua + s, tai = m + s * bo, xa = giua - s * 36, q = (s > 0) !== doc ? 1 : 0, cung = (u, v) => `A${bo} ${bo} 0 0 ${q} ${p(u, v)}`;
    return den(part, `M${p(a - 4, tai)}L${p(a, tai)}${cung(a + bo, m)}L${p(b - bo, m)}${cung(b, tai)}L${p(b + 4, tai)}L${p(b + 4, xa)}L${p(a - 4, xa)}Z`);
  });
};
const TAM = (x0, y0, x1, y1) => `M${so(x1 - 2.3333)} ${y0}H${so(x0 + 2.3333)}A2.3333 2.3333 0 0 0 ${x0} ${so(y0 + 2.3333)}V${so(y1 - 2.3333)}A2.3333 2.3333 0 0 0 ${so(x0 + 2.3333)} ${y1}H${so(x1 - 2.3333)}A2.3333 2.3333 0 0 0 ${x1} ${so(y1 - 2.3333)}V${so(y0 + 2.3333)}A2.3333 2.3333 0 0 0 ${so(x1 - 2.3333)} ${y0}Z`;
const TRAI = TAM(2, 2.6667, 8, 21.3333), PHAI = TAM(10, 2.6667, 22, 21.3333), [DUOI, TREN] = [1, 0].map((i) => vachKhoet("v", [10, 2.6667, 22, 21.3333], 9.6667)[i]);
const KHUNG = "M19.6667 3.6667H4.3333C3.597 3.6667 3 4.2636 3 5V19C3 19.7364 3.597 20.3333 4.3333 20.3333H19.6667C20.4031 20.3333 21 19.7364 21 19V5C21 4.2636 20.4031 3.6667 19.6667 3.6667Z";
const vach = (c) => net("dung", "M9 3.6667V20.3333", c) + net("v", "M9 9.6667H21", c);
export const VE = {
  outline: vach(2) + net("khung", KHUNG), "outline-duo": mo(0.3, mang("cua", "M9 3.6667H19.6667C20.4025 3.6667 21 4.2641 21 5V9.6667H9V3.6667Z", 2)) + net("khung", KHUNG) + vach(1),
  fill: mang("khung", TRAI, 2) + khoet(TREN, mang("khung", PHAI), "a") + khoet(DUOI, mang("khung", PHAI), "b"),
  "fill-duo": mang("khung", TRAI) + khoet(TREN, mang("khung", PHAI), "a") + mo(0.4, khoet(DUOI, mang("khung", PHAI, 2), "b")),
};
/** v: vách ngang đi xuống bao nhiêu (số khung 60 Hz); root: cả khung. */
export const cuaCuon = (dur, v, root) => spec(dur, {
  root: Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" ? m : k60(m)])),
  v: { o: "15 9.6667", ty: k60(v) }, cua: { o: "15 3.6667", sy: k60(v.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, x) => `${c} ${+(1 + x / 6).toFixed(5)}`)) },
  khung: { o: "12 12" }, dung: { o: "12 12" },
});
export default {
  y: "Cửa cuốn: vạch ngang nhấc lên rồi sụp xuống một nấc, khựng, sụp tiếp gần kín ô dưới làm cả khung lún theo, rồi cuốn vọt lên quá mức và thả về",
  spec: cuaCuon(950, "5S -.9, 12F 3.3, 14O 2.7, 16S 3, 18L 3, 25F 6.8, 27O 6.5, 31L 6.5, 40O -2, 49S .4, 56S 0", {
    o: "12 21.3333", ty: "12L 0, 14O .6, 18S 0, 24L 0, 27O 2, 31S 1.2, 38O -1, 48S .2, 56S 0", sy: "24L 1, 27O .95, 31S 1, 38O 1.02, 48S 1", sx: "24L 1, 27O 1.04, 31S 1",
  }),
  ve: VE,
};
