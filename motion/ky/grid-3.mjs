import { spec, mo } from "./_dung.mjs";
import { luoiO } from "./grid-empty-obj-bottom-left.mjs";
// Chín ô abc / def / ghi, toạ độ theo đường giữa nét. Mốc đếm bằng khung 60 Hz, kênh của từng ô xem luoiO ở grid-empty-obj-bottom-left.mjs.
const X = [3.6667, 10.3333, 17], O = Object.fromEntries([..."abcdefghi"].map((n, i) => { const x = X[i % 3], y = X[(i / 3) | 0]; return [n, [x, y, x + 3.3333, y + 3.3333]]; }));
/** Chín ô trong một lượt: moc là mốc từng ô, root là cả lưới. */
export const chinO = (dur, { root, ...moc }) => {
  const L = luoiO(dur, O, moc, { bo: 1, sai: 0.45, yen: 0.16 });
  return {
    spec: spec(dur, { ...(root ? { root } : {}), ...L.bp }, { tron: true }),
    ve: { outline: L.net("bdfh", 2) + L.net("acegi"), "outline-duo": mo(0.3, L.nen("abcdefghi", 2)) + L.net("abcdefghi"), fill: L.dac("bdfh", 2) + L.dac("acegi"), "fill-duo": mo(0.4, L.dac("bdfh", 2)) + L.dac("acegi") },
  };
};
/** Một con chuột: trồi to lên từ khung t, bị gõ bẹp lúc t + 12. to: bốn cạnh nở lúc trồi, bep: bốn cạnh lúc bẹp; cả bốn cạnh chung nhịp nên ít dáng. */
const chuot = (t, to, bep) => Object.fromEntries(["x0", "y0", "x1", "y1"].map((k, i) => [k, `${t ? `${t}L 0, ` : ""}${t + 7}S ${to[i]}, ${t + 9}L ${to[i]}, ${t + 12}F ${bep[i]}, ${t + 15}L ${bep[i]}, ${t + 20}O 0`]));
/** Ô bên cạnh bị hích: m lúc chuột trồi, b lúc chuột bẹp bè ra. */
const hich = (t, m, b) => `${t + 1}L 0, ${t + 7}S ${m}, ${t + 9}L ${m}, ${t + 12}F ${b}, ${t + 15}L ${b}, ${t + 21}S ${0.12 * b}, ${t + 26}S 0`;
const B = 11, C = 22;
export default {
  y: "Đập chuột: ô góc trên trái trồi to lên thì bị gõ bẹp dí, ô giữa bên phải ló ra cũng ăn một gậy, rồi ô góc dưới trái ăn gậy mạnh nhất, mỗi lần ô sát bên bị hích dạt và cả lưới nẩy theo",
  ...chinO(950, {
    a: { ...chuot(0, [-1.3, -1.3, 0.9, 0.9], [-1.3, 2, 1.2, 0.3]) },
    f: { ...chuot(B, [-0.9, -0.9, 1.3, 0.9], [-1.1, 1.7, 1.2, 0]) },
    g: { ...chuot(C, [-1.3, -0.8, 1, 1.2], [-1.5, 2.1, 1.5, 0.6]), ty: hich(0, 0.6, 0) },
    b: { tx: hich(0, 0.7, 1) }, c: { tx: hich(0, 0.35, 0.65), ty: hich(B, -0.7, 0.3) },
    d: { tx: hich(B, -0.35, -0.55), ty: "1L 0, 7S .7, 9L .7, 15S 0, 23L 0, 29S -.4, 33L -.4, 36O .5, 38L .5, 43S .06, 48S 0" }, e: { tx: hich(B, -0.7, -0.9), ty: hich(0, 0.2, 0) },
    h: { tx: hich(C, 0.8, 1.3) }, i: { tx: hich(C, 0.4, 0.9), ty: hich(B, 0.7, 0) },
    root: { o: "12 12", ty: "150L 0, 200F .5, 300S -.3, 333.333L -.3, 383.333F .6, 483.333S -.4, 516.667L -.4, 566.667F 1, 616.667L 1, 733.333S -.4, 850S 0" },
  }),
};
