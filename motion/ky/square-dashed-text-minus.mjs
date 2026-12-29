import { spec, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { khungNo, chuChay, veKhung } from "./square-dashed-text-plus.mjs";
const DUR = 860, T = 330;
// Vạch trừ y như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 7 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 7, YEN = "M15 13.25H11.5", DONG = `M15 13.25H${15 - DAI}`;
// [lúc, đường cong, nửa bề dài]
const MOC = [[160, "O", 0.65], [205, "L", 0.65], [T, "F", 1.8], [430, "O", 2.4], [470, "L", 2.4], [635, "G", 1.65], [765, "G", 1.75]];
const theo = (f) => MOC.map(([t, e, a]) => `${t}${e} ${f(a).toFixed(4)}`).join(", ");
export default {
  y: "Vạch trừ co về giữa, đĩa lùi ra góc, rồi lao sang trái kéo dài vạch, đẩy khung nét đứt lùi và khép hẹp lại, hai dòng chữ bị xoá ngắn đi rồi chạy ra như cũ",
  spec: spec(DUR, {
    dia: { o: "13.25 13.25", sx: `160O .88, 205L .88, ${T}F 1.02, 430O 1.08, 470L 1.08, 635G .98, 765G 1`, sy: `160O .88, 205L .88, ${T}F 1, 430O .97, 470L .97, 635G 1.01, 765G 1`, tx: `160O .7, 205L .7, ${T}F -.7, 430O -1.5, 470L -1.5, 635G .15, 765G 0` },
    yen: { o: "13.25 13.25", up: "dia", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    tru: { o: "13.25 13.25", up: "dia", tx: theo((a) => a - 1.75), d: `0L .5, ${theo((a) => 1 - (2 * a) / DAI)}`, op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    ...khungNo([[T, "L", 0, 0, 0, 0], [T + 125, "O", -1, 0.55, -1.7, -0.55], [T + 160, "L", -1, 0.55, -1.7, -0.55], [655, "G", 0.12, -0.15, 0.2, 0.15], [780, "G", 0, 0, 0, 0]]),
    ...chuChay(DUR, [[T + 5, "L", 0, 0, 0], [T + 145, "O", -0.9, 0.3, -3.3], [T + 185, "L", -0.9, 0.3, -3.3], [675, "G", 0.1, 0, 0.3], [790, "G", 0, 0, 0]], [[T, "L", 0, 0, 0], [T + 115, "O", -0.9, 0, -1.7], [T + 160, "L", -0.9, 0, -1.7], [645, "G", 0.1, 0, 0.25], [775, "G", 0, 0, 0]]),
  }, { tron: true }),
  ve: veKhung(netDen("yen", YEN) + netDen("tru", DONG, 1.5, AN)),
};
