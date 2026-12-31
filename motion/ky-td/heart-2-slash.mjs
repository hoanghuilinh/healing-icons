import { spec } from "./_td.mjs";
import goc, { chemTim } from "../ky/heart-2-slash.mjs";
const DUR = 900, xa = (k) => `70L 0, 215G ${2.4 * k}, 272L ${2.4 * k}, 362F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho quả tim liền lại, tim co thắt nhỏ hẳn, vừa nở bung ra thì vạch lao xuống chém phập, nửa mang mũi tim há toác ra như vết rách quanh múi phải, nửa trên giật ngược lên, rồi hai nửa khép vào nhau",
  spec: spec(DUR, chemTim(DUR, { a: 272, b: 372, phong: ["115L 0, 238O -.12, 342F .06, 487O 0", "115L 0, 238O -.16, 342F .08, 487O 0"], ha: 18, giat: 5, dai: 140, giu: 40, ve: 195, xa: { tx2: xa(1), ty2: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
