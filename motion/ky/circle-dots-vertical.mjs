import { spec } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { veBi, kenh, yenBi, hienBi } from "./circle-dots.mjs";
/** Truyền va chạm: a b c là quãng dịch dọc của bi trên, giữa, dưới so với vòng; v: vòng méo; root: cả vòng. Nghỉ thì hai bi kề cách nhau 2, bi dưới cách đáy 2,67. */
export const truyen = (dur, { a, b, c, v, root }) => spec(dur, {
  root: { o: "12 12", ...kenh(root) }, v: { o: "12 12", ...kenh(v) }, ...yenBi(dur, v),
  a: { o: "12 7.3333", ty: k60(a), op: hienBi(dur) }, b: { o: "12 12", ty: k60(b), op: hienBi(dur) }, c: { o: "12 16.6667", ty: k60(c), op: hienBi(dur) },
}, { tron: true });
export const VE = veBi([["b", 0, 0], ["a", 0, -1], ["c", 0, 1]], [4.6667, 1.3333]);
export default {
  y: "Truyền va chạm: bi trên nhấc lên rồi rơi đập bi giữa, bi giữa lao xuống đập bi dưới, bi dưới thụi đáy vòng làm vòng lún dài xuống, đáy dội trả thì cú đập truyền ngược lên, bi trên bị hất tung gần chạm trần rồi rơi về",
  spec: truyen(950, {
    a: "8S -1.75, 9L -1.75, 15F 1.65, 19O 1.1, 35L 1.1, 40O -1.9, 48S .25, 57S 0",
    b: "15L 0, 19L 1.65, 23O 1.3, 31L 1.3, 35L -.55, 40O -.3, 49S .15, 57S 0",
    c: "19L 0, 23L 2.25, 27L 2.25, 31L -.35, 36O .1, 44S .2, 57S 0",
    v: { sy: "23L 1, 27S 1.045, 33S .97, 42S 1.01, 52S 1", sx: "23L 1, 27S .95, 33S 1.03, 42S .99, 52S 1" },
    root: { ty: "8S -.3, 15S 0, 22L 0, 27S .8, 34S -.7, 43S .25, 53S 0" },
  }),
  ve: VE,
};
