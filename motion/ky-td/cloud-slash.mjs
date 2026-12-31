import { spec } from "./_td.mjs";
import goc, { chemMay } from "../ky/cloud-slash.mjs";
const DUR = 940;
const { vach, ...con } = chemMay(DUR, { a: 365, b: 460, khoa: [105, 235], co: 1, ra: 3, xoay: 15, giat: 1.4 }, { tx2: "95L 0, 250S -4, 270L -4, 455S 0", ty2: "95L 0, 250S -2.6, 270L -2.6, 455S 0", sy2: "95L 1, 250S 1.06, 270L 1.06, 455S 1" });
const xa = (k) => `60L 0, 205G ${2.6 * k}, 365L ${2.6 * k}, 448F 0`;
export default {
  y: "Vạch bay ra khỏi góc cho đám mây liền lại dạt hẳn lên bên trái, mây vừa trôi về tới thì vạch lao xuống chém phập chặn ngang, nửa trên giật lùi, nửa dưới đứt lìa rơi xoay ra xa, rồi hai nửa khép lại",
  spec: spec(DUR, { ...con, vach: { ...vach, tx2: xa(1), ty2: xa(-1) } }, { tron: true }),
  ve: goc.ve,
};
