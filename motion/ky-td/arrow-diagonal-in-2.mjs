import goc, { TEN } from "../ky/arrow-diagonal-in-2.mjs";
import { tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { spec } from "./_td.mjs";
const DUR = 960;
export default {
  y: "Mũi tên lùi ra khỏi góc như ngón tay giơ lên, ấn khung một nấc rồi khựng, ấn nấc nữa khung lún sâu co lại, buông ra thì khung bật phồng như nút lò xo, hất cả mũi tên lùi ra ngoài",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN, {
      mui: "150S -4.4, 175L -4.4, 280F 3, 375L 3, 470F 9.6, 555L 9.6, 670O -3.4, 850G 0", duoi: "150S -3.8, 185L -3.8, 290F -.6, 375L -.6, 480F 3, 560L 3, 690O -3, 860G 0", cup: "390L 0, 455S 9, 575L 9, 680O -4, 800G 0",
    }),
    khung: { o: "3.6667 3.6667", tx: "215L 0, 284F -1.1, 383L -1.1, 474F -4, 558L -4, 660O 1.6, 830G 0", ty: "215L 0, 284F -1.1, 383L -1.1, 474F -4, 558L -4, 660O 1.6, 830G 0", s: "215L 1, 284F .98, 383L .98, 474F .94, 558L .94, 660O 1.06, 830G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
