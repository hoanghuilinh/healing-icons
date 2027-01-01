import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/chevron-left.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 980;
// Khác bản trong khung: quất hai nhịp, xuống rồi lên, nhịp sau đẩy xa hơn.
export default {
  y: "Như cá bơi: vung đuôi lấy đà, quất xuống một nhịp đẩy dấu tới, quất ngược lên nhịp nữa phóng hẳn ra khỏi khung bên trái, cánh trên luôn đi trước cánh dưới, rồi trôi về",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "170S -3.4, 345S 3.4, 385L 3.8, 560S 9, 600L 9, 800S -.7, 940G 0",
    y: "170S .6, 340S -.7, 540S .6, 740S 0",
    mb: "165S 7.5, 320S -7, 360L -7, 515S 7, 560L 7, 740S -2.5, 900G 0",
    ma: "195S -7.5, 375S 7, 405L 7, 570S -7, 600L -7, 780S 2.5, 920G 0",
    cb: "85S -8, 165S 0, 240S 11, 340S -2, 365L -2, 435S -12, 540S 2, 650S 4, 820G 0",
    ca: "100S 8, 195S 0, 285S -11, 395S 2, 410L 2, 490S 12, 595S -2, 690S -4, 840G 0",
  }, DUR), { tron: true }),
  ve: goc.ve,
};
