import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([1, -1]);
/** Mũi tên là cây gậy vung quanh đuôi. goc: gậy lệch khỏi hướng nghỉ (độ, dương là chúi xuống); x, y: đuôi dời; gian: thân dài thêm; vat: mốc của ô vuông. */
export const danh = (dur, { goc, x, y, gian, cup }, vat) => {
  const D = (m) => (m ? doc("tx", m, dur) : () => 0), [G, X, Y, N] = [goc, x, y, gian].map(D), L = 9.4282, K = Math.PI / 180, V = Math.SQRT1_2;
  const mui = (t) => (X(t) - Y(t)) * V + (L + N(t)) * Math.cos(G(t) * K) - L, lech = (t) => (X(t) + Y(t)) * V + (L + N(t)) * Math.sin(G(t) * K);
  return spec(dur, { ...nhe(tenKeo(dur, H.ten, { mui: ghi(mui, dur), duoi: ghi((t) => mui(t) - N(t), dur), lech: ghi(lech, dur), nghieng: goc, cup })), ...vatTheo(dur, H, vat) }, { tron: true });
};
const DUR = 920;
export default {
  y: "Ô vuông hẫng rơi xuống như quả bóng, mũi tên chúi xuống luồn dưới đón, quật đầu lên trúng đáy ô, ô bay vọt lên lộn nửa vòng trên không rồi đậu lại đúng chỗ, mũi tên vung quá tay rồi hạ về",
  spec: danh(DUR, {
    goc: "185S 26, 236L 26, 362O -15, 415L -15, 595G 4, 760G 0", x: "185S 1.9, 236L 1.9, 350O 1.4, 595G 0", y: "185S .3, 236L .3, 350O -1, 595G 0", gian: "185S 0, 236L 0, 340O 1, 575G 0", cup: "185S 6, 236L 6, 362O 0",
  }, { ty: "200F 3.3, 236O 3.6, 376O -1.5, 455L -1.5, 625S .35, 755G 0", r: "200L 0, 236S 6, 416L 142, 596O 185, 716G 180" }),
  ve: veTheo(H),
};
