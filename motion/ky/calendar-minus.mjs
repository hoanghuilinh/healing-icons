import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
// Tờ lịch của Fill Duo vẽ nguyên tấm, chỗ khuyết hoàn toàn do khoảng hở đi theo dấu khoét ra: nét dài tới đâu rãnh mở tới đó, không có hai mép chồng lệch nhau.
const TO = "M2 7.3333V18.3333A3.6667 3.6667 0 0 0 5.6667 22H18.3333A3.6667 3.6667 0 0 0 22 18.3333V7.3333Z";
// Lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 17.3333, YEN = "M23 17H16.3333", DONG = `M23 17H${23 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
const DUR = 880, T = 335;
// [lúc, đường cong, đầu trái, đầu phải]. Mép phải chạm 24: lúc động giữ lùi vào 0,12.
const MOC = [[0, "L", 16.3333, 22.84], [165, "O", 18.2667, 22.8], [205, "L", 18.2667, 22.8], [T, "F", 6.6667, 22.2667], [T + 90, "O", 5.8667, 22], [T + 125, "L", 5.8667, 22], [T + 300, "G", 16.8, 22.6667], [T + 410, "G", 16.3333, 22.84]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", "), op = (a, b) => `0L ${a}, 1L ${b}, ${DUR - 2}L ${b}, ${DUR - 1}L ${a}`;
export default {
  y: "Dấu trừ co ngắn lấy đà rồi phóng dài gạch ngang cả tờ lịch, đầu nét húc vào mép trái đẩy tờ lịch đu ra, rồi nét thu về và tờ lịch đu lại",
  spec: spec(DUR, {
    tru: { o: "19.6667 17", tx: theo((a, b) => b - 23), d: theo((a, b) => (1 - (b - a) / DAI) / 1.01), op: op(0, 1) },
    yen: { o: "19.6667 17", op: op(1, 0) },
    ...nhac(DUR, { goc: `${T}L 0, ${T + 100}O 4.4, ${T + 135}L 4.4, ${T + 300}S -1.6, ${T + 430}S 0`, ngang: `${T}L 0, ${T + 100}O -.6667, ${T + 135}L -.6667, ${T + 300}S .16, ${T + 430}S 0`, xuong: `${T}L 0, ${T + 100}O -.6, ${T + 135}L -.6, ${T + 300}S .16, ${T + 430}S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 13, day: 14.6667, to: TO, ho: netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN) }, tru),
};
