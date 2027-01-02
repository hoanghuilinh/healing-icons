import { spec, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// Sáu chấm của grip-dots và grip-dots-vertical.
const tron = ([x, y]) => `M${+(x - 1.6667).toFixed(4)} ${y}a1.6667 1.6667 0 1 1 3.3333 0a1.6667 1.6667 0 1 1-3.3333 0Z`;
/** nhom: [[bộ phận, [[x, y], ...], chấm giữa hay không], ...]; chấm giữa mang màu 2 ở Outline, Fill và nhạt ở Fill Duo. */
export const veCham = (nhom) => {
  const ve = (c, loc = () => true) => nhom.filter(loc).map(([p, D, giua]) => mang(p, D.map(tron).join(""), giua ? c : 1)).join("");
  return { outline: ve(2), "outline-duo": ve(1), fill: ve(2), "fill-duo": mo(0.4, ve(2, (n) => n[2])) + ve(1, (n) => !n[2]) };
};
/** Con sâu sáu chân: ba cặp chân s (sau), g (giữa), t (trước), mỗi cặp là một đốt cứng xoay quanh tâm đốt. Mốc đếm bằng khung 60 Hz. */
const DOT = { s: 5, g: 12, t: 19 };
export const conSau = (dur, moc) => spec(dur, Object.fromEntries(Object.entries(DOT).map(([n, x]) => [n, { o: `${x} 12`, ...Object.fromEntries(Object.entries(moc[n]).map(([k, m]) => [k, k60(m)])) }])), { tron: true });
export const VE = veCham(Object.entries(DOT).map(([n, x]) => [n, [[x, 9], [x, 15]], n === "g"]));
export default {
  y: "Sâu đo: cặp chân trước bám chặt, cặp chân sau kéo rẹt lên sát làm lưng gồ vồng lên cao, chân sau bám lại thì chân trước vươn dài ra phía trước, hụt chỗ bám nên cả con tuột về chỗ cũ",
  spec: conSau(950, {
    s: { tx: "6S -1.3, 7L -1.3, 17S 5.3, 21L 5.3, 30S 3.6, 33L 3.6, 43S -.6, 52S 0" },
    g: { tx: "6S -.7, 7L -.7, 17S 2.65, 20L 2.65, 29S 3.6, 33L 3.6, 42S -.4, 52S 0", ty: "6S .7, 7L .7, 17S -3.3, 20L -3.3, 29S .6, 34S 0" },
    t: { tx: "6S 0, 17L 0, 20L 0, 29S 3.2, 32L 3.2, 41S -.3, 51S 0", ty: "20L 0, 24S -1.6, 29S 0" },
  }),
  ve: VE,
};
