import { spec } from "./_td.mjs";
import goc, { chemSao } from "../ky/star-2-slash.mjs";
const DUR = 920, xa = (k) => `70L 0, 215G ${2.4 * k}, 300L ${2.4 * k}, 395F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho ngôi sao liền lại và vặn hẳn mình quanh tâm, vừa xoay về thẳng thì vạch lao xuống chém phập từ phía trên, cánh phải bị bổ rời văng há toang ra quanh vết cắt, nửa trên giật ngược lên, rồi hai mảnh khép lại",
  spec: spec(DUR, chemSao(DUR, { a: 300, b: 400, nga: "115L 0, 245O -28, 266L -28, 368S 0", ha: 21, giat: 6, ra: 0.5, dai: 155, giu: 40, ve: 195, xa: { tx3: xa(1), ty3: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
