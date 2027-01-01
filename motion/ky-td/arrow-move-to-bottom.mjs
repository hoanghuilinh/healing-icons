import { spec } from "./_td.mjs";
import goc, { HINH, cuaLat } from "../ky/arrow-move-to-bottom.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1000;
// Mũi tên đu quanh đuôi (cách mũi 12,67).
export default {
  y: "Mũi tên luồn ngược qua hai cánh cửa lật, đội cả vạch trên lên khỏi khung, rồi rơi lao xuyên qua đập hai cánh cửa sập thẳng đứng, vọt dài quá đáy khung, đu đưa như quả lắc, hai cánh cửa bật ngược lên phành phạch rồi khép ngang",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "250S -12.6, 300L -12.6, 450F 2.6, 505O 5, 560L 5, 730S -.8, 880S 0", duoi: "250S -4.6, 315L -4.6, 465F 1, 530O 2.9, 570L 2.9, 740S -.8, 890S 0", cup: "90S 18, 175L 18, 285S 0, 450L 0, 510O -9, 680S 0",
      nghieng: "465L 0, 560S 10, 670S -7, 780S 3.5, 890S 0",
    }, 12.6667),
    tr: { o: "12 3.6667", ty: "60L 0, 235S -3.6, 318L -3.6, 475F .3, 525O 1.1, 600L 1.1, 720S -.3, 830S 0" },
    ...cuaLat("45L 0, 125S -52, 160L -52, 260S 0, 318L 0, 380L 25, 438L 74, 482O 84, 540L 84, 702S -38, 800S 18, 882S -7, 955S 0"),
  }, { tron: true }),
  ve: goc.ve,
};
