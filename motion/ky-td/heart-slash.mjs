import { spec } from "./_td.mjs";
import goc, { truotTim } from "../ky/heart-slash.mjs";
const DUR = 920, xa = (k) => `110L 0, 225G ${2.2 * k}, 285L ${2.2 * k}, 375F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho quả tim liền lại và ngả hẳn ra, vừa đứng thẳng thì vạch lao xuống chém phập, hai nửa tim trượt văng ngược chiều nhau dọc vết cắt, nửa trên tuột xuống, nửa dưới vọt lên, rồi trượt về khớp lại",
  spec: spec(DUR, truotTim(DUR, { a: 285, b: 385, nga: "102L 0, 215O -12, 240L -12, 350S 0", tren: 2.6, duoi: 2.6, dai: 150, giu: 45, ve: 190, n1: [14.3, 14.4, "duoi", 15.3], n2: [6.6, 9.6, "duoi", 9.4, 6.4], xa: { tx2: xa(1), ty2: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
