import { spec, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chuTrang, veTrang } from "./text-plus.mjs";
const DUR = 860, T = 330, H = -0.12;
// Vạch trừ y như square-dashed-text-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 7 vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 7, YEN = "M15.75 13H12.25", DONG = `M15.75 13H${15.75 - DAI}`;
// [lúc, đường cong, nửa bề dài]
const MOC = [[160, "O", 0.65], [205, "L", 0.65], [T, "F", 1.8], [430, "O", 2.4], [470, "L", 2.4], [635, "G", 1.65], [765, "G", 1.75]];
const theo = (f) => MOC.map(([t, e, a]) => `${t}${e} ${f(a).toFixed(4)}`).join(", ");
export default {
  y: "Vạch trừ co về giữa, đĩa thu lại rồi lao sang trái kéo dài vạch, đẩy chân tờ văn bản văng sang bên quanh mép trên, dòng chữ dưới rồi dòng chữ trên bị xoá ngắn đi, rồi tờ giấy buông về, chữ chạy ra như cũ",
  spec: spec(DUR, {
    dia: { o: "14 13", sx: `160O .86, 205L .86, ${T}F 1.02, 430O 1.08, 470L 1.08, 635G .98, 765G 1`, sy: `160O .86, 205L .86, ${T}F 1, 430O .97, 470L .97, 635G 1.01, 765G 1`, tx: `2L ${H}, 160O .4, 205L .4, ${T}F -.55, 430O -1.7, 470L -1.7, 635G ${H}, ${DUR - 1.4}L ${H}, ${DUR - 0.7}L 0` },
    yen: { o: "14 13", up: "dia", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    tru: { o: "14 13", up: "dia", tx: theo((a) => a - 1.75), d: `0L .5, ${theo((a) => 1 - (2 * a) / DAI)}`, op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    than: { o: "9 2.25", r: `${T}L 0, ${T + 125}O 5, ${T + 160}L 5, 655G -1, 790G 0`, tx: `${T}L 0, ${T + 125}O -.45, ${T + 160}L -.45, 655G .1, 790G 0` },
    ...chuTrang(DUR, [[T + 50, "L", 0, 0], [T + 180, "O", 0, -3.4], [T + 210, "L", 0, -3.4], [710, "G", 0, 0.25], [815, "G", 0, 0]], [[T, "L", 0, 0], [T + 115, "O", 0, -1.8], [T + 165, "L", 0, -1.8], [660, "G", 0, 0.25], [785, "G", 0, 0]]),
  }, { tron: true }),
  ve: veTrang(netDen("yen", YEN) + netDen("tru", DONG, 1.5, AN)),
};
