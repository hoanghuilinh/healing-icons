import { spec } from "./_td.mjs";
import goc, { daoGhim, rutPhai, rutChan } from "../ky/pin-refresh.mjs";
import { quayLai } from "../ky/file-refresh.mjs";
const DUR = 1000, T = 580, di = { tx: `155O .6, 200L .6, 390S 6, 480L 6, ${T + 95}S -.3, ${T + 215}G 0`, ty: `155O .4, 200L .4, 390S 2.4, 480L 2.2, ${T + 95}S -.1, ${T + 215}G 0` };
const lai = (y) => ({ ...quayLai(DUR, 18, y, T, { da: 45, dau: 170 }), ...di });
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi văng rộng ra quay trọn một vòng, cuốn cây ghim đảo một vòng thật rộng quanh mũi nhọn như con quay sắp đổ, mũi tên lượn về khớp chỗ thì ghim lắc nốt một cái rồi đứng thẳng",
  spec: spec(DUR, {
    ...daoGhim(DUR, { A: 165, B: 780, trai: 14, phai: 19, ruon: 0.05, vong: 1.7, tat: 190 }),
    ...rutPhai([[100, "L", 0], [190, "G", 1.2], [280, "L", 1.2], [400, "G", 0]], 12.57), ...rutChan([[0, "L", 0]]),
    lai: lai(18.6667), laiT: lai(19.3333), laiD: lai(18),
  }, { tron: true }),
  ve: goc.ve,
};
