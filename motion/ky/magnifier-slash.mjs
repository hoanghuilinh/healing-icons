import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { vanhHo, CAN, CAND } from "./magnifier-check.mjs";
// Vạch chia kính làm hai: nửa trên dính liền với vạch, nửa dưới mang cán và cách vạch 1,5.
const VACH = "M17.6667 3L3 17.6667", TREN = "M15.5188 5.1479C14.1917 3.8208 12.3584 3 10.3333 3C6.2833 3 3 6.2833 3 10.3333C3 12.3584 3.8208 14.1916 5.1479 15.5188";
const TOC = "M14.8107 14.8107a1 1 0 0 1 1.4133 0l5.4827 5.4827a1 1 0 1 1-1.4133 1.4133l-5.4827-5.4813a1 1 0 0 1 0-1.4133", TOT = "M2 10.3333a8.3333 8.3333 0 0 1 14.2267-5.8933 1 1 0 0 1-1.4147 1.4147A6.3333 6.3333 0 0 0 5.8533 14.8133a1 1 0 0 1-1.4133 1.4133A8.3067 8.3067 0 0 1 2 10.3333", TOD = "M17.3173 7.876a1 1 0 0 1 1.18.7787Q18.6667 9.4707 18.6667 10.3333a8.3333 8.3333 0 0 1-10.0587 8.1547 1 1 0 1 1 .4133-1.9573q.6347.1347 1.312.136a6.3333 6.3333 0 0 0 6.204-7.6107 1 1 0 0 1 .78-1.18";
const nua = (r, s) => { const k = +(r * Math.SQRT1_2).toFixed(4), [a, b] = [+(10.3333 + k).toFixed(4), +(10.3333 - k).toFixed(4)]; return s ? `M${a - 1.2} ${b - 0.5333}L${a} ${b}A${r} ${r} 0 0 1 ${b} ${a}L${b - 0.5333} ${a - 1.2}Z` : `M${a} ${b}A${r} ${r} 0 0 0 ${b} ${a}Z`; };
// Khe hở dưới vạch đi theo nửa dưới, dài ra và rút lại cùng vạch, nên kính bị xẻ đúng lúc lưỡi chém đi qua.
const KHE = '<path data-part="khe" fill="none" stroke="#000" stroke-width="5" d="M18.0203 3.3536L3.3536 18.0203"/>';
const DUR = 820, A = 262, B = 392, D = `20L 0, 195G .8, ${A}L .8, ${B}F 0`;
const doc = (k) => `20L 0, 195G ${1.5333 * k}, ${A}O ${1.7333 * k}, ${B}F ${-0.2 * k}, 467O ${-0.5333 * k}, 640G ${0.0667 * k}, 745G 0`;
// Hai đầu vành dưới liền vào nửa trên khi vạch rút qua, và đứt ra khi vạch chém tới.
const V = vanhHo(DUR, "vanh", -11.62, 101.95, `120L 0, 215O -38, ${A + 30}L -38, ${A + 92}S 0`, `45L 0, 150O -38, ${B - 32}L -38, ${B + 12}S 0`, "duoi");
// Bản nét: nền nửa dưới nhỏ hơn một chút cho mép giấu hẳn dưới vành, không thò ra ở hai đầu.
const duo = (r, q = r) => mang("tren", nua(r, 0), 2) + khoet(KHE, mang("duoi", nua(q, 1), 2));
const ra = (k) => `${B - 5}L 0, ${B + 105}O ${k}, ${B + 130}L ${k}, 680G ${-0.16 * Math.sign(k)}, 775G 0`;
export default {
  y: "Vạch rút về góc cho vành kính liền lại, rồi chém phập xuống xẻ đôi mặt kính, nửa dưới văng ra cùng cán, rồi hai nửa khớp về chỗ cũ",
  spec: spec(DUR, {
    // Nửa trên và vạch cùng bật ngược lên.
    tren: { o: "12 12", tx: ra(-0.6667), ty: ra(-0.6667) },
    duoi: { o: "12 12", tx: ra(1.3333), ty: ra(1.3333) },
    vach: { o: "12 12", up: "tren", d: D, tx: doc(1), ty: doc(-1) }, khe: { o: "12 12", up: "duoi", d: D, tx: doc(1), ty: doc(-1) },
    ...V.bp,
  }, { tron: true }),
  ve: {
    outline: net("duoi", CAN) + net("tren", TREN) + V.ve(1) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, duo(7.3333, 6.5333)) + net("duoi", CAN) + net("tren", TREN) + V.ve(1) + net("vach", VACH),
    fill: mang("duoi", TOC) + mang("tren", TOT) + V.ve(1, TOD) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, duo(8.3333)) + mang("duoi", CAND) + net("vach", VACH),
  },
};
