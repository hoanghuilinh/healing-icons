import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
// Vali riêng của icon này: dấu trừ đẩy thì vali thu hẹp lại như bớt đồ. Nét chỉ dời và ngắn đi (d) chứ không co, nên độ dày và góc bo giữ nguyên.
const DUR = 900, T = 320, op = (a, b) => `0L ${a}, 1L ${b}, ${DUR - 3}L ${b}, ${DUR - 2}L ${a}`;
const QUAI = "M6.25 9V2.25C6.25 1.698 6.698 1.25 7.25 1.25H10.75C11.302 1.25 11.75 1.698 11.75 2.25V9", QUAID = "M7 2.25C7 2.112 7.112 2 7.25 2H10.75C10.888 2 11 2.112 11 2.25V9H12.5V2.25C12.5 1.284 11.716 .5 10.75 .5H7.25C6.284 .5 5.5 1.284 5.5 2.25V9H7z";
const QUAIT = "M11.75 5.5C11.336 5.5 11 5.164 11 4.75V2.25C11 2.112 10.888 2 10.75 2H7.25C7.112 2 7 2.112 7 2.25V4.75C7 5.164 6.664 5.5 6.25 5.5C5.836 5.5 5.5 5.164 5.5 4.75V2.25C5.5 1.285 6.285 .5 7.25 .5H10.75C11.715 .5 12.5 1.285 12.5 2.25V4.75C12.5 5.164 12.164 5.5 11.75 5.5Z";
const TO = "M8.5 14.75C8.5 13.509 9.509 12.5 10.75 12.5H15.75C16.212 12.5 16.642 12.641 17 12.881V6.75C17 5.233 15.767 4 14.25 4H3.75C2.233 4 1 5.233 1 6.75V13.25C1 14.767 2.233 16 3.75 16H8.881C8.641 15.642 8.5 15.212 8.5 14.75Z";
const NEN = "M3.75 4.75H14C15.105 4.75 16 5.645 16 6.75V12.514C15.918 12.505 15.834 12.5 15.75 12.5H10.75C9.507 12.5 8.5 13.507 8.5 14.75C8.5 14.834 8.5047 14.969 8.5137 15.051L3.75 15C2.645 15 1.75 14.105 1.75 13V6.75C1.75 5.645 2.645 4.75 3.75 4.75Z";
// Dấu trừ: [lúc, đường cong, đầu trái, đầu phải]. Lúc nghỉ là nét gốc, lúc động là một nét dài vẽ bao nhiêu dài bấy nhiêu.
const DAI = 13, YEN = "M15.75 14.75H10.75", DONG = `M17.25 14.75H${17.25 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
const MOC = [[0, "L", 10.75, 15.75], [165, "O", 13.5, 17.1], [205, "L", 13.5, 17.1], [T, "F", 9.9, 16.9], [T + 100, "O", 6.9, 15.9], [T + 130, "L", 6.9, 15.9], [T + 310, "G", 11.05, 15.6], [T + 430, "G", 10.75, 15.75]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const D = doc(theo((a) => a), DUR);
// Cạnh phải của vali lùi vào (P), cạnh trái bị đẩy nhẹ (L); đầu nét đáy lùi trước mũi dấu trừ, luôn cách 0,65.
const P = doc(`${T}L 0, ${T + 105}O -2.5, ${T + 135}L -2.5, ${T + 315}G .3, ${T + 440}G 0`, DUR), L = doc(`${T}L 0, ${T + 105}O -.5, ${T + 135}L -.5, ${T + 315}G .06, ${T + 440}G 0`, DUR);
const DAY = (t) => Math.min(7.794 + L(t), D(t) - 2.15), di = (f, o = "9 9") => khung(DUR, o, undefined, f);
const thanh = (dai, dau, cuoi) => di((t) => ({ tx: L(t), d: (1 - (cuoi(t) - dau - L(t)) / dai) / 1.01 }));
const TRAI = "M3.75 15.25C2.645 15.25 1.75 14.354 1.75 13.25V6.75C1.75 5.646 2.645 4.75 3.75 4.75", PHAI = "M14.25 4.75C15.355 4.75 16.25 5.646 16.25 6.75V11.7932";
const vien = (y) => khoet(den("", "M-4 5H22V13H-4z"), net("quai", QUAI), "q") + net("yen", `M16.25 11.7932V6.75C16.25 5.646 15.355 4.75 14.25 4.75H3.75C2.645 4.75 1.75 5.646 1.75 6.75V13.25C1.75 14.354 2.645 15.25 3.75 15.25H${y}`) + net("trai", TRAI, 1, AN + ' style="stroke-linecap:butt"') + net("tren", "M3.75 4.75H15", 1, AN) + net("day", "M3.75 15.25H9", 1, AN) + net("phai", PHAI, 1, AN);
/** Lòng vali lúc động: tấm bo hai góc trái kéo dài sang phải, cạnh phải do miếng khoét "mep" định ra, chỗ khuyết do dấu trừ khoét ra. v: lùi vào 0 (bản tô) hay 0,75 (nền). */
const tam = (v, c, id) => khoet(netDen("yen", YEN, 4.5) + netDen("tru", DONG, 4.5, AN) + den("mep", `M14.25 ${4 + v}A${2.75 - v} ${2.75 - v} 0 0 1 ${17 - v} 6.75V13.25A${2.75 - v} ${2.75 - v} 0 0 1 14.25 ${16 - v}V30H40V-12H14.25z`),
  mang("tam", `M20 ${4 + v}H3.75A${2.75 - v} ${2.75 - v} 0 0 0 ${1 + v} 6.75V13.25A${2.75 - v} ${2.75 - v} 0 0 0 3.75 ${16 - v}H20z`, c, AN), id);
const lop = (o, a, b) => `<g data-lop="" opacity="${o}">${a}${b}</g>`, DONGHIEN = op(0, 1);
export default {
  y: "Dấu trừ co ngắn lùi lại rồi phóng dài húc vào đáy vali, đẩy cạnh phải dồn vào làm vali hẹp hẳn lại như vừa bớt đồ, quai trượt theo và nghiêng trễ, rồi dấu trừ rút về và vali giãn ra như cũ",
  spec: spec(DUR, {
    tru: { o: "13.25 14.75", tx: theo((a, b) => b - 17.25), d: theo((a, b) => (1 - (b - a) / DAI) / 1.01), op: DONGHIEN },
    yen: { o: "13.25 14.75", op: op(1, 0) },
    trai: { ...di((t) => ({ tx: L(t) })), op: DONGHIEN }, tam: { ...di((t) => ({ tx: L(t) })), op: DONGHIEN },
    phai: { ...di((t) => ({ tx: P(t) })), op: DONGHIEN }, mep: di((t) => ({ tx: P(t) })),
    tren: { ...thanh(11.25, 3.75, (t) => 14.25 + P(t)), op: DONGHIEN }, day: { ...thanh(5.25, 3.75, DAY), op: DONGHIEN },
    quai: { ...di((t) => ({ tx: (P(t) + L(t)) / 2 }), "9 4.75"), k: `${T}L 0, ${T + 95}O -9, ${T + 215}G 5, ${T + 350}G -2, ${T + 460}G 0` },
  }, { tron: true }),
  ve: {
    outline: vien(7.7938) + tru(2),
    "outline-duo": lop(0.3, mang("yen", NEN, 2), tam(0.75, 2, "n")) + vien(7.7938) + tru(1),
    fill: mang("yen", TO) + tam(0, 1, "f") + mang("quai", QUAIT) + tru(2),
    "fill-duo": lop(0.4, mang("yen", TO, 2), tam(0, 2, "d")) + khoet(den("", "M0 4H18V17H0z"), mang("quai", QUAID), "q") + tru(1),
  },
};
