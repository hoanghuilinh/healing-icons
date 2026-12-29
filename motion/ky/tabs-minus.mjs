import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { the, veTabs } from "./tabs-plus.mjs";
const VIEN = "M15.75 11.25V6.25H6.75V2.75H4.25a2 2 0 0 0-2 2V13.25a2 2 0 0 0 2 2H9.4238", DUR = 880, T = 330;
// Vạch trừ y như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 8, YEN = "M17.25 14.25H12.25", DONG = `M17.25 14.25H${17.25 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 12.25, 17.25], [170, "O", 14.2, 15.5], [210, "L", 14.2, 15.5], [T, "F", 11.6, 17.1], [440, "O", 10.35, 17.1], [485, "L", 10.35, 17.1], [650, "G", 12.55, 17.1], [775, "G", 12.25, 17.13], [DUR - 1.4, "L", 12.25, 17.13], [DUR - 0.7, "L", 12.25, 17.25]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra húc cửa sổ lùi sang trái, thẻ bên phải tụt hẳn xuống sau thân như vừa bị đóng, rồi trồi lại chỗ cũ",
  spec: spec(DUR, {
    tru: { o: "14.75 14.25", tx: theo((a, b) => b - 17.25), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    yen: { o: "14.75 14.25", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    than: { o: "9 15", tx: `${T}L 0, ${T + 110}O -1.25, ${T + 170}L -1.25, 660G .15, 790G 0` },
    ...the(DUR, `0L 0`, `${T}L 0, ${T + 160}F 4, ${T + 245}L 4, 725G -.35, 840G 0`),
  }, { tron: true }),
  ve: veTabs(VIEN, (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), netDen("yen", YEN, 4.5) + netDen("tru", DONG, 4.5, AN) + netDen("than", YEN, 4.46)),
};
