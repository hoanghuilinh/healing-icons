import { hopO, dungGoc } from "../ky/square-grid.mjs";
import { HAI, HAIF } from "../ky/square-kanban.mjs";
const DUR = 1050, NGA = "5S 4, 15S -15, 20L -13, 31S 15, 35L 13, 45S -6, 52S 2, 58S 0";
const R = hopO(DUR, HAI, HAIF, {
  p: { y1: "5S -.9, 15S 6.2, 19L 6.2, 30S -1, 34L -1, 42S 2, 51S -.3, 58S 0" }, t: { y1: "5S .9, 15S -5.8, 19L -5.8, 30S 1, 34L 1, 42S -2, 51S .3, 58S 0" },
}, { sai: 0.5, yen: 0.2, root: { o: "12 12", r: NGA, ty: dungGoc(DUR, NGA, 1.4), tx: "5S .8, 15S -4.3, 20L -4.3, 31S 4.3, 35L 4.3, 45S -.9, 53S .2, 59S 0" } });
export default {
  y: "Lạch bạch: hai cột là hai cái chân trong hộp, chân phải duỗi dài chân trái co lên thì hộp nghiêng ngả bước hẳn sang trái, đổi chân thì nghiêng ngược bước một sải dài sang phải, rồi nhún một bước ngắn về chỗ đứng",
  spec: R.spec, ve: R.ve,
};
