import { spec } from "./_td.mjs";
import goc, { DUOI, TREN, truotRay } from "../ky/chevron-minimize-diagonal-2.mjs";
const DUR = 980, N = {
  ngang: "195S -5.8, 220L -5.8, 325S -2.5, 425L -2.5, 530S .8, 560L .8, 650S 0, 800S -.2, 930S 0",
  doc: "195S -5.8, 320L -5.8, 425S -2.7, 530L -2.7, 635S .2, 675L .2, 810S -.25, 940S 0",
  ca: "90S 9, 195S 0, 220L 0, 272S -12, 335S 7, 425S 0, 478S -12, 545S 9, 650S -3, 760S 0",
  cb: "90S 9, 195S 0, 320L 0, 372S -12, 435S 7, 530S 0, 582S -12, 650S 9, 760S -3, 880S 0",
};
// Khác bản trong khung: bốn nấc bậc thang thay vì hai.
export default {
  y: "Hai góc dạt hẳn ra ngoài khung rồi vào theo bậc thang: ngang một nấc, dọc một nấc, ngang nấc nữa, dọc nấc nữa thì khớp, ngọn cạnh vừa trượt vẩy theo từng nấc",
  spec: spec(DUR, { ...truotRay("t", TREN, 0, N, DUR), ...truotRay("d", DUOI, 25, N, DUR) }, { tron: true }),
  ve: goc.ve,
};
