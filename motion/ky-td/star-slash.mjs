import { spec } from "./_td.mjs";
import goc, { keoSao } from "../ky/star-slash.mjs";
const DUR = 920, xa = (k) => `70L 0, 215G ${3 * k}, 300L ${3 * k}, 395F 0`;
export default {
  y: "Vạch bay khỏi góc cho ngôi sao liền lại và ngả hẳn đầu theo, sao vừa đứng thẳng thì vạch lao xuống chém phập kéo tuột nửa dưới trôi dài dọc vết cắt, nửa trên bật vọt ngược lên, rồi hai nửa trượt về khớp lại",
  spec: spec(DUR, keoSao(DUR, { a: 300, b: 400, nga: "105L 0, 240O 24, 262L 24, 366S 0", tren: 2.4, duoi: 3.5, dai: 155, giu: 40, ve: 195, xa: { tx3: xa(1), ty3: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
