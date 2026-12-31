import { spec } from "./_td.mjs";
import goc, { chemDinh } from "../ky/pin-tack-slash.mjs";
const DUR = 1040, xa = (k) => `90L 0, 230G ${2.4 * k}, 445L ${2.4 * k}, 528F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho đinh ghim liền lại, đinh nghiêng người nhổ bổng lên khỏi mặt giấy rồi cắm phập xuống, vừa cắm chặt thì vạch lao xuống chém ngang, mũ đinh văng lên cùng vạch, đế đinh còn cắm kim đổ rạp sang phải quanh mũi kim, rồi hai nửa khép về khớp lại",
  spec: spec(DUR, chemDinh(DUR, { a: 445, b: 538, nhac: "105L 0, 245O -5, 272L -5, 360F 1.3, 390L 1.3, 455G 0", nga: "105L 0, 250O -10, 272L -10, 360F 0", do_: 27, hat: 1.9, dai: 135, giu: 35, ve: 195, xa: { tx2: xa(1), ty2: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
