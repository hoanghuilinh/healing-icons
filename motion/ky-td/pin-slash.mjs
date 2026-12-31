import { spec } from "./_td.mjs";
import goc, { chemPin } from "../ky/pin-slash.mjs";
const DUR = 960, xa = (k) => `90L 0, 230G ${2.4 * k}, 345L ${2.4 * k}, 430F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho cây ghim liền lại, ghim ngả rạp ra, vừa đứng thẳng lại thì vạch lao xuống chém phập, nửa trên trượt dài theo mặt cắt như khúc cây bị đốn, chân ghim còn cắm đất bật ngả hẳn ra, rồi nửa trên được kéo về khớp lại",
  spec: spec(DUR, chemPin(DUR, { a: 345, b: 440, nga: "100L 0, 245O -12, 275L -12, 400S 0", truot: 3.4, do_: 16, dai: 140, giu: 35, ve: 195, xa: { tx2: xa(1), ty2: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
