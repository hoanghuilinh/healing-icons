import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/cloud.mjs";
const DUR = 1080;
// Hai đầu mây đi riêng: gió đẩy đầu phải đi trước, đuôi trái bị kéo theo sau, mây dài ra rồi dồn lại. Mây rộng 21,33 quanh x = 12.
const dau = doc("tx", "160S -1.5, 195L -1.5, 445O 3.9, 540S 4, 900S -.5, 1040S 0", DUR), duoi = doc("tx", "160S -.4, 220L -.4, 520S 5.1, 590S 4.9, 870S -.9, 1040S 0", DUR);
const dai = (t) => 1 + (dau(t) - duoi(t)) / 21.3333;
export default {
  y: "Gió thổi tới: mây co lại chịu gió, đầu mây bị cuốn vọt sang phải kéo cả đám dài ra và ngả theo, đuôi mây đuổi kịp dồn phồng lên, hết gió thì mây lững lờ trôi về",
  spec: spec(DUR, {
    root: { o: "12 20", tx: ghi((t) => (dau(t) + duoi(t)) / 2, DUR), sx: ghi(dai, DUR), sy: ghi((t) => dai(t) ** -0.8, DUR), k: "160S 3, 200L 3, 360S -9, 560S 5, 800S -2, 1000S 0", ty: "160G 0, 400S -1.4, 620S -.9, 940S 0" },
  }),
  ve: goc.ve,
};
