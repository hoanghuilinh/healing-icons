import { spec } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { khungNo, chuChay, veKhung } from "./square-dashed-text-plus.mjs";
const DUR = 900, A = 265, B = 445, X1 = "M11.7625 11.7625L14.7375 14.7375", X2 = "M14.7375 11.7625L11.7625 14.7375";
// Hai nhát chém đúng thứ tự như file-xmark; đĩa lao theo hướng của từng nhát, mỗi nhát xoá một dòng chữ.
export default {
  y: "Đĩa dấu chém chéo xuống một nhát xoá dòng chữ ngắn, vung ngược lên chém nhát thứ hai xoá dòng chữ dài và hất khung nét đứt văng khép lại, rồi khung nở về, chữ chạy ra như cũ",
  spec: spec(DUR, {
    dia: { o: "13.25 13.25", s: `140O .88, 175L .88, ${A}F 1, 345O .95, 370L .95, ${B}F 1.02, 540O 1.06, 580L 1.06, 730G .98, 850G 1`, tx: `140O -.5, 175L -.5, ${A}F .45, 345O .6, 370L .6, ${B}F -.8, 540O -1.5, 580L -1.5, 740G .15, 860G 0`, ty: `140O -.6, 175L -.6, ${A}F .4, 345O -.3, 370L -.3, ${B}F .2, 540O .2, 580L .2, 740G -.1, 860G 0` },
    x1: { o: "13.25 13.25", up: "dia", d: `140O .68, 175L .68, ${A}F 0` },
    x2: { o: "13.25 13.25", up: "dia", d: `${A + 10}L 0, 345O .7, 370L .7, ${B}F 0` },
    ...khungNo([[A, "L", 0, 0, 0, 0], [345, "O", 0.35, 0.35, 0.25, 0.35], [B, "G", 0.2, 0.2, 0.1, 0.2], [550, "O", -1, 0.9, -1.6, 0.8], [585, "L", -1, 0.9, -1.6, 0.8], [745, "G", 0.12, -0.15, 0.2, -0.12], [865, "G", 0, 0, 0, 0]]),
    ...chuChay(DUR, [[B + 5, "L", 0, 0, 0], [565, "O", -0.8, 0.5, -3.9], [605, "L", -0.8, 0.5, -3.9], [765, "G", 0.1, 0, 0.3], [870, "G", 0, 0, 0]], [[A + 5, "L", 0, 0, 0], [365, "O", 0.2, 0.2, -1.9], [B, "L", 0.2, 0.2, -1.9], [550, "O", -0.8, 0.6, -1.9], [600, "L", -0.8, 0.6, -1.9], [750, "G", 0.1, 0, 0.25], [860, "G", 0, 0, 0]]),
  }, { tron: true }),
  ve: veKhung(netDen("x1", X1) + netDen("x2", X2)),
};
