import { spec } from "./_td.mjs";
import goc, { chemTag } from "../ky/tag-slash.mjs";
const DUR = 960, xa = (k) => `90L 0, 230G ${2.4 * k}, 330L ${2.4 * k}, 420F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho tấm nhãn liền lại và đu hẳn lên quanh lỗ xỏ dây, nhãn vừa đu về thì vạch lao xuống chém phập, nửa mũi đứt lìa rơi văng chéo ra ngoài, nửa còn treo trên dây nhẹ bẫng bật ngược lên cao, rồi hai nửa khép lại",
  spec: spec(DUR, chemTag(DUR, { a: 330, b: 425, dua: "90L 0, 238O -16, 268L -16, 392S 0", roi: { r: 11, x: 4.5, y: 2.6 }, giat: -11, dai: 140, giu: 35, ve: 200, xa: { tx2: xa(1), ty2: xa(-1) } }), { tron: true }),
  ve: goc.ve,
};
