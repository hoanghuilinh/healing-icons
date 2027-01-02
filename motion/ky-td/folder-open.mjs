import { spec, doc, ghi } from "./_td.mjs";
import goc, { biaMo } from "../ky/folder-open.mjs";
const DUR = 1040, RAD = Math.PI / 180;
// Bìa đổ trên góc đáy phải bo tròn (tâm 18,28 17,67); lúc lấy đà ngả nhẹ về trái thì đứng trên góc đáy trái.
const r = doc("r", "110O -4, 135L -4, 380G 28, 465S 18, 545S 29, 590L 29, 745F 0, 820O -2.5, 920G 0", DUR);
export default {
  y: "Bìa ngả ra sau lấy đà rồi đổ hẳn sang phải trên góc đáy, miệng há toang chúc xuống như trút đồ, xóc một cái cho rơi hết, rồi sập thẳng về và miệng khép lại dáng hé",
  spec: spec(DUR, {
    root: { o: "18.28 17.6667", r: ghi(r, DUR), tx: "135L 0, 380G -1.5, 590L -1.5, 745F 0", ty: ghi((t) => (r(t) < 0 ? 12.57 * Math.sin(r(t) * RAD) : 0), DUR) },
    ...biaMo([["110G", -0.6, -0.4], ["150L", -0.6, -0.4], ["380F", 2.5, -0.9], ["465S", 1.9, -0.7], ["545S", 2.9, -1.3], ["590L", 2.9, -1.3], ["750F", -0.5, -0.4], ["880G", 0, 0]], DUR),
  }, { tron: true }),
  ve: goc.ve,
};
