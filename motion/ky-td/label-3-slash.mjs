import { spec } from "./_td.mjs";
import goc, { chemMui } from "../ky/label-3-slash.mjs";
const DUR = 960, xa = (k) => `90L 0, 230G ${2.4 * k}, 325L ${2.4 * k}, 415F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho tấm nhãn liền lại và trượt lùi hẳn ra sau lấy đà, nhãn vừa phóng tới theo mũi nhọn thì vạch lao xuống chém phập, mũi nhãn gãy lìa văng ra gục hẳn xuống, đuôi nhãn giật ngược, rồi mũi được nâng lên khớp lại",
  spec: spec(DUR, chemMui(DUR, { a: 325, b: 420, lui: { tx2: "110L 0, 240O -4.6, 268L -4.6, 398S 0" }, gay: { r: 27, x: 1.6, y: 3.4 }, giat: 0.9, dai: 140, giu: 35, ve: 200, xa: { tx2: xa(1), ty2: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
