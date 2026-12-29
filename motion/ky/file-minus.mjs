import { spec, net, den, AN } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 10.25V6.6641C15.25 6.399 15.145 6.1441 14.957 5.9571L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H12.25", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25";
// Như archive-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 8, YEN = "M17.25 13.25H12.25", DONG = `M17.25 13.25H${17.25 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 12.25, 17.25], [170, "O", 14.1, 15.4], [215, "G", 14.1, 15.4], [340, "F", 10.6, 17.1], [430, "O", 9.15, 17.1], [475, "G", 9.15, 17.1], [635, "G", 12.6, 17.1], [765, "G", 12.25, 17.25]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
// Khoảng hở 1,5 đi theo dấu. Outline Duo: góc dưới phải vốn trống (viền dừng ở đó) nên cắt theo trang.
const HO = netDen("yen", YEN, 4.5) + netDen("tru", DONG, 4.5, AN), GOC = den("than", "M12.25 14.2H18V18H12.25z");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, đẩy trang giấy ngả lùi sang bên, góc giấy gập hé lên",
  spec: spec(860, {
    tru: { o: "14.75 13.25", tx: theo((a, b) => b - 17.25), d: theo((a, b) => 1 - (b - a) / DAI), op: "0L 0, 1L 1, 857L 1, 858L 0" },
    yen: { o: "14.75 13.25", op: "0L 1, 1L 0, 857L 0, 858L 1" },
    than: { o: "9 17", r: "328L 0, 455O -5.5, 490L -5.5, 650G 1, 790G 0", tx: "328L 0, 455O -.45, 490L -.45, 650G .1, 790G 0" },
    ...gap(860, "335L 1, 470O .43, 640G 1.08, 790G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + tru(2),
    "outline-duo": nenDuo(HO + GOC) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + tru(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2)) + tru(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2) + tru(1),
  },
};
