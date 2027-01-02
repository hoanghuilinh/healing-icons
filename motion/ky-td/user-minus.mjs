import { spec, doc } from "./_td.mjs";
import goc from "../ky/user-minus.mjs";
import { thieu, moc, hinh, roi } from "./_vien.mjs";
const DUR = 980, DAI = 15;
// [lúc, đường cong, đầu trái, đầu phải]: thu ngắn, quét dài sang trái, rồi co về.
const MOC = [[0, "L", 16.3333, 23], [130, "O", 18.6, 23.9], [165, "L", 18.6, 23.9], [330, "G", 9.3, 22.4], [470, "L", 9.3, 22.4], [630, "G", 18, 24], [690, "L", 18, 24], [850, "G", 16.3333, 23]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", "), TY = "60L 0, 205S 3.5, 480L 3.5, 640G 0";
const HAI = thieu([18.0707, 15.6673], [12.8669, 21.6283]);
const nguoi = { o: "4.5 21.6667", r: `222L 0, 395O -26, 475L -27, ${roi(475, 645, -27, 0)}, 725O 4, 850G 0`, tx: "222L 0, 395O -2.2, 475L -2.3, 645S 0", ty: "222L 0, 395O -.6, 475L -.6, 645F 0" };
const vai = { o: "12 22.6667", up: "nguoi", sy: "645L 1, 690O .88, 790G 1.03, 890G 1" };
const a = doc("tx", MOC.slice(1).map(([t, e, x]) => `${t}${e} ${x - 16.3333}`).join(", "), DUR), b = doc("tx", MOC.slice(1).map(([t, e, , x]) => `${t}${e} ${x - 23}`).join(", "), DUR), y = doc("ty", TY, DUR);
export default {
  y: "Dấu trừ thu lại rồi quét dài sát đất sang trái, xúc hổng chân làm người ngã ngửa nghiêng hẳn, dấu trừ rút về thì người bật dậy, nhún một cái rồi đứng thẳng",
  spec: spec(DUR, {
    tru: { o: "19.6667 19.6667", tx: theo((l, r) => r - 23), ty: TY, d: theo((l, r) => 1 - (r - l) / DAI), op: `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0` },
    yen: { o: "19.6667 19.6667", op: `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1` },
    nguoi, vai, dau: { o: "12 6", up: "nguoi", tx: "232L 0, 310O 1.2, 430G -.8, 490L -.8, 600G .6, 740G -.4, 860G 0", ty: "640L 0, 695O 1.5, 800G -.4, 900G 0" },
    ...moc(DUR, HAI, vai, nguoi, (t) => [[[16.3333 + a(t), 19.6667 + y(t)], [23 + b(t), 19.6667 + y(t)]]]),
  }, { tron: true }),
  ve: hinh(goc.ve, HAI, (s) => s.replaceAll("M23 19.6667H13.6667", `M23 19.6667H${23 - DAI}`)),
};
