import { spec } from "./_td.mjs";
import goc, { nhong } from "../ky/repeat-4.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import { k60 } from "../ky/repeat-2.mjs";
const DUR = 1100;
export default {
  y: "Viên nhộng bị tung: hai nửa rút rời hẳn nhau ra hai phía ngoài khung, lao vào đóng đánh cộp, cú va hất cả viên nhộng nẩy lên lộn một vòng trên không, rơi xuống nẩy nhẹ rồi nằm yên",
  spec: spec(DUR, nhong(DUR, {
    mo: k60("10S 2.8, 13L 2.8, 18F -2.9, 21L -2.9, 34S -.6, 46S 0"), rut: k60("10S 1.5, 13L 1.5, 18F 2.4, 21L 2.4, 36S 0"), xoe: k60("13S 6, 18F 0, 22O -24, 34S 6, 45S 0"),
    root: { o: "12 12", r: quay(DUR, [[0, 166.667, 0, -4, 80, 80], [216.667, 300, -4, 0, 40, 40], [333.333, 750, 0, 367, 60, 60], [766.667, 916.667, 367, 360, 60, 60]]), ty: k60("18L 0, 20S .8, 32O -4.2, 44F .9, 52O -.6, 60F 0") },
  }), { tron: true }),
  ve: goc.ve,
};
