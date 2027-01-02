import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nenDuong } from "./grid-layout-9.mjs";
import { nhan } from "./grid-empty-obj-bottom-left.mjs";
// Bốn bóng a b / c d. Bóng trôi liên tục; chỗ áp vào hai bóng kề bị dẹt thành cạnh phẳng, vẽ sẵn theo nấc dẹt p nên nét luôn dày 2.
const R = 3.3333, CO = { a: [-1, -1], b: [1, -1], c: [-1, 1], d: [1, 1] }, TAM = 5.3333, KHE = 1.05, s = (n) => +n.toFixed(2), K = 0.5523;
/** Bóng dẹt p đơn vị ở hai phía quay vào giữa (h, v: bóng nằm bên nào), phía ngoài phồng bù. */
const bong = ([h, v]) => ([p]) => {
  const a = R - p, u = 1.2 * p, g = R - 1.35 * p, r = R + 0.3 * p, c = 0.25 * p, M = ([x, y]) => `${s(12 + h * (TAM - x))} ${s(12 + v * (TAM - y))}`;
  const cong = (P, Q, dung) => (dung ? `C${M([P[0], P[1] + K * (Q[1] - P[1])])} ${M([Q[0] - K * (Q[0] - P[0]), Q[1]])} ${M(Q)}` : `C${M([P[0] + K * (Q[0] - P[0]), P[1]])} ${M([Q[0], Q[1] - K * (Q[1] - P[1])])} ${M(Q)}`);
  const A = [a, -u], B = [a, a - g], C = [a - g, a], D = [-u, a], E = [-r, -c], F = [-c, -r];
  return nenDuong(`M${M(A)}${p ? "L" + M(B) : ""}${cong(B, C, true)}${p ? "L" + M(D) : ""}${cong(D, E, false)}${cong(E, F, true)}${cong(F, A, false)}Z`);
};
/** gan: mỗi bóng trôi về giữa bao nhiêu (theo cả hai chiều), dẹt tự tính để khe giữa hai bóng giữ KHE (dẹt trước một khung hình nên màn 75 đến 144 Hz không chạm nhau); rieng: { a: {tx, ty, sx, sy, tx2...}, ... }; root: cả chùm. Mốc đếm bằng khung 60 Hz. */
export const bongBong = (dur, { gan, rieng = {}, root }) => {
  const f = doc("tx", k60(gan), dur), K6 = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k === "o" ? m : k60(m)])), bp = {}, P = {};
  for (const [n, [h, v]] of Object.entries(CO)) {
    bp[n] = { o: `${s(12 + h * TAM)} ${s(12 + v * TAM)}`, ...K6({ tx: nhan(-h, gan), ty: nhan(-v, gan), ...rieng[n] }) };
    P[n] = dangNe(dur, n, (t) => [Math.ceil(Math.max(0, Math.max(f(t), f(t + 50 / 3)) - 1 + KHE / 2 - 0.05) * 2) / 2], [0.5], { o: "12 12", up: n, tranh: [k60(gan)] }); Object.assign(bp, P[n].bp);
  }
  const ve = (ten, kieu, c = 1) => [...ten].map((n) => lopDang(P[n], bong(CO[n]), kieu, c)).join("");
  return {
    spec: spec(dur, { ...(root ? { root: K6(root) } : {}), ...bp }, { tron: true }),
    ve: { outline: ve("bc", "net", 2) + ve("ad", "net"), "outline-duo": mo(0.3, ve("abcd", "mang", 2)) + ve("abcd", "net"), fill: ve("bc", "dac", 2) + ve("ad", "dac"), "fill-duo": mo(0.4, ve("bc", "dac", 2)) + ve("ad", "dac") },
  };
};
/** Bóng run méo sau khi bật rời ở khung t; d là 1 hay -1 để hai bóng kề méo ngược nhau. */
export const run = (t, d, m = 0.1) => Object.fromEntries([["sx", 1], ["sy", -1]].map(([k, h]) => { const v = (q) => +(1 + h * d * m * q).toFixed(3); return [k, `${t}L 1, ${t + 5}S ${v(1)}, ${t + 10}S ${v(-0.75)}, ${t + 15}S ${v(0.45)}, ${t + 20}S ${v(-0.2)}, ${t + 25}S 1`]; }));
const T = 27;
export default {
  y: "Bong bóng xà phòng: bốn bóng lững lờ dạt ra rồi trôi dính vào nhau, chỗ áp bị dẹt thành cạnh phẳng, cả chùm run nghiêng một nhịp, rồi bật rời văng ra tròn xoe, méo qua méo lại nhỏ dần",
  ...bongBong(950, {
    gan: `7S -.5, 9L -.5, 19S 2, 23S 1.85, ${T}S 2.05, ${T + 4}O -.95, ${T + 6}L -.95, ${T + 14}S .3, ${T + 22}S 0`,
    rieng: { a: run(T, 1), b: run(T, -1), c: run(T, -1), d: run(T, 1) },
    root: { o: "12 12", r: `9L 0, 19S -10, 23S -7, ${T}S -11, ${T + 5}O 6, ${T + 14}S -2, ${T + 22}S 0` },
  }),
};
