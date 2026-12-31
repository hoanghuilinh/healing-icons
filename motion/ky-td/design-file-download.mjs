import { spec } from "./_td.mjs";
import goc, { taiVe, nayHinh } from "../ky/design-file-download.mjs";
const DUR = 1000, T = 365;
export default {
  y: "Mũi tên co mình nhấc bổng lên rồi lao vút xuống quá đáy, kéo cả tờ giấy tụt sâu và nghiêng theo, ba hình trên giấy bị giật nẩy tung lên lần lượt: tam giác lắc, hình tròn bẹp, hình vuông lật một phần tư vòng, rồi tờ giấy bật về chỗ",
  spec: spec(DUR, {
    ...taiVe(DUR, { tx: `190O 1.8, 235L 1.8, ${T}F .4, 720G 0`, ty: `190O -4.4, 235L -4.4, ${T}F 3.6, ${T + 105}L 3.6, 690G -.4, 840G 0`, sy: `190O .82, 235G .84, ${T}F 1.1, ${T + 70}O .88, 690P 1` },
      { ty: `${T - 12}L 0, ${T + 65}O 3.4, ${T + 105}L 3.4, 700G -.8, 870G 0`, r: `${T - 12}L 0, ${T + 65}O 6, ${T + 105}L 6, 700G -2, 870G 0` }),
    ...nayHinh(T + 5, { tre: 50, cao: [1.8, 0.9, 0.8], lac: 24, dai: 1.15 }),
  }, { tron: true }),
  ve: goc.ve,
};
