import goc, { TEN } from "../ky/arrow-diagonal-in-2.mjs";
import { tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên lùi ra khỏi góc như ngón tay giơ lên, ấn khung một nấc rồi khựng, ấn nấc nữa khung lún sâu co lại, buông ra thì khung bật phồng hất mũi tên văng ra xa, ngả mình, rồi mũi tên trượt về chạm nhẹ làm khung nhún thêm một cái",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN, {
      mui: "150S -3.8, 175L -3.8, 280F 3, 375L 3, 470F 9.1, 558L 9.1, 675O -4.9, 725L -4.9, 835F 1.5, 862L 1.5, 945G 0", duoi: "150S -2.6, 185L -2.6, 290F -.6, 375L -.6, 480F 3, 572L 3, 688O -4.3, 735L -4.3, 845F .9, 866L .9, 948G 0", cup: "390L 0, 455S 9, 580L 9, 690O -5, 800G 0", nghieng: "600L 0, 705O 15, 735L 15, 835S 0",
    }),
    khung: { o: "3.6667 3.6667", tx: "60L 0, 155S .9, 185L .9, 240S .7, 288F -1.1, 383L -1.1, 474F -4.2, 560L -4.2, 685O 2.2, 775G .3, 825L .3, 878O -.6, 950G 0", ty: "60L 0, 155S .9, 185L .9, 240S .7, 288F -1.1, 383L -1.1, 474F -4.2, 560L -4.2, 685O 2.2, 775G .3, 825L .3, 878O -.6, 950G 0", s: "215L 1, 284F .98, 383L .98, 474F .94, 560L .94, 685O 1.06, 830G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
