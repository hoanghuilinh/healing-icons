import { spec } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
import { veVach, vachCong } from "./menu.mjs";
// ===== Vạch trên là người nhảy, vạch dưới là tấm bạt căng hai đầu =====
const X = [2.3333, 21.6667], TREN = 7.6667, DUOI = 16.3333, KHE = 1, CHAM = DUOI - TREN - 2 - KHE, DOC = 0.05, CHUM = 0.1;
/** y: vạch trên đi xuống bao nhiêu (chạy bằng ty); b: nó cong bao nhiêu (dương là bụng trĩu xuống); a: bạt võng bao nhiêu. Chạm bạt (y từ `CHAM`) thì vạch trên ôm theo mặt bạt: hai đầu dốc nên nhấc thêm `DOC` x a² và chụm vào `CHUM`, để khe vuông góc đều khoảng 0,9 suốt chiều dài. */
export const nhunBat = (dur, { y, b, a }, nac = 0.14) => {
  const [fy, fb, fa] = [y, b, a].map((m) => doc("tx", m, dur));
  const om = (t) => { const v = fa(t), h = Math.min(fy(t), CHAM - DOC * v * v), day = CHAM + v - h; return [h, fy(t) >= CHAM && t < dur * 0.7 ? day : Math.min(fb(t), day)]; };
  const ty = ghi((t) => om(t)[0], dur), A = dangNe(dur, "a", nacMin(dur, [(t) => om(t)[1]], [nac], [nac * 0.7]), [nac * 0.7], { up: "nguoi", tranh: [ty] }), B = dangNe(dur, "b", nacMin(dur, [fa], [nac], [nac * 0.7]), [nac * 0.7]);
  return {
    do: (t) => [...om(t), fa(t)],
    spec: spec(dur, { ...A.bp, ...B.bp, ...nhe({ nguoi: { o: "12 7.6667", ty } }) }, { tron: true }),
    ve: veVach([(c) => lopDang(A, ([q]) => vachCong(X[0] + Math.abs(q) * CHUM, X[1] - Math.abs(q) * CHUM, TREN, q), "net", c), (c) => lopDang(B, ([v]) => vachCong(X[0], X[1], DUOI, v), "net", c)], [1], [1]),
  };
};
const { do: d, ...moi } = nhunBat(900, {
  y: "125S -1.8, 145L -1.8, 300F 5.9, 442L 5.9, 595S -4.1, 620L -4.1, 765S .3, 865S 0",
  b: "70S -.5, 145S 0, 250S 1, 300L .9, 335L 1.6, 405O 2.9, 418L 2.9, 490S -1.7, 535S -1.6, 625S 0, 700S .6, 790S -.2, 870S 0",
  a: "294L 0, 335L 1.6, 405O 2.9, 418L 2.9, 490S -1.7, 575S .9, 660S -.4, 750S 0",
});
export { d as doKhe };
export default { y: "Nhảy bạt: vạch trên nhún nhấc lên rồi rơi úp bụng xuống tấm bạt là vạch dưới, hai vạch cùng võng sâu, rồi bạt bật căng hất vạch trên bay lên cao hơn chỗ cũ, hai đầu còn rủ xuống, rồi nó hạ êm về chỗ", ...moi };
