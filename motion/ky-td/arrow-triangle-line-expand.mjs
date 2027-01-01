import { spec } from "./_td.mjs";
import goc, { BON, treMoc } from "../ky/arrow-triangle-line-expand.mjs";
import { tamGiac } from "../ky/arrow-triangle-line-down.mjs";
import { yenNghi } from "../ky/arrow-trend-down.mjs";
const DUR = 1200;
export default {
  y: "Bốn mũi tên thu vào giữa vặn ngược lấy đà, rồi cả chùm xoay nửa vòng như pháo hoa chong chóng, từng mũi lần lượt văng ra ngoài khung, xong thu về chỗ",
  spec: spec(DUR, { root: { o: "12 12", r: "170S -16, 185L -16, 570S 186, 760S 180", deu: 180 }, yen: yenNghi(DUR), ...Object.assign({}, ...BON.map(({ p, H }, i) => { const t = (m) => treMoc(m, i * 45), v = (m) => treMoc(m, i * 15); return tamGiac(DUR, H, { mui: `150S -1.2, ${t("420L -1.2, 535F 6.6")}, ${v("725L 6.6, 920S -.8, 1080S 0")}`, duoi: `150S -.9, ${t("500L -.9, 610O 4.6")}, ${v("745L 4.6, 940S -.7, 1095S 0")}` }, { p, yen: false }); })) }, { tron: true }),
  ve: goc.ve,
};
