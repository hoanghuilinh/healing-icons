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
const DUR = 960;
export default {
  y: "Ô vuông hẫng rơi xuống như quả bóng, mũi tên chúi xuống luồn dưới đón, quật đầu lên trúng đáy ô, ô bay vọt lên lộn nửa vòng trên không rồi đậu lại đúng chỗ, mũi tên vung quá tay rồi hạ về",
  spec: danh(DUR, {
    goc: "235S 26, 290L 26, 405O -15, 470L -15, 650G 4, 810G 0", x: "235S 1.9, 290L 1.9, 405O 1.4, 650G 0", y: "235S .3, 290L .3, 405O -1, 650G 0", gian: "235S 0, 290L 0, 395O 1, 630G 0", cup: "235S 6, 290L 6, 400O 0",
  }, { ty: "252F 3.6, 290O 3.9, 430O -1.5, 510L -1.5, 680S .35, 810G 0", r: "252L 0, 290S 6, 470L 142, 650O 185, 770G 180" }),
  ve: veTheo(H),
};
