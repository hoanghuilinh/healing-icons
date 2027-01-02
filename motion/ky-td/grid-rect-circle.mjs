import { spec } from "../ky/_dung.mjs";
import { datNan, nan, veNan, O } from "../ky/grid-rect-circle.mjs";
// Chạm nhau lần một theo chiều dọc thì đổi hình, chạm lần hai theo chiều ngang thì trả hình. Cạnh chỗ chạm đứng yên, cạnh phía ngoài dồn vào nên khe ở chỗ chạm không đổi lúc bẹp.
const N = 69, M = "13L 0, 17L 1, 38L 1, 42L 0", DOC = "13L 0, 15O 1.5, 17L 1.5, 22S 0", NGANG = "38L 0, 40O 1.5, 42L 1.5, 47S 0";
const o = (n) => {
  const t = n < "c" ? -1 : 1, p = n === "a" || n === "d" ? -1 : 1;
  const ep = [[DOC, -0.45, t < 0 ? 1 : 0, 0.45, t < 0 ? 0 : -1], [NGANG, p < 0 ? 1 : 0, -0.45, p < 0 ? 0 : -1, 0.45]];
  return { ...nan(N, n === "a" || n === "c", M, ep), ty: `6S ${t * 1.8}, 13F ${-t * 0.95}, 17L ${-t * 0.95}, 26O ${t * 4.9}, 28L ${t * 4.9}, 37S 0`, tx: `27L 0, 31S ${p * 1.6}, 38F ${-p * 0.95}, 42L ${-p * 0.95}, 49O ${p * 5}, 50L ${p * 5}, 60S ${-p * 0.2}, 66S 0` };
};
const D = datNan(1150, O, { a: o("a"), b: o("b"), c: o("c"), d: o("d") }, 0.75, 0.4);
export default {
  y: "Đập tay đổi áo: hàng trên và hàng dưới lao vào nhau bẹp dí, vuông thành tròn, tròn thành vuông, bật văng khỏi nóc và khỏi đáy, rồi cột trái cột phải lao vào đập lần nữa thì hình được trả lại, văng ra hai bên rồi về",
  spec: spec(1150, D.bp, { tron: true }), ve: veNan(D),
};
