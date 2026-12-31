import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/user-short-hair-3.mjs";
const LEN = "200G 1.95, 250L 1.95, 400O -3.4, 520L -3.2, 685G 1.2, 870G 0", XO = "250L 0, 400O 6, 520S -6, 690G 1.5, 850G 0";
// Khối tóc nghiêng quanh chân tóc đang nhìn thấy (y 8,4) chứ không quanh gốc của chính nó, nên chân tóc không trượt khỏi vòng đầu khi tóc vọt lên.
const len = doc("ty", LEN, 960), xo = doc("k", XO, 960), bu = (t) => -Math.tan((xo(t) * Math.PI) / 180) * (0.4 - len(t));
export default {
  y: "Mái tóc vuông bị ấn bẹp dí, cả người lún theo, vừa buông tay thì khối tóc bật vọt lên cao như cột lò xo, kéo người rướn thẳng, ngọn tóc chao sang bên rồi tụt xuống bẹp một cái, đứng vuông vức lại",
  spec: spec(960, {
    dau: { o: "12 14.6667", ty: "200G 1.2, 250L 1.2, 390O -1.2, 510L -1.2, 680G .7, 830G 0", r: "250L 0, 400O 3, 510S -3, 690G 1, 830G 0" },
    toc: { o: "12 8", up: "dau", ty: LEN, k: XO, tx: ghi(bu, 960) },
    vai: { o: "12 22.3333", sy: "200G .81, 250L .81, 390O 1.12, 510L 1.12, 680G .86, 830G 1", sx: "200G 1.06, 250L 1.06, 390O .95, 510L .95, 680G 1.03, 830G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
