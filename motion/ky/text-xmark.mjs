import { spec } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chuTrang, veTrang } from "./text-plus.mjs";
const DUR = 900, A = 265, B = 445, H = -0.16, X1 = "M16.6833 15.35L20.65 19.3167", X2 = "M20.65 15.35L16.6833 19.3167";
// Hai nhát chém đúng thứ tự như file-xmark và square-dashed-text-xmark; đĩa lao theo hướng của từng nhát, mỗi nhát xoá một dòng chữ.
export default {
  y: "Đĩa dấu chém chéo xuống một nhát xoá dòng chữ ngắn, vung ngược lên chém nhát thứ hai xoá dòng chữ dài và hất tờ văn bản ngả sang bên, rồi tờ giấy đứng thẳng lại, chữ chạy ra như cũ",
  spec: spec(DUR, {
    dia: { o: "18.6667 17.3333", s: `140O .88, 175L .88, ${A}F 1, 345O .95, 370L .95, ${B}F 1.02, 540O 1.06, 580L 1.06, 730G .98, 850G 1`, tx: `140O -.9333, 175L -.9333, ${A}F ${H}, 345O 0, 370L 0, ${B}F -.5333, 540O -2, 580L -2, 740G ${H}, ${DUR - 1.4}L ${H}, ${DUR - 0.7}L 0`, ty: `140O -1.0667, 175L -1.0667, ${A}F .8, 345O -.5333, 370L -.5333, ${B}F .5333, 540O .8, 580L .8, 740G -.1333, 860G 0` },
    x1: { o: "18.6667 17.3333", up: "dia", d: `140O .68, 175L .68, ${A}F 0` },
    x2: { o: "18.6667 17.3333", up: "dia", d: `${A + 10}L 0, 345O .7, 370L .7, ${B}F 0` },
    than: { o: "12 3", r: `${A}L 0, 345O -1.6, 370L -1.6, ${B}G -.6, 560O 5, 600L 5, 750G -.9, 865G 0`, tx: `${B}L 0, 560O -.6, 600L -.6, 750G .1333, 865G 0` },
    ...chuTrang(DUR, [[B + 5, "L", 0, 0], [565, "O", 0, -4.8], [605, "L", 0, -4.8], [765, "G", 0, 0.3333], [870, "G", 0, 0]], [[A + 5, "L", 0, 0], [365, "O", 0, -2.4], [600, "L", 0, -2.4], [750, "G", 0, 0.3333], [860, "G", 0, 0]]),
  }, { tron: true }),
  ve: veTrang(netDen("x1", X1) + netDen("x2", X2)),
};
