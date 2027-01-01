import { spec } from "./_td.mjs";
import goc, { DUOI, TREN, truotRay } from "../ky/chevron-minimize-diagonal-2.mjs";
const DUR = 980, N = {
  ngang: "222S -5, 236L -5, 314S -1.9, 428L -1.9, 506S .8, 550L .8, 650S 0, 800S -.2, 930S 0",
  doc: "222S -5, 332L -5, 410S -2.4, 524L -2.4, 602S .2, 660L .2, 810S -.25, 940S 0",
  ca: "100S 9, 222S 0, 236L 0, 276S -12, 332S 7, 428S 0, 468S -12, 528S 9, 640S -3, 760S 0",
  cb: "100S 9, 222S 0, 332L 0, 372S -12, 430S 7, 524S 0, 564S -12, 624S 9, 745S -3, 880S 0",
};
// Khác bản trong khung: bốn nấc bậc thang thay vì hai.
export default {
  y: "Hai góc dạt hẳn ra ngoài khung rồi vào theo bậc thang: ngang một nấc, dọc một nấc, ngang nấc nữa, dọc nấc nữa thì khớp, ngọn cạnh vừa trượt vẩy theo từng nấc",
  spec: spec(DUR, { ...truotRay("t", TREN, 0, N, DUR), ...truotRay("d", DUOI, 25, N, DUR) }, { tron: true }),
  ve: goc.ve,
};
