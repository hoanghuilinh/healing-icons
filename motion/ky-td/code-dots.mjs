import { spec } from "./_td.mjs";
import goc from "../ky/code-dots.mjs";
const DUR = 960, T = [165, 220, 275];
/** Một ngoặc: h = -1 bên trái, 1 bên phải; t là lúc chấm sát nó bung lên hất nó đi. */
const vang = (p, m, h, t) => {
  const tx = `145O ${-1.4 * h}, ${t}L ${-1.4 * h}, ${t + 190}O ${4 * h}, ${t + 235}L ${4 * h}, ${t + 400}F ${-0.8 * h}, ${t + 530}G 0`;
  const r = (k) => `145O ${-4 * k}, ${t}L ${-4 * k}, ${t + 190}O ${17 * k}, ${t + 235}L ${17 * k}, ${t + 400}F ${-5 * k}, ${t + 530}G 0`;
  return { [p + "t"]: { o: `${m} 12`, tx, r: r(h) }, [p + "d"]: { o: `${m} 12`, tx, r: r(-h) } };
};
/** Một chấm: bật từ lúc t lên cao, toả sang bên `toa`, rơi xuống đúng lúc hai ngoặc chụm về. */
const no = (x, t, cao, ep, toa) => ({
  o: `${x} 12`,
  tx: ep ? `145O ${ep}, ${t}L ${ep}, ${t + 190}O ${toa}, ${t + 400}F ${ep / 3}, ${t + 530}G 0` : "10L 0",
  ty: `145O 1, ${t}L 1, ${t + 190}O ${-cao}, ${t + 220}L ${-cao}, ${t + 400}F 0, ${t + 450}O .6, ${t + 580}G 0`,
  sy: `145O .8, ${t}L .8, ${t + 60}O 1.2, ${t + 190}G 1, ${t + 400}F 1.15, ${t + 450}O .8, ${t + 580}G 1`,
  sx: `145O 1.14, ${t}L 1.14, ${t + 60}O .86, ${t + 190}G 1, ${t + 400}F .92, ${t + 450}O 1.16, ${t + 580}G 1`,
});
export default {
  y: "Hai ngoặc bóp chặt dồn ba chấm lại, ba chấm nổ tung lên cao như bắp rang toả ra hai bên, hất hai ngoặc văng rộng và mở toang, rồi chấm rơi xuống, hai ngoặc chụm về ôm lấy và nằm yên",
  spec: spec(DUR, {
    ...vang("l", 2.3333, -1, T[0] + 10), ...vang("p", 21.6667, 1, T[2] + 10),
    c1: no(7.6667, T[0], 4.6, 1, -1.6), c2: no(12, T[1], 7.4, 0, 0), c3: no(16.3333, T[2], 4.6, -1, 1.6),
  }),
  ve: goc.ve,
};
