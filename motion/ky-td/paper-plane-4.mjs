import { spec } from "./_td.mjs";
import { mayGiay } from "../ky/paper-plane-2.mjs";
import goc, { MAY, khep } from "../ky/paper-plane-4.mjs";
const DUR = 1000;
export default {
  y: "Máy bay giấy khép hai cánh ép sát thân thành mũi tên hẹp, vụt hẳn ra trước, rồi xoè bung cánh rộng hết cỡ hãm lại như bung dù, trôi ngược về chỗ",
  spec: spec(DUR, mayGiay(DUR, MAY,
    { o: "12 12", tx: "210S -2.6, 230L -2.6, 400F 5.2, 490L 5.2, 740G -.9, 920G 0" },
    khep(DUR, { w: "50S 1.04, 240S .42, 420L .42, 575S 1.24, 610L 1.24, 780G .93, 920G 1", q: "240S 1.4, 420L 1.4, 575S -3.2, 610L -3.2, 780G .5, 920G 0", c: "240S .4, 420L .4, 575S -2, 610L -2, 780G .3, 920G 0" }),
  ), { tron: true }),
  ve: goc.ve,
};
