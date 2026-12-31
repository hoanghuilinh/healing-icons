import { spec } from "./_td.mjs";
import goc, { chemTim } from "../ky/heart-2-slash.mjs";
const DUR = 960, xa = (k) => `70L 0, 215G ${2.4 * k}, 335L ${2.4 * k}, 425F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho quả tim liền lại, tim co thắt nhỏ hẳn, vừa nở bung ra thì vạch lao xuống chém phập, nửa mang mũi tim há toác ra như vết rách quanh múi phải, nửa trên giật ngược lên, rồi hai nửa khép vào nhau",
  spec: spec(DUR, chemTim(DUR, { a: 335, b: 435, phong: ["115L 0, 245O -.13, 300L -.13, 405F .06, 550O 0", "115L 0, 245O -.18, 300L -.18, 405F .08, 550O 0"], ha: 18, giat: 5, dai: 140, giu: 40, ve: 195, xa: { tx2: xa(1), ty2: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
