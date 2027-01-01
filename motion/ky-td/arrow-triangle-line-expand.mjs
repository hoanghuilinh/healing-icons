import { spec } from "./_td.mjs";
import goc, { BON, treMoc } from "../ky/arrow-triangle-line-expand.mjs";
import { tamGiac } from "../ky/arrow-triangle-line-down.mjs";
import { yenNghi } from "../ky/arrow-trend-down.mjs";
const DUR = 1200;
export default {
  y: "Bốn mũi tên thu vào giữa vặn ngược lấy đà, rồi cả chùm xoay nửa vòng như chong chóng pháo hoa, mũi tên nghiêng đầu chạy trước kéo đuôi theo sau, lần lượt văng xoắn ra ngoài khung ngay trong lúc xoay, xong thu về chỗ",
  spec: spec(DUR, { root: { o: "12 12", r: "170S -16, 185L -16, 540S 186, 760S 180", deu: 180 }, yen: yenNghi(DUR), ...Object.assign({}, ...BON.map(({ p, H }, i) => { const t = (m) => treMoc(m, i * 50), v = (m) => treMoc(m, i * 15); return tamGiac(DUR, H, { mui: `150S -.5, ${t("215L -.5, 560S 5.8")}, ${v("725L 5.8, 920S -.8, 1080S 0")}`, duoi: `150S -.5, ${t("275L -.5, 600S 4.6")}, ${v("745L 4.6, 940S -.7, 1095S 0")}`, nghieng: treMoc("185L 0, 310S 20, 400L 20, 570S -5, 720S 0", i * 18) }, { p, yen: false, tam: 4 }); })) }, { tron: true }),
  ve: goc.ve,
};
