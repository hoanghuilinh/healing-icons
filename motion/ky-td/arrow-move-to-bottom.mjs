import { spec } from "./_td.mjs";
import goc, { HINH, cuaLat } from "../ky/arrow-move-to-bottom.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1000;
// Mũi tên đu quanh đuôi (cách mũi 12,67).
export default {
  y: "Mũi tên luồn ngược qua hai cánh cửa lật, đội cả vạch trên lên khỏi khung, rồi rơi lao xuyên qua đập hai cánh cửa sập thẳng đứng, vọt dài quá đáy khung, đu đưa như quả lắc, hai cánh cửa bật ngược lên phành phạch rồi khép ngang",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "250S -13.6, 300L -13.6, 443F 2, 505O 3.5, 560L 3.5, 730S -.8, 880S 0", duoi: "250S -5.6, 315L -5.6, 458F .6, 530O 2, 570L 2, 740S -.8, 890S 0", cup: "450L 0, 510O -9, 680S 0",
      nghieng: "465L 0, 560S 10, 670S -7, 780S 3.5, 890S 0",
    }, 12.6667),
    tr: { o: "12 3.6667", ty: "60L 0, 235S -4.6, 318L -4.6, 475F .3, 525O 1.1, 600L 1.1, 720S -.3, 830S 0" },
    ...cuaLat("8L 0, 120S -78, 170L -78, 290S 0, 318L 0, 372L 25, 418L 67, 470O 71, 540L 71, 702S -38, 800S 18, 882S -7, 955S 0"),
  }, { tron: true }),
  ve: goc.ve,
};
