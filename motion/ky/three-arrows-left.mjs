import { spec, net, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung cho three-arrows-left, -right, -up: ba mũi tên là một đội, mỗi mũi một họ bộ phận riêng =====
/** CAC: { chữ đầu: hình (chop, canh, duoi) }; ten: { chữ đầu: mốc như `tenKeo` }. Thân và cánh là con của `chop` nên dạt, nghiêng theo cả mũi. */
export const doiTen = (dur, CAC, ten) => spec(dur, Object.assign({}, ...Object.entries(CAC).map(([k, T]) => {
  const { nghieng: _, lech: __, ...thang } = ten[k], { can, canhA, canhB, cany } = nhe(tenKeo(dur, T, thang)), { chop } = nhe(tenKeo(dur, T, ten[k])), con = ({ tx: _x, ty: _y, ...m }) => ({ ...m, up: `${k}chop` });
  return { [`${k}chop`]: chop, [`${k}can`]: con(can), [`${k}canhA`]: con(canhA), [`${k}canhB`]: con(canhB), [`${k}cany`]: cany };
})), { tron: true });
/** Bốn style: mũi dài ở giữa (g) là màu 2 ở Outline, Fill và là mũi đậm ở Fill Duo; hai mũi kia ngược lại. */
export const veDoi = (CAC) => {
  const ve = (k, c) => veTen(CAC[k], c, (p, d, them) => net(k + p, d, c, them)), ben = Object.keys(CAC).filter((k) => k !== "g"), hai = ben.map((k) => ve(k, 1)).join("") + ve("g", 2);
  return { outline: hai, "outline-duo": ben.map((k) => ve(k, 1)).join("") + ve("g", 1), fill: hai, "fill-duo": mo(0.4, ben.map((k) => ve(k, 2)).join("")) + ve("g", 1) };
};
const ngang = (x, y) => ({ chop: [x, y], canh: [[x + 3, y - 3], [x + 3, y + 3]], duoi: [20.3333, y] });
export const CAC = { g: ngang(3.6667, 12), t: ngang(9.6667, 5.6667), d: ngang(13.6667, 18.3333) };
export default {
  y: "Đàn chim lạc hàng: con đầu đàn quạt cánh vọt lên, con trên lượn vồng ra ngoài bám theo, con út ở dưới tụt lại rồi quạt gấp hai nhịp đuổi kịp, ba con vào đúng đội hình chữ V, cùng lượn một nhịp rồi dãn hàng về chỗ",
  spec: doiTen(900, CAC, {
    g: { mui: "115S -.8, 140L -.8, 330G 2.1, 545S 2.5, 780S -.25, 875S 0", duoi: "115S -.6, 150L -.6, 350G 2.1, 560S 2.5, 790S -.2, 880S 0", cup: "115S -5, 250S 17, 390S -5, 520S 9, 700S 0" },
    t: { mui: "150S -.75, 180L -.75, 390G 2.1, 560S 2.35, 790S -.2, 880S 0", duoi: "150S -.75, 190L -.75, 405G 2.1, 570S 2.35, 790S -.2, 880S 0", cup: "150S -5, 290S 17, 430S -6, 560S 9, 740S 0", lech: "120S -.15, 300S 1.3, 470S .3, 620S .6, 800S 0" },
    d: { mui: "170S -1.3, 195L -1.3, 310G 1.8, 360S 2.1, 530G 6.4, 590S 6.5, 850S 0", duoi: "170S -1.3, 205L -1.3, 325G 1.6, 375S 2, 545G 6.4, 595S 6.5, 850S 0", cup: "170S -6, 265S 14, 350S -8, 455S 15, 570S -5, 720S 0", lech: "150S .1, 265S -1.1, 360S -.2, 455S -1.2, 590S -.2, 800S 0" },
  }),
  ve: veDoi(CAC),
};
