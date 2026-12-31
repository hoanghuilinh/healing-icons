import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
// Vali riêng của icon này: dấu trừ đẩy thì vali thu hẹp lại như bớt đồ. Nét chỉ dời và ngắn đi (d) chứ không co, nên độ dày và góc bo giữ nguyên.
const DUR = 900, T = 320, op = (a, b) => `0L ${a}, 1L ${b}, ${DUR - 3}L ${b}, ${DUR - 2}L ${a}`;
const QUAI = "M8.3333 12V3C8.3333 2.264 8.9307 1.6667 9.6667 1.6667H14.3333C15.0693 1.6667 15.6667 2.264 15.6667 3V12", QUAID = "M9.3333 3C9.3333 2.816 9.4827 2.6667 9.6667 2.6667H14.3333C14.5173 2.6667 14.6667 2.816 14.6667 3V12H16.6667V3C16.6667 1.712 15.6213 .6667 14.3333 .6667H9.6667C8.3787 .6667 7.3333 1.712 7.3333 3V12H9.3333z";
const QUAIT = "M15.6667 7.3333C15.1147 7.3333 14.6667 6.8853 14.6667 6.3333V3C14.6667 2.816 14.5173 2.6667 14.3333 2.6667H9.6667C9.4827 2.6667 9.3333 2.816 9.3333 3V6.3333C9.3333 6.8853 8.8853 7.3333 8.3333 7.3333C7.7813 7.3333 7.3333 6.8853 7.3333 6.3333V3C7.3333 1.7133 8.38 .6667 9.6667 .6667H14.3333C15.62 .6667 16.6667 1.7133 16.6667 3V6.3333C16.6667 6.8853 16.2187 7.3333 15.6667 7.3333Z";
const TO = "M11.3333 19.6667C11.3333 18.012 12.6787 16.6667 14.3333 16.6667H21C21.616 16.6667 22.1893 16.8547 22.6667 17.1747V9C22.6667 6.9773 21.0227 5.3333 19 5.3333H5C2.9773 5.3333 1.3333 6.9773 1.3333 9V17.6667C1.3333 19.6893 2.9773 21.3333 5 21.3333H11.8413C11.5213 20.856 11.3333 20.2827 11.3333 19.6667Z";
const NEN = "M5 6.3333H18.6667C20.14 6.3333 21.3333 7.5267 21.3333 9V16.6853C21.224 16.6733 21.112 16.6667 21 16.6667H14.3333C12.676 16.6667 11.3333 18.0093 11.3333 19.6667C11.3333 19.7787 11.3396 19.9587 11.3516 20.068L5 20C3.5267 20 2.3333 18.8067 2.3333 17.3333V9C2.3333 7.5267 3.5267 6.3333 5 6.3333Z";
// Dấu trừ: [lúc, đường cong, đầu trái, đầu phải]. Lúc nghỉ là nét gốc, lúc động là một nét dài vẽ bao nhiêu dài bấy nhiêu.
const DAI = 17.3333, YEN = "M21 19.6667H14.3333", DONG = `M23 19.6667H${23 - DAI}`, tru = (c) => net("yen", YEN, c) + net("tru", DONG, c, AN);
const MOC = [[0, "L", 14.3333, 21], [165, "O", 18, 22.8], [205, "L", 18, 22.8], [T, "F", 13.2, 22.5333], [T + 100, "O", 9.2, 21.2], [T + 130, "L", 9.2, 21.2], [T + 310, "G", 14.7333, 20.8], [T + 430, "G", 14.3333, 21]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const D = doc(theo((a) => a), DUR);
// Cạnh phải của vali lùi vào (P), cạnh trái bị đẩy nhẹ (L); đầu nét đáy lùi trước mũi dấu trừ, luôn cách 0,65.
const P = doc(`${T}L 0, ${T + 105}O -3.3333, ${T + 135}L -3.3333, ${T + 315}G .4, ${T + 440}G 0`, DUR), L = doc(`${T}L 0, ${T + 105}O -.6667, ${T + 135}L -.6667, ${T + 315}G .08, ${T + 440}G 0`, DUR);
const DAY = (t) => Math.min(10.392 + L(t), D(t) - 2.8667), di = (f, o = "12 12") => khung(DUR, o, undefined, f);
const thanh = (dai, dau, cuoi) => di((t) => ({ tx: L(t), d: (1 - (cuoi(t) - dau - L(t)) / dai) / 1.01 }));
const TRAI = "M5 20.3333C3.5267 20.3333 2.3333 19.1387 2.3333 17.6667V9C2.3333 7.528 3.5267 6.3333 5 6.3333", PHAI = "M19 6.3333C20.4733 6.3333 21.6667 7.528 21.6667 9V15.7243";
const vien = (y) => khoet(den("", "M-5.3333 6.6667H29.3333V17.3333H-5.3333z"), net("quai", QUAI), "q") + net("yen", `M21.6667 15.7243V9C21.6667 7.528 20.4733 6.3333 19 6.3333H5C3.5267 6.3333 2.3333 7.528 2.3333 9V17.6667C2.3333 19.1387 3.5267 20.3333 5 20.3333H${y}`) + net("trai", TRAI, 1, AN + ' style="stroke-linecap:butt"') + net("tren", "M5 6.3333H20", 1, AN) + net("day", "M5 20.3333H12", 1, AN) + net("phai", PHAI, 1, AN);
/** Lòng vali lúc động: tấm bo hai góc trái kéo dài sang phải, cạnh phải do miếng khoét "mep" định ra, chỗ khuyết do dấu trừ khoét ra. v: lùi vào 0 (bản tô) hay 0,75 (nền). */
const tam = (v, c, id) => khoet(netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN) + den("mep", `M19 ${5.3333 + v}A${3.6667 - v} ${3.6667 - v} 0 0 1 ${22.6667 - v} 9V17.6667A${3.6667 - v} ${3.6667 - v} 0 0 1 19 ${21.3333 - v}V40H53.3333V-16H19z`),
  mang("tam", `M26.6667 ${5.3333 + v}H5A${3.6667 - v} ${3.6667 - v} 0 0 0 ${1.3333 + v} 9V17.6667A${3.6667 - v} ${3.6667 - v} 0 0 0 5 ${21.3333 - v}H26.6667z`, c, AN), id);
