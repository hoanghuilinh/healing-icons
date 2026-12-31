import { spec } from "./_td.mjs";
import goc, { xepTru } from "../ky/database-minus.mjs";
const DUR = 980;
export default {
  y: "Dấu trừ co lại thành một mẩu rồi phóng thật dài sang trái luồn dưới trụ, trụ bị rút ruột sập bẹp xuống: mặt đĩa rơi trước, dồn vành giữa sập theo sát lại, rồi cả trụ bật cao quá đầu và về chỗ",
  spec: spec(DUR, xepTru(DUR, {
    dia: "300L 0, 410F 3.6, 475O 4.7, 545L 4.7, 710S -2, 880G 0", giua: "385L 0, 475O 2.9, 560L 2.9, 725S -1, 890G 0", day: "430L 0, 500O .8, 575L .8, 735S -.3, 880G 0", duoi: "385L 0, 475O 1.6, 560L 1.6, 725S -.6, 890G 0",
  }, [[0, "L", 16.3333, 23], [170, "O", 19.3, 21.4], [215, "L", 19.3, 21.4], [350, "F", 13, 24.6], [435, "O", 11.4, 24.8], [540, "L", 11.4, 24.8], [720, "G", 17.4, 23], [880, "G", 16.3333, 23]], { ty: "385L 0, 475O 1.9, 560L 1.9, 725S -.75, 890G 0" }), { tron: true }),
  ve: goc.ve,
};
