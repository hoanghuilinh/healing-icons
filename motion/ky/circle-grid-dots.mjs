import { spec } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { veBi, cung, kenh, yenBi, hienBi } from "./circle-dots.mjs";
const HUONG = { l: [0, -1], x: [0, 1], t: [-1, 0], p: [1, 0] }, nhan = (m, k) => k60(m).replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${v * k + 0}`);
/** Tay cầm: l x t p g là năm phím trên, dưới, trái, phải, giữa (cỡ); xoe: bốn phím ngoài dạt ra khỏi tâm; cum: cả năm phím dạt theo phía bấm; v: vòng; root: cả tay cầm. */
export const tayCam = (dur, { phim, xoe, cum, v, root }) => spec(dur, {
  root: { o: "12 12", ...kenh(root) }, v: { o: "12 12", ...kenh(v) }, ...yenBi(dur, v), cum: { o: "12 12", ...kenh(cum), ...(cum.r ? { deu: 90 } : {}) }, g: { o: "12 12", up: "cum", op: hienBi(dur), s: k60(phim.g) },
  ...Object.fromEntries(Object.entries(HUONG).map(([k, [x, y]]) => [k, { o: `${12 + 4.4 * x} ${12 + 4.4 * y}`, up: "cum", op: hienBi(dur), s: k60(phim[k]), [x ? "tx" : "ty"]: nhan(xoe, x || y) }])),
}, { tron: true });
export const VE = veBi([["g", 0, 0], ["l", 0, -1], ["x", 0, 1], ["t", -1, 0], ["p", 1, 0]], [4.1667, 1], [4.6667, 1.3333], cung);
export default {
  y: "Tay cầm chơi game: bấm liền tay trên, dưới, trái, phải, phím nào bị ấn thì bẹt to ra và cả tay cầm chúi về phía đó, rồi bấm chốt phím giữa, bốn phím quanh bật dạt ra, vòng căng lên một cái",
  spec: tayCam(950, {
    phim: { l: "4L 1, 9S 1.55, 11L 1.55, 16S 1", x: "11L 1, 17S 1.55, 19L 1.55, 24S 1", t: "18L 1, 24S 1.55, 26L 1.55, 31S 1", p: "25L 1, 31S 1.55, 33L 1.55, 38S 1", g: "31L 1, 35S .75, 40S 1.75, 42L 1.75, 50S .93, 57S 1" },
    xoe: "31L 0, 35S -.5, 40S 1.3, 42L 1.3, 50S -.2, 57S 0",
    cum: { ty: "4S .4, 9S -1.1, 11L -1.1, 17S 1.1, 19L 1.1, 24S 0", tx: "18L 0, 24S -1.1, 26L -1.1, 31S 1.1, 33L 1.1, 38S 0" },
    v: { s: "33L 1, 36S .95, 41S 1.075, 43L 1.075, 50S .985, 55S 1" },
    root: { ty: "4S .5, 9S -1.2, 11L -1.2, 17S 1.2, 19L 1.2, 24S 0", tx: "18L 0, 24S -1.2, 26L -1.2, 31S 1.2, 33L 1.2, 38S 0" },
  }),
  ve: VE,
};
