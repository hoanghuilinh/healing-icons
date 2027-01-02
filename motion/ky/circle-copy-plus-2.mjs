import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { dVong } from "./clone.mjs";
import { gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { netDen } from "./file.mjs";
import { k60 } from "./repeat-2.mjs";
import { doc } from "../ky-td/_td.mjs";
const SAU = "M11.1149 20.8968C12.0893 21.376 13.1736 21.6667 14.3333 21.6667C18.384 21.6667 21.6667 18.3841 21.6667 14.3333C21.6667 13.1745 21.3759 12.0901 20.8968 11.1152", CONG = "M9.6667 6.3333V13M13 9.6667H6.3333";
const V = dVong(9.6667, 9.6667, 7.3333);
/** Bi lăn trong máng. goc: bi đi quanh tâm máng, độ (dương là sang phải, lên); xa: rời khỏi lòng máng; lan: cộng quay, độ; mang: máng nghiêng quanh tâm của nó; dx, dy: máng dạt (bi đi theo). Mốc theo số khung. */
export const lanMang = (dur, { goc, xa = "1L 0", lan, nghieng, dx = "1L 0", dy = "1L 0" }) => {
  const m = [goc, xa, dx, dy].map(k60), [G, X, A, B] = m.map((s) => doc("tx", s, dur)), nut = nutCua(...m), r0 = 6.5997;
  const g = (t) => ((225 + G(t)) * Math.PI) / 180, l = (t) => r0 + X(t);
  const tx = gonMoc((t) => l(t) * Math.cos(g(t)) + 4.6667 + A(t), dur, 0.015, nut), ty = gonMoc((t) => l(t) * Math.sin(g(t)) + 4.6667 + B(t), dur, 0.015, nut);
  const bi = { o: "9.6667 9.6667", tx, ty }, d = { tx: m[2], ty: m[3] };
  return spec(dur, { bi, cong: { ...bi, deu: 90, r: k60(lan) }, mang: { o: "14.3333 14.3333", ...d, r: k60(nghieng) }, dia: { o: "14.3333 14.3333", ...d } });
};
export const VE = {
  outline: net("mang", SAU, 2) + net("bi", V()) + net("cong", CONG, 2), "outline-duo": mang("bi", V(), 2, 'opacity=".3"') + net("mang", SAU) + net("bi", V()) + net("cong", CONG),
  fill: net("mang", SAU, 2) + khoet(netDen("cong", CONG), mang("bi", V(1)), "c"), "fill-duo": khoet(den("bi", V(1)), mang("dia", dVong(14.3333, 14.3333, 8.3333)()), "s") + mang("bi", V(1), 2, 'opacity=".4"') + net("cong", CONG),
};
export default {
  y: "Bi trong máng: máng chao sang một bên, viên bi có dấu cộng lăn dọc lòng máng lên đầu này, máng chao ngược lại thì bi lăn một mạch sang đầu kia, dấu cộng quay theo đà lăn, rồi bi đung đưa nhỏ dần xuống đáy",
  spec: lanMang(1000, {
    goc: "3L 0, 14S 17, 17S 17, 31S -16, 34S -16, 46S 6, 57S 0", lan: "3L 0, 14S 90, 17S 90, 32S -90, 34S -90, 47S 8, 57S 0",
    nghieng: "10S 18, 15S 18, 27S -20, 32S -20, 43S 7, 55S 0", dx: "10S .55, 15L .55, 27S -.1, 32L -.1, 43S .1, 54S 0", dy: "10S -.1, 15L -.1, 27S .8, 32L .8, 43S -.1, 54S 0",
  }),
  ve: VE,
};
