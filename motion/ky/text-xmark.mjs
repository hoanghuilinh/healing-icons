import { spec } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chuTrang, veTrang } from "./text-plus.mjs";
const DUR = 900, A = 265, B = 445, H = -0.12, X1 = "M12.5125 11.5125L15.4875 14.4875", X2 = "M15.4875 11.5125L12.5125 14.4875";
// Hai nhát chém đúng thứ tự như file-xmark và square-dashed-text-xmark; đĩa lao theo hướng của từng nhát, mỗi nhát xoá một dòng chữ.
export default {
  y: "Đĩa dấu chém chéo xuống một nhát xoá dòng chữ ngắn, vung ngược lên chém nhát thứ hai xoá dòng chữ dài và hất tờ văn bản ngả sang bên, rồi tờ giấy đứng thẳng lại, chữ chạy ra như cũ",
  spec: spec(DUR, {
    dia: { o: "14 13", s: `140O .88, 175L .88, ${A}F 1, 345O .95, 370L .95, ${B}F 1.02, 540O 1.06, 580L 1.06, 730G .98, 850G 1`, tx: `140O -.7, 175L -.7, ${A}F ${H}, 345O 0, 370L 0, ${B}F -.4, 540O -1.5, 580L -1.5, 740G ${H}, ${DUR - 1.4}L ${H}, ${DUR - 0.7}L 0`, ty: `140O -.8, 175L -.8, ${A}F .6, 345O -.4, 370L -.4, ${B}F .4, 540O .6, 580L .6, 740G -.1, 860G 0` },
    x1: { o: "14 13", up: "dia", d: `140O .68, 175L .68, ${A}F 0` },
    x2: { o: "14 13", up: "dia", d: `${A + 10}L 0, 345O .7, 370L .7, ${B}F 0` },
    than: { o: "9 2.25", r: `${A}L 0, 345O -1.6, 370L -1.6, ${B}G -.6, 560O 5, 600L 5, 750G -.9, 865G 0`, tx: `${B}L 0, 560O -.45, 600L -.45, 750G .1, 865G 0` },
    ...chuTrang(DUR, [[B + 5, "L", 0, 0], [565, "O", 0, -3.6], [605, "L", 0, -3.6], [765, "G", 0, 0.25], [870, "G", 0, 0]], [[A + 5, "L", 0, 0], [365, "O", 0, -1.8], [600, "L", 0, -1.8], [750, "G", 0, 0.25], [860, "G", 0, 0]]),
  }, { tron: true }),
  ve: veTrang(netDen("x1", X1) + netDen("x2", X2)),
};