const lop = (o, a, b) => `<g data-lop="" opacity="${o}">${a}${b}</g>`, DONGHIEN = op(0, 1);
export default {
  y: "Dấu trừ co ngắn lùi lại rồi phóng dài húc vào đáy vali, đẩy cạnh phải dồn vào làm vali hẹp hẳn lại như vừa bớt đồ, quai trượt theo và nghiêng trễ, rồi dấu trừ rút về và vali giãn ra như cũ",
  spec: spec(DUR, {
    tru: { o: "17.6667 19.6667", tx: theo((a, b) => b - 23), d: theo((a, b) => (1 - (b - a) / DAI) / 1.01), op: DONGHIEN },
    yen: { o: "17.6667 19.6667", op: op(1, 0) },
    trai: { ...di((t) => ({ tx: L(t) })), op: DONGHIEN }, tam: { ...di((t) => ({ tx: L(t) })), op: DONGHIEN },
    phai: { ...di((t) => ({ tx: P(t) })), op: DONGHIEN }, mep: di((t) => ({ tx: P(t) })),
    tren: { ...thanh(15, 5, (t) => 19 + P(t)), op: DONGHIEN }, day: { ...thanh(7, 5, DAY), op: DONGHIEN },
    quai: { ...di((t) => ({ tx: (P(t) + L(t)) / 2 }), "12 6.3333"), k: `${T}L 0, ${T + 95}O -9, ${T + 215}G 5, ${T + 350}G -2, ${T + 460}G 0` },
  }, { tron: true }),
  ve: {
    outline: vien(10.3917) + tru(2),
    "outline-duo": lop(0.3, mang("yen", NEN, 2), tam(1, 2, "n")) + vien(10.3917) + tru(1),
    fill: mang("yen", TO) + tam(0, 1, "f") + mang("quai", QUAIT) + tru(2),
    "fill-duo": lop(0.4, mang("yen", TO, 2), tam(0, 2, "d")) + khoet(den("", "M0 5.3333H24V22.6667H0z"), mang("quai", QUAID), "q") + tru(1),
  },
};
