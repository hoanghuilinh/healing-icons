import { spec, mang, mo, khoet } from "./_dung.mjs";
/* Ba cột mức ưu tiên (priority-*-2), đáy thẳng hàng. Đầu cột (`di1`..`di3`) chỉ trượt nên nét và góc bo không đổi khi cột cao thấp;
   chân cột (`ca1`..`ca3`) đứng trên đáy và mang cả cột khi cột nhảy.
   Số là tim nét của viền: cột rộng 3,3333, đáy y 20,3333, góc bo 1,3333. */
const COT = [[3, 15.6667], [10.3333, 10.3333], [17.6667, 3.6667]], W = 3.3333, DAY = 20.3333;
const n4 = (v) => +v.toFixed(4);
/** Chuyển động ba cột. cao: dãy mốc dời của từng đầu cột (âm là cao lên); nhay: dãy mốc nhấc cả từng cột khỏi đáy. */
export const baCot = (dur, cao, nhay = []) => spec(dur, {
  ...Object.fromEntries(cao.flatMap((d, i) => {
    const o = `${n4(COT[i][0] + W / 2)} 21.3333`, up = `ca${i + 1}`;
    return [[up, { o, ty: nhay[i] ?? "0L 0" }], [`di${i + 1}`, { o, up, ty: d }]];
  })),
}, { tron: true });
// Một cột là một hình liền: đầu cột kéo thân dài xuống dưới, chân cột là phần che (không có chỗ nối nên không hở sọc).
const than = (i, le, r) => { const [x, y0] = COT[i], w = n4(W + 2 * le), g = n4(w - 2 * r); return `M${n4(x - le)} 31V${n4(y0 - le + r)}a${r} ${r} 0 0 1 ${r}-${r}h${g}a${r} ${r} 0 0 1 ${r} ${r}V31z`; };
const day = (i, le, r) => { const x = n4(COT[i][0] - le), y = n4(DAY + le), w = n4(W + 2 * le), g = n4(w - 2 * r); return `M${n4(x - 1.8)} ${n4(y - r)}h1.8a${r} ${r} 0 0 0 ${r} ${r}h${g}a${r} ${r} 0 0 0 ${r}-${r}h1.8V60H${n4(x - 1.8)}z`; };
const RA = 2.3333, RB = 0.3333;
const lap = (part, d, mau) => `<path data-part="${part}" fill="${mau}" d="${d}"/>`;
/** Các cột trong k: rong là cột chỉ có viền (khoét lòng), không thì đặc. */
const cac = (k, c, rong, id) => k.length ? khoet(k.map((i) => (rong ? lap(`di${i + 1}`, than(i, -1, RB), "#000") + lap(`ca${i + 1}`, day(i, -1, RB), "#fff") : "") + lap(`ca${i + 1}`, day(i, 1, RA), "#000")).join(""), k.map((i) => mang(`di${i + 1}`, than(i, 1, RA), c)).join(""), id) : "";
// Ruột nhạt của Outline Duo: mép nằm dưới viền.
const ruot = (k) => khoet(k.map((i) => lap(`ca${i + 1}`, `M${n4(COT[i][0] - 1.8)} ${DAY - 0.5}h${n4(W + 3.6)}V60h-${n4(W + 3.6)}z`, "#000")).join(""), k.map((i) => mang(`di${i + 1}`, `M${COT[i][0]} ${n4(COT[i][1] + 0.5)}h${W}V31h-${W}z`, 2)).join(""), "n");
/** Bốn style. so: số cột đặc tính từ trái (1 thấp, 2 vừa, 3 cao), các cột còn lại rỗng (Fill Duo: nhạt). */
export const veCot = (so) => {
  const D = [0, 1, 2].filter((i) => i < so), V = [0, 1, 2].filter((i) => i >= so);
  return {
    outline: cac(V, 1, true, "r") + cac(D, 2, false, "d"),
    "outline-duo": mo(0.3, ruot(D)) + cac([0, 1, 2], 1, true, "r"),
    fill: cac(V, 1, true, "r") + cac(D, 2, false, "d"),
    "fill-duo": (V.length ? mo(0.4, cac(V, 2, false, "r")) : "") + cac(D, 1, false, "d"),
  };
};
export default {
  y: "Mức cao: ba cột vọt lên dồn dập từ thấp tới cao, cột trước chưa kịp xuống cột sau đã vượt qua, cột cuối vọt mạnh tới mức kéo cả ba bật khỏi mặt đất, rồi cùng rơi xuống lún một nhịp",
  spec: baCot(900, [
    "95O 1, 130L 1, 275O -5.6, 540L -5.6, 640F 1, 800O 0",
    "185S 2.4, 215L 2.4, 375O -4, 540L -4, 640F 1.3, 805O 0",
    "280S 3.4, 305L 3.4, 470O -.9, 540L -.9, 640F 1.6, 810O 0",
  ], Array(3).fill("390L 0, 500O -1.4, 540L -1.4, 625F 0")),
  ve: veCot(3),
};
