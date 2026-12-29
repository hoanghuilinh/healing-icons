import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { vanhHo, CAN, CAND } from "./magnifier-check.mjs";
// Vạch chia kính làm hai: nửa trên dính liền với vạch, nửa dưới mang cán và cách vạch 1,5.
const VACH = "M13.25 2.25L2.25 13.25", TREN = "M11.6391 3.8609C10.6438 2.8656 9.2688 2.25 7.75 2.25C4.7125 2.25 2.25 4.7125 2.25 7.75C2.25 9.2688 2.8656 10.6437 3.8609 11.6391";
const TOC = "M11.108 11.108a.75.75 0 0 1 1.06 0l4.112 4.112a.75.75 0 1 1-1.06 1.06l-4.112-4.111a.75.75 0 0 1 0-1.06", TOT = "M1.5 7.75a6.25 6.25 0 0 1 10.67-4.42.75.75 0 0 1-1.061 1.061A4.75 4.75 0 0 0 4.39 11.11a.75.75 0 0 1-1.06 1.06A6.23 6.23 0 0 1 1.5 7.75", TOD = "M12.988 5.907a.75.75 0 0 1 .885.584Q14 7.103 14 7.75a6.25 6.25 0 0 1-7.544 6.116.75.75 0 1 1 .31-1.468q.476.101.984.102a4.75 4.75 0 0 0 4.653-5.708.75.75 0 0 1 .585-.885";
const nua = (r, s) => { const k = +(r * Math.SQRT1_2).toFixed(4), [a, b] = [+(7.75 + k).toFixed(4), +(7.75 - k).toFixed(4)]; return s ? `M${a - 0.9} ${b - 0.4}L${a} ${b}A${r} ${r} 0 0 1 ${b} ${a}L${b - 0.4} ${a - 0.9}Z` : `M${a} ${b}A${r} ${r} 0 0 0 ${b} ${a}Z`; };
// Khe hở dưới vạch đi theo nửa dưới, dài ra và rút lại cùng vạch, nên kính bị xẻ đúng lúc lưỡi chém đi qua.
const KHE = '<path data-part="khe" fill="none" stroke="#000" stroke-width="3.75" d="M13.5152 2.5152L2.5152 13.5152"/>';
const DUR = 820, A = 262, B = 392, D = `20L 0, 195G .875, ${A}L .875, ${B}F 0`;
const doc = (k) => `20L 0, 195G ${1.15 * k}, ${A}O ${1.3 * k}, ${B}F ${-0.15 * k}, 467O ${-0.4 * k}, 640G ${0.05 * k}, 745G 0`;
// Hai đầu vành dưới liền vào nửa trên khi vạch rút qua, và đứt ra khi vạch chém tới.
const V = vanhHo(DUR, "vanh", -11.62, 101.95, `120L 0, 215O -38, ${A + 30}L -38, ${A + 92}S 0`, `45L 0, 150O -38, ${B - 32}L -38, ${B + 12}S 0`, "duoi");
// Bản nét: nền nửa dưới nhỏ hơn một chút cho mép giấu hẳn dưới vành, không thò ra ở hai đầu.
const duo = (r, q = r) => mang("tren", nua(r, 0), 2) + khoet(KHE, mang("duoi", nua(q, 1), 2));
const ra = (k) => `${B - 5}L 0, ${B + 105}O ${k}, ${B + 130}L ${k}, 680G ${-0.12 * Math.sign(k)}, 775G 0`;
export default {
  y: "Vạch rút về góc cho vành kính liền lại, rồi chém phập xuống xẻ đôi mặt kính, nửa dưới văng ra cùng cán, rồi hai nửa khớp về chỗ cũ",
  spec: spec(DUR, {
    // Nửa trên và vạch cùng bật ngược lên.
    tren: { o: "9 9", tx: ra(-0.5), ty: ra(-0.5) },
    duoi: { o: "9 9", tx: ra(1), ty: ra(1) },
    vach: { o: "9 9", up: "tren", d: D, tx: doc(1), ty: doc(-1) }, khe: { o: "9 9", up: "duoi", d: D, tx: doc(1), ty: doc(-1) },
    ...V.bp,
  }, { tron: true }),
  ve: {
    outline: net("duoi", CAN) + net("tren", TREN) + V.ve(1) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, duo(5.5, 4.9)) + net("duoi", CAN) + net("tren", TREN) + V.ve(1) + net("vach", VACH),
    fill: mang("duoi", TOC) + mang("tren", TOT) + V.ve(1, TOD) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, duo(6.25)) + mang("duoi", CAND) + net("vach", VACH),
  },
};
