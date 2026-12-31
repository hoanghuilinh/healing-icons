import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { the, veTabs } from "./tabs-plus.mjs";
const VIEN = "M21 15V8.3333H9V3.6667H5.6667a2.6667 2.6667 0 0 0-2.6667 2.6667V17.6667a2.6667 2.6667 0 0 0 2.6667 2.6667H12.5651", DUR = 880, T = 330;
// Vạch trừ y như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 10.6667, YEN = "M23 19H16.3333", DONG = `M23 19H${23 - DAI}`;
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 16.3333, 23], [170, "O", 18.9333, 20.6667], [210, "L", 18.9333, 20.6667], [T, "F", 15.4667, 22.8], [440, "O", 13.8, 22.8], [485, "L", 13.8, 22.8], [650, "G", 16.7333, 22.8], [775, "G", 16.3333, 22.84], [DUR - 1.4, "L", 16.3333, 22.84], [DUR - 0.7, "L", 16.3333, 23]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra húc cửa sổ lùi sang trái, thẻ bên phải tụt hẳn xuống sau thân như vừa bị đóng, rồi trồi lại chỗ cũ",
  spec: spec(DUR, {
    tru: { o: "19.6667 19", tx: theo((a, b) => b - 23), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${DUR - 1.4}L 1, ${DUR - 0.7}L 0` },
    yen: { o: "19.6667 19", op: `0L 1, 1L 0, ${DUR - 1.4}L 0, ${DUR - 0.7}L 1` },
    than: { o: "12 20", tx: `${T}L 0, ${T + 110}O -1.6667, ${T + 170}L -1.6667, 660G .2, 790G 0` },
    ...the(DUR, `0L 0`, `${T}L 0, ${T + 160}F 5.3333, ${T + 245}L 5.3333, 725G -.4667, 840G 0`),
  }, { tron: true }),
  ve: veTabs(VIEN, (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN) + netDen("than", YEN, 5.9467)),
};
