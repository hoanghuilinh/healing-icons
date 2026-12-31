import { spec } from "./_td.mjs";
import goc, { chieu, nga } from "../ky/gif.mjs";
const NHIP = 80, nhay = (i, [a, b, c, d]) => {
  // Khung áp chót cả ba chữ cùng bẹp một nhịp như lúc ảnh GIF quay lại đầu vòng.
  const D = [{ sy: 0.8 }, nga(-4.5, a, 1.18), nga(-8.4, b), nga(-7.2, c), nga(-2.6, d, 1.12), { sy: 0.82 }];
  return chieu(54 + i * 2 * NHIP, NHIP, [...D, ...Array.from({ length: 5 - 2 * i }, () => ({})), { ty: -1.4, sy: 1.06 }]);
};
export default {
  y: "Ba chữ G, I, F nhảy vọt lần lượt từng nấc như ảnh GIF đang chiếu, mỗi khung một dáng ngả khác nhau trên không, rơi xuống bẹp, rồi cả ba cùng nhích lên đúng một khung như lúc ảnh quay lại đầu vòng",
  spec: spec(1060, { g: { o: "5.3333 18.6667", ...nhay(0, [9, -10, 6, -4]) }, i: { o: "13 18.6667", ...nhay(1, [5, -6, -5, 3]) }, f: { o: "19 18.6667", ...nhay(2, [-8, 12, -5, 4]) } }, { tron: true }),
  ve: goc.ve,
};
