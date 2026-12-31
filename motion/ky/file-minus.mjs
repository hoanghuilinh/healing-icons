import { spec, net, den, AN } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 13.6667V8.8855C20.3333 8.532 20.1933 8.1921 19.9427 7.9428L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H16.3333", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667";
// Như archive-minus: lúc nghỉ là nét gốc; lúc động là một nét dài 8 đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 10.6667, YEN = "M23 17.6667H16.3333", DONG = `M23 17.6667H${23 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
// [lúc, đường cong, đầu trái, đầu phải]
const MOC = [[0, "L", 16.3333, 23], [170, "O", 18.8, 20.5333], [215, "G", 18.8, 20.5333], [340, "F", 14.1333, 22.8], [430, "O", 12.2, 22.8], [475, "G", 12.2, 22.8], [635, "G", 16.8, 22.8], [765, "G", 16.3333, 23]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
// Khoảng hở 1,5 đi theo dấu. Outline Duo: góc dưới phải vốn trống (viền dừng ở đó) nên cắt theo trang.
const HO = netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN), GOC = den("than", "M16.3333 18.9333H24V24H16.3333z");
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra, đẩy trang giấy ngả lùi sang bên, góc giấy gập hé lên",
  spec: spec(860, {
    tru: { o: "19.6667 17.6667", tx: theo((a, b) => b - 23), d: theo((a, b) => 1 - (b - a) / DAI), op: "0L 0, 1L 1, 857L 1, 858L 0" },
    yen: { o: "19.6667 17.6667", op: "0L 1, 1L 0, 857L 0, 858L 1" },
    than: { o: "12 22.6667", r: "328L 0, 455O -5.5, 490L -5.5, 650G 1, 790G 0", tx: "328L 0, 455O -.6, 490L -.6, 650G .1333, 790G 0" },
    ...gap(860, "335L 1, 470O .43, 640G 1.08, 790G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + tru(2),
    "outline-duo": nenDuo(HO + GOC) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + tru(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2)) + tru(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2) + tru(1),
  },
};
