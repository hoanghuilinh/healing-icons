import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
import { veVach, vachCong } from "./menu.mjs";
// ===== Vạch trên là người nhảy, vạch dưới là tấm bạt căng hai đầu =====
const X = [2.3333, 21.6667], TREN = 7.6667, DUOI = 16.3333, KHE = 0.75, CHAM = DUOI - TREN - 2 - KHE;
/** y: vạch trên đi xuống bao nhiêu; b: nó cong bao nhiêu (dương là bụng trĩu xuống); a: bạt võng bao nhiêu. Chạm bạt thì vạch trên nằm ôm theo mặt bạt, giữ khe `KHE`. */
export const nhunBat = (dur, { y, b, a }, chum = 0) => {
  const [fy, fb, fa] = [y, b, a].map((m) => doc("tx", m, dur));
  const om = (t) => { const v = fa(t); let q = fb(t), h = Math.min(fy(t), CHAM); const du = h + q - CHAM - v; if (du > 0) { const g = Math.min(du, Math.max(0, q - v)); q -= g; h = Math.min(h, CHAM + v - q); } return [h, q]; };
  const A = dangNe(dur, "a", nacMin(dur, [(t) => om(t)[0], (t) => om(t)[1]], [0.22, 0.25], [0.12, 0.12]), [0.1, 0.1]), B = dangNe(dur, "b", nacMin(dur, [fa], [0.2], [0.1]), [0.1]);
  const thu = (v) => Math.abs(v) * chum;
  return { do: (t) => { const [h, q] = om(t); return [Math.min(fa(t) + CHAM + KHE - h - q, CHAM + KHE - h), h, q, fa(t)]; }, spec: spec(dur, { ...A.bp, ...B.bp }, { tron: true }), ve: veVach([(c) => lopDang(A, ([h, q]) => vachCong(X[0] + thu(q), X[1] - thu(q), TREN + h, q), "net", c), (c) => lopDang(B, ([v]) => vachCong(X[0], X[1], DUOI, v), "net", c)], [1], [1]) };
};
const { do: d, ...moi } = nhunBat(900, {
  y: "125S -1.8, 145L -1.8, 300F 5.9, 442L 5.9, 595S -4.1, 620L -4.1, 765S .3, 865S 0",
  b: "70S -.5, 145S 0, 250S 1, 300L .9, 335L 1.6, 405O 2.9, 418L 2.9, 490S -1.7, 535S -1.6, 625S 0, 700S .6, 790S -.2, 870S 0",
  a: "294L 0, 335L 1.6, 405O 2.9, 418L 2.9, 490S -1.7, 575S .9, 660S -.4, 750S 0",
});
export { d as doKhe };
export default { y: "Nhảy bạt: vạch trên nhún nhấc lên rồi rơi úp bụng xuống tấm bạt là vạch dưới, hai vạch cùng võng sâu, rồi bạt bật căng hất vạch trên bay lên cao hơn chỗ cũ, hai đầu còn rủ xuống, rồi nó hạ êm về chỗ", ...moi };
