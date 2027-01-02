import { spec } from "./_td.mjs";
import goc from "../ky/circle-user.mjs";
// Vòng bán kính 10,667 lăn không trượt: cứ 1 đơn vị ngang là 5,37 độ. Người bên trong quay thêm quanh tâm vòng, trễ khoảng 70 ms.
const LAN = [[130, "S", 0.9], [375, "S", -4.5], [405, "L", -4.5], [690, "S", 4.5], [720, "L", 4.5], [900, "S", -1], [1060, "S", 0]];
const di = (k) => LAN.map(([t, e, x]) => `${t}${e} ${+(x * k).toFixed(2)}`).join(", ");
export default {
  y: "Như con lật đật: cả vòng tròn lăn hẳn sang trái, bật lăn vọt sang phải quá mép khung, người bên trong bị rớt lại rồi văng nghiêng theo sau, lắc nhỏ dần rồi đứng thẳng",
  spec: spec(1100, {
    root: { o: "12 12", tx: di(1), r: di(5.37) },
    than: { o: "12 12", r: "150S -2, 280S 7, 455S -9, 560S -9, 770S 10, 960S -3, 1090S 0" },
    dau: { o: "12 10.3333", up: "than", tx: "170S -.2, 290S .7, 470S -1, 590S -.7, 780S 1, 975S -.3, 1095S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
