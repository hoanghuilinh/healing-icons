import { spec, net, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { roi } from "./square-caret-down.mjs";
// ===== Dùng chung cho two-arrows-*: d là mũi dài, n là mũi ngắn. Thân và cánh là con của `chop` nên dạt, nghiêng theo cả mũi =====
/** CAC: { d, n } hình (chop, canh, duoi); ten: { d, n } mốc như `tenKeo`, thêm `tay`: cánh thứ hai (canhB) xoè thêm bao nhiêu độ ra ngoài. */
export const capTen = (dur, CAC, ten) => spec(dur, Object.assign({}, ...Object.entries(CAC).map(([k, T]) => {
  const { nghieng: _n, lech: _l, tay, ...thang } = ten[k], { can, canhA, canhB, cany } = nhe(tenKeo(dur, T, thang)), { chop } = nhe(tenKeo(dur, T, ten[k])), con = ({ tx: _x, ty: _y, ...m }) => ({ ...m, up: `${k}chop` });
  return { [`${k}chop`]: chop, [`${k}can`]: con(can), [`${k}canhA`]: con(canhA), [`${k}canhB`]: con(tay ? nhe(tenKeo(dur, T, { cup: tay })).canhB : canhB), [`${k}cany`]: cany };
})), { tron: true });
export const veCap = (CAC) => {
  const ve = (k, c) => veTen(CAC[k], c, (p, d, them) => net(k + p, d, c, them)), hai = ve("d", 2) + ve("n", 1);
  return { outline: hai, "outline-duo": ve("d", 1) + ve("n", 1), fill: hai, "fill-duo": mo(0.4, ve("n", 2)) + ve("d", 1) };
};
const doc_ = (x, y) => ({ chop: [x, y], canh: [[x - 4, y - 4], [x + 4, y - 4]], duoi: [x, 3.6667] });
export const CAC = { d: doc_(8.3333, 20.3333), n: doc_(16.3333, 14.3333) };
/** Hai chày: mỗi chày cứng, đuôi đi cùng mũi. */
export const giaGao = (dur, d, n) => capTen(dur, CAC, { d: { ...d, duoi: d.mui }, n: { ...n, duoi: n.mui } });
export default {
  y: "Giã gạo chày đôi: hai mũi khép cánh thành hai cái chày, chày ngắn nhấc lên rồi giã thẳng xuống sâu, chày dài nhấc lên đúng lúc đó rồi giã tiếp nhát nặng nhất, chày ngắn bồi thêm một nhát nhẹ, xong cả hai xoè cánh về chỗ",
  spec: giaGao(900,
    { mui: `130L 0, 235S -1.1, 265L -1.1, ${roi(265, -1.1, 365, 2.4)}, 440L 2.4, 660S -.25, 800S 0`, cup: "40L 0, 170S 18, 430L 18, 620S -4, 780S 0" },
    { mui: `105S -1.4, 120L -1.4, ${roi(120, -1.4, 240, 5)}, 275L 5, 385S -.6, 400L -.6, ${roi(400, -0.6, 485, 2.4)}, 530L 2.4, 720S -.2, 830S 0`, cup: "40L 0, 150S 18, 500L 18, 680S -4, 810S 0" }),
  ve: veCap(CAC),
};
