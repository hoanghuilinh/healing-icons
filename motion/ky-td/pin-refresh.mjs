import { spec } from "./_td.mjs";
import goc, { daoGhim, lienLai } from "../ky/pin-refresh.mjs";
import { quayLai } from "../ky/file-refresh.mjs";
const DUR = 1000, T = 580, di = { tx: `155O .6, 200L .6, 390S 5.4, 480L 5.4, ${T + 95}S -.3, ${T + 215}G 0`, ty: `155O .4, 200L .4, 390S 2.4, 480L 2.2, ${T + 95}S -.1, ${T + 215}G 0` };
const lai = (y) => ({ ...quayLai(DUR, 18, y, T, { da: 45, dau: 170 }), ...di });
const DAO = daoGhim(DUR, { A: 150, B: 700, trai: 14, phai: 19, ruon: 0.05, vong: 1.7, tat: 190, hich: [T + 100, 0.4] }), LAI = lai(18.6667);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi văng rộng ra quay trọn một vòng, cuốn cây ghim đảo một vòng thật rộng quanh mũi nhọn như con quay sắp đổ, mũi tên lượn về khớp chỗ thì ghim lắc nốt một cái rồi đứng thẳng",
  spec: spec(DUR, {
    ...DAO, ...lienLai(DUR, DAO.than, LAI), lai: LAI, laiT: lai(19.3333), laiD: lai(18),
  }, { tron: true }),
  ve: goc.ve,
};
