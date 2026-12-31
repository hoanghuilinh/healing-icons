import { spec, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { khungNo, chuChay, veKhung } from "./square-dashed-text-plus.mjs";
const DUR = 860, T = 330;
// Vạch trừ y như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 7 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 9.3333, YEN = "M20 17.6667H15.3333", DONG = `M20 17.6667H${20 - DAI}`;
// [lúc, đường cong, nửa bề dài]
const MOC = [[160, "O", 0.8667], [205, "L", 0.8667], [T, "F", 2.4], [430, "O", 3.2], [470, "L", 3.2], [635, "G", 2.2], [765, "G", 2.3333]];
const theo = (f) => MOC.map(([t, e, a]) => `${t}${e} ${f(a).toFixed(4)}`).join(", ");
export default {
  y: "Vạch trừ co về giữa, đĩa lùi ra góc, rồi lao sang trái kéo dài vạch, đẩy khung nét đứt lùi và khép hẹp lại, hai dòng chữ bị xoá ngắn đi rồi chạy ra như cũ",
  spec: spec(DUR, {
    dia: { o: "17.6667 17.6667", sx: `160O .88, 205L .88, ${T}F 1.02, 430O 1.08, 470L 1.08, 635G .98, 765G 1`, sy: `160O .88, 205L .88, ${T}F 1, 430O .97, 470L .97, 635G 1.01, 765G 1`, tx: `160O .9333, 205L .9333, ${T}F -.9333, 430O -2, 470L -2, 635G .2, 765G 0` },
    yen: { o: "17.6667 17.6667", up: "dia", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    tru: { o: "17.6667 17.6667", up: "dia", tx: theo((a) => a - 2.3333), d: `0L .5, ${theo((a) => 1 - (2 * a) / DAI)}`, op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    ...khungNo([[T, "L", 0, 0, 0, 0], [T + 125, "O", -1.3333, 0.7333, -2.2667, -0.7333], [T + 160, "L", -1.3333, 0.7333, -2.2667, -0.7333], [655, "G", 0.16, -0.2, 0.2667, 0.2], [780, "G", 0, 0, 0, 0]]),
    ...chuChay(DUR, [[T + 5, "L", 0, 0, 0], [T + 145, "O", -1.2, 0.4, -4.4], [T + 185, "L", -1.2, 0.4, -4.4], [675, "G", 0.1333, 0, 0.4], [790, "G", 0, 0, 0]], [[T, "L", 0, 0, 0], [T + 115, "O", -1.2, 0, -2.2667], [T + 160, "L", -1.2, 0, -2.2667], [645, "G", 0.1333, 0, 0.3333], [775, "G", 0, 0, 0]]),
  }, { tron: true }),
  ve: veKhung(netDen("yen", YEN) + netDen("tru", DONG, 2, AN)),
};
