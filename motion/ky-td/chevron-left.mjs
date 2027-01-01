import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/chevron-left.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 980;
// Khác bản trong khung: quất hai nhịp, xuống rồi lên, nhịp sau đẩy xa hơn.
export default {
  y: "Như cá bơi: vung đuôi lấy đà, quất xuống một nhịp đẩy dấu tới, quất ngược lên nhịp nữa phóng hẳn ra khỏi khung bên trái, cánh trên luôn đi trước cánh dưới, rồi trôi về",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "170S -3.4, 345S 3.4, 385L 3.8, 530S 9, 565L 9, 820S -.7, 950G 0",
    y: "170S .6, 340S -.7, 515S .6, 740S 0",
    mb: "165S 7.5, 320S -7, 360L -7, 490S 7, 535L 7, 745S -2.5, 905G 0",
    ma: "195S -7.5, 375S 7, 405L 7, 545S -7, 575L -7, 785S 2.5, 925G 0",
    cb: "85S -8, 165S 0, 240S 11, 340S -2, 365L -2, 420S -12, 515S 2, 640S 4, 820G 0",
    ca: "100S 8, 195S 0, 285S -11, 395S 2, 410L 2, 475S 12, 570S -2, 680S -4, 840G 0",
  }, DUR), { tron: true }),
  ve: goc.ve,
};
