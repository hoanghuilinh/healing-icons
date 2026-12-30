import { spec, net, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
// Tờ lịch của Fill Duo vẽ nguyên tấm, chỗ khuyết hoàn toàn do khoảng hở đi theo dấu khoét ra: nét dài tới đâu rãnh mở tới đó, không có hai mép chồng lệch nhau.
const TO = "M1.5 5.5V13.75A2.75 2.75 0 0 0 4.25 16.5H13.75A2.75 2.75 0 0 0 16.5 13.75V5.5Z";
// Lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 13, YEN = "M17.25 12.75H12.25", DONG = `M17.25 12.75H${17.25 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
const DUR = 880, T = 335;
// [lúc, đường cong, đầu trái, đầu phải]. Mép phải chạm 18: lúc động giữ lùi vào 0,12.
const MOC = [[0, "L", 12.25, 17.13], [165, "O", 13.7, 17.1], [205, "L", 13.7, 17.1], [T, "F", 5, 16.7], [T + 90, "O", 4.4, 16.5], [T + 125, "L", 4.4, 16.5], [T + 300, "G", 12.6, 17], [T + 410, "G", 12.25, 17.13]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", "), op = (a, b) => `0L ${a}, 1L ${b}, ${DUR - 2}L ${b}, ${DUR - 1}L ${a}`;
export default {
  y: "Dấu trừ co ngắn lấy đà rồi phóng dài gạch ngang cả tờ lịch, đầu nét húc vào mép trái đẩy tờ lịch đu ra, rồi nét thu về và tờ lịch đu lại",
  spec: spec(DUR, {
    tru: { o: "14.75 12.75", tx: theo((a, b) => b - 17.25), d: theo((a, b) => (1 - (b - a) / DAI) / 1.01), op: op(0, 1) },
    yen: { o: "14.75 12.75", op: op(1, 0) },
    ...nhac(DUR, { goc: `${T}L 0, ${T + 100}O 4.4, ${T + 135}L 4.4, ${T + 300}S -1.6, ${T + 430}S 0`, ngang: `${T}L 0, ${T + 100}O -.5, ${T + 135}L -.5, ${T + 300}S .12, ${T + 430}S 0`, xuong: `${T}L 0, ${T + 100}O -.45, ${T + 135}L -.45, ${T + 300}S .12, ${T + 430}S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 9.75, day: 11, to: TO, ho: netDen("yen", YEN, 4.5) + netDen("tru", DONG, 4.5, AN) }, tru),
};
