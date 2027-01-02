import { spec, net, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { datNan, cong, O } from "./grid-rect-circle.mjs";
// a (trên trái), c (dưới phải) là vuông; d (dưới trái) là tròn; b là dấu cộng trên phải.
const CONG = "M17.3333 3.6667v6.6667M20.6667 7h-6.6667", { b: _, ...BA } = O;
/** Dây chuyền bốn vật. moc.a, c, d như datNan; moc.b: { tx, ty, r }. Mốc đếm bằng khung 60 Hz. */
export const dayChuyen = (dur, { b, ...moc }) => {
  const D = datNan(dur, BA, moc), c = (m) => net("b", CONG, m);
  return { spec: spec(dur, { ...D.bp, b: { o: "17.3333 7", deu: 90, ...Object.fromEntries(Object.entries(b).map(([k, v]) => [k, k60(v)])) } }, { tron: true }), ve: {
    outline: D.net("ac") + D.net("d", 2) + c(2), "outline-duo": mo(0.3, D.nen("ac", 2)) + D.net("acd") + c(1), fill: D.dac("ac") + D.dac("d", 2) + c(2), "fill-duo": mo(0.4, D.dac("d", 2), c(2)) + D.dac("ac"),
  } };
};
/** Bẹp đứng trên đáy: lùn m thì bè ra 0,45m mỗi bên. */
export const lun = (N, m) => ({ y0: cong(N, [1, m]), x0: cong(N, [-0.45, m]), x1: cong(N, [0.45, m]) });
const N = 57;
export default {
  y: "Máy dây chuyền: ô vuông trên nhấc lên rồi rơi đè cục tròn bẹp dí, cục tròn bật ra lăn sang hích ô vuông dưới, ô này nẩy nghiêng lên húc đầu vào dấu cộng, cộng quay nửa vòng rồi dừng",
  ...dayChuyen(950, {
    a: { ty: "4S -1.5, 5L -1.5, 10F 1.7, 14S 3.35, 15L 3.35, 21S -.9, 30S .15, 37S 0" },
    d: { tx: "15L 0, 20F 2, 21L 2, 30S -.5, 38S 0", ...lun(N, "9L 0, 13S 1.8, 15L 1.8, 20S -.3, 25S .15, 30S 0") },
    c: { ty: "20L 0, 25O -1.2, 26L -1.2, 33F 0", tx: "20L 0, 24O .7, 34S 0", r: "20L 0, 26O 12, 33S 0", ...lun(N, "33L 0, 35O .8, 40S -.2, 46S 0") },
    b: { ty: "22L 0, 27O -1.5, 37S 0", r: "23L 0, 38S 190, 46S 180" },
  }),
};
