import { spec } from "./_td.mjs";
import goc, { tatSao } from "../ky/star-slash.mjs";
const DUR = 940, xa = (k) => `70L 0, 215G ${3 * k}, 300L ${3 * k}, 395F 0`;
export default {
  y: "Vạch bay khỏi góc cho ngôi sao liền lại và sáng bừng lên, các cánh vươn dài ra khỏi khung, vạch lao xuống chém phập thì sao tắt phụt, hai nửa xẹp hẳn vào vạch, nín một nhịp rồi nở bung về cỡ cũ",
  spec: spec(DUR, tatSao(DUR, { a: 300, b: 400, sang: { x: "85L 1, 250S 1.17, 365L 1.15, 480G 1", y: "55L 1, 225S 1.2, 365L 1.16, 480G 1" }, tat: 0.72, dai: 135, giu: 50, ve: 195, xa: { tx3: xa(1), ty3: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
