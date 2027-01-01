import { spec, net, mang, mo } from "./_dung.mjs";
import { chamDeo, doi, veCham } from "./focus.mjs";
// Bốn mũi chỉ vào tâm, thứ tự trên, phải, dưới, trái; mốc là quãng mũi ấn vào (âm là lùi ra).
const MUI = [["t", "M9 2.3333L12 5.3333L15 2.3333", "ty", 1], ["p", "M21.6667 9L18.6667 12L21.6667 15", "tx", -1], ["d", "M15 21.6667L12 18.6667L9 21.6667", "ty", -1], ["l", "M2.3333 15L5.3333 12L2.3333 9", "tx", 1]];
/** moc: mốc ấn của mũi trên, phải, dưới, trái; cham: kênh của chấm. */
export const nan = (dur, moc, cham) => spec(dur, { ...Object.fromEntries(MUI.map(([k, , tr, h], i) => [k, { o: "12 12", [tr]: doi(moc[i], (v) => v * h) }])), ...chamDeo(dur, cham) });
const mui = (c) => MUI.map(([k, d]) => net(k, d, c)).join("");
const DUR = 900;
export default {
  y: "Viên bột nằm giữa bốn ngón tay: mũi trên ấn, chấm bẹp ra và trôi xuống, mũi phải, mũi dưới, mũi trái ấn nối nhau, chấm bị nắn lăn một vòng, rồi cả bốn mũi cùng ép nhẹ cho chấm tròn đúng giữa",
  spec: nan(DUR, [
    "97O -.85, 115L -.85, 198F 3.55, 230L 3.55, 316O -.3, 474L -.3, 575F 1.9, 625L 1.9, 779G -.3, 878G 0",
    "97O -.85, 201L -.85, 285F 3.55, 316L 3.55, 402O -.3, 474L -.3, 575F 1.9, 625L 1.9, 779G -.3, 878G 0",
    "97O -.85, 288L -.85, 371F 3.55, 402L 3.55, 489O 0, 575F 1.9, 625L 1.9, 779G -.3, 878G 0",
    "97O -.85, 374L -.85, 457F 3.55, 489L 3.55, 540S .9, 575F 1.9, 625L 1.9, 779G -.3, 878G 0",
  ], {
    tx: "264L 0, 286L -1.5, 316L -1.5, 407S 0, 436L 0, 458L 1.5, 489L 1.5, 575S 0", ty: "177L 0, 199L 1.5, 230L 1.5, 321S 0, 350L 0, 372L -1.5, 402L -1.5, 489S 0",
    sy: "177L 1, 199L .78, 230L .78, 286S 1.14, 316L 1.14, 350S 1, 372L .78, 402L .78, 458S 1.14, 489L 1.14, 556S 1, 583O .84, 625L .84, 762G 1.08, 872G 1",
    sx: "177L 1, 199L 1.14, 230L 1.14, 264S 1, 286L .78, 316L .78, 372S 1.14, 402L 1.14, 436S 1, 458L .78, 489L .78, 556S 1, 583O .84, 625L .84, 762G 1.08, 872G 1",
  }),
  ve: {
    outline: veCham.vanh(2) + mui(1),
    "outline-duo": veCham.nen + veCham.vanh(1) + mui(1),
    fill: veCham.to(2) + mui(1),
    "fill-duo": mo(0.4, veCham.to(2)) + mui(1),
  },
};
