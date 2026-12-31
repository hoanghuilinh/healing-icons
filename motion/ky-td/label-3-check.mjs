import { spec } from "./_td.mjs";
import goc, { dongDinh } from "../ky/label-3-check.mjs";
const DUR = 980, T = 330;
export default {
  y: "Đĩa tích nhấc hẳn khỏi tường làm tấm bảng chỉ đường tuột ra gục mũi xuống, đĩa đóng phập vào đuôi như đầu đinh, nét tích quất ra và mũi bảng giật vọt lên cao, quạt xuống, quạt lên quanh đinh nhỏ dần rồi đứng yên",
  spec: spec(DUR, dongDinh(DUR,
    { r: `215S 8, ${T - 10}L 8, ${T + 110}O -21, ${T + 145}L -21, ${T + 310}G 11, ${T + 450}G -4, ${T + 560}G 0` },
    { s: `185G 1.14, 235L 1.14, ${T}F .88, ${T + 45}O .85, ${T + 210}G 1.03, ${T + 330}G 1`, r: `185G -14, 235L -14, ${T}F 0`, tx: `185G -1.4, 235L -1.4, ${T}F 0`, ty: `185G -1.4, 235L -1.4, ${T}F .5, ${T + 210}G 0` },
    { d: `170S .3, ${T}L .3, ${T + 120}O 0`, s: `${T}L 1, ${T + 120}O 1.16, ${T + 260}G 1` },
  ), { tron: true }),
  ve: goc.ve,
};
