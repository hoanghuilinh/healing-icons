import { spec } from "./_td.mjs";
import goc, { chemDai } from "../ky/bookmark-slash.mjs";
const DUR = 960, xa = (k) => `90L 0, 230G ${2.4 * k}, 335L ${2.4 * k}, 425F 0`;
export default {
  y: "Vạch bay ra khỏi góc kéo dải vải liền lại đưa hẳn sang phải một lần, dải vừa rủ thẳng thì vạch lao xuống chém xéo, nửa dưới mang đuôi chữ V đứt lìa văng bổng ra ngoài, nửa trên còn treo giật lên, rồi hai nửa khép lại",
  spec: spec(DUR, chemDai(DUR, { a: 335, b: 430, dua: "50L 0, 210O 14, 250L 14, 395S 0", vang: { r: -19, x: 1.8, y: 0.8 }, giat: 0.9, dai: 135, giu: 35, ve: 200, cho: [18, 30], xa: { tx2: xa(1), ty2: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
