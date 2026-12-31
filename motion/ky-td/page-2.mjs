import { spec } from "./_td.mjs";
import goc, { lat } from "../ky/page-2.mjs";
const DUR = 960;
export default {
  y: "Quyển sổ ngả sang phải lấy đà, trang trên lật vươn hẳn về phía mắt nhìn quanh mép trái, rồi đập phập xuống làm cả quyển sổ xoay nảy lên",
  spec: spec(DUR, {
    root: { o: "12 12", tx: "135O 1.8, 390O -.8, 460L -.8, 600F .6, 670O 2, 830G -.3, 940G 0", ty: "135O .6, 390O -.6, 460L -.6, 600F .2, 680O -2.2, 830G .4, 940G 0", r: "135O 3, 390O -5, 460L -5, 600F 1, 680O 9, 830G -1.6, 940G 0" },
    ...lat(DUR, "131L 1, 132L .82, 390O .55, 460L .55, 598F .82, 599L 1", 1.7, 1.7, [111, 616], [131, 598], [131, 132, 390, 460, 598, 599]),
  }, { tron: true }),
  ve: goc.ve,
};
