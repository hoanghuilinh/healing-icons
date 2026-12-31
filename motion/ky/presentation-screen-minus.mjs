import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { giaBang, veBang } from "./presentation-screen-check.mjs";
// Lúc nghỉ là nét gốc; lúc động là một nét dài đi từ trái sang phải, vẽ bao nhiêu dài bấy nhiêu (d), nên độ dày và đầu tròn không đổi.
const DAI = 12, YEN = "M8.6667 10.6667H15.3333", DONG = `M8.6667 10.6667H${8.6667 + DAI}`, DUR = 880, T = 320;
// [lúc, đường cong, đầu trái, đầu phải]. Mút phải dừng cách mép trong của viền 0,6.
const MOC = [[0, "L", 8.6667, 15.3333], [185, "G", 6, 9.6], [200, "L", 6, 9.6], [T, "F", 7.2, 18.7333], [T + 100, "O", 10.6667, 18.7333], [T + 130, "L", 10.6667, 18.7333], [T + 310, "G", 8.2667, 14.8], [T + 430, "G", 8.6667, 15.3333]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", "), op = (a, b) => `0L ${a}, 1L ${b}, ${DUR - 2}L ${b}, ${DUR - 1}L ${a}`;
export default {
  y: "Dấu trừ co ngắn lùi về trái lấy đà rồi phóng dài sang phải thúc vào cạnh bảng, tấm bảng đu văng ra quanh núm trên đỉnh kéo hai chân nghiêng theo, rồi đu về và đứng yên",
  spec: spec(DUR, {
    ...giaBang(DUR, { goc: `40L 0, 215G 1.6, ${T - 15}L 1.6, ${T + 105}O -7.2, ${T + 135}L -7.2, ${T + 320}S 2, ${T + 470}S 0`, ngang: `${T - 15}L 0, ${T + 105}O -.5333, ${T + 135}L -.5333, ${T + 320}S 0` }),
    tru: { o: "12 10.6667", up: "bang", tx: theo((a) => a - 8.6667), d: theo((a, b) => (1 - (b - a) / DAI) / 1.01), op: op(0, 1) },
    yen: { o: "12 10.6667", up: "bang", op: op(1, 0) },
  }, { tron: true }),
  ve: veBang({ lo: netDen("yen", YEN) + netDen("tru", DONG, 2, AN) }, (c) => net("yen", YEN, c) + net("tru", DONG, c, AN)),
};
