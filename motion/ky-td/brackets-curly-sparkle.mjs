import { spec } from "./_td.mjs";
import goc, { xoeNgoac } from "../ky/brackets-curly-sparkle.mjs";
const DUR = 960;
export default {
  y: "Hai ngoặc nhọn cụp cánh khép chặt lấy đốm sáng đang vặn ngược thu mình, rồi đốm bùng thật to xoay một phần tư vòng, thổi hai ngoặc văng xa ra hai phía, cánh xoè toang quanh mũi nhọn, sáng dịu thì hai ngoặc bay về khép quá một chút rồi yên",
  spec: spec(DUR, {
    ...xoeNgoac(DUR, { gap: "165S 7, 225L 7, 425S -19, 480L -19, 680G 4, 860G 0", vao: "165S 1.3, 225L 1.3, 425S -4.6, 480L -4.6, 680G .5, 860G 0" }),
    dom: { o: "12 12", deu: 90, r: "165O -30, 195L -30, 470S 99, 640G 88, 820G 90", s: "165O .6, 195L .6, 385S 1.42, 475L 1.42, 670G .92, 840G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
