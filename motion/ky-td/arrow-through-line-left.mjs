import { spec } from "./_td.mjs";
import goc, { HINH, cuaTruot } from "../ky/arrow-through-line-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Hai nửa vạch là cửa tự động: mở cho mũi tên lùi hẳn ra ngoài rồi khép kín lại, mũi tên rón rén nhích tới, cửa xoẹt mở rộng, mũi tên khép cánh phóng vút qua ra khỏi khung, cửa đóng sập sau lưng nẩy lại, mũi tên trượt về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "35L 0, 250S -14.6, 290L -14.6, 400S -12.25, 440L -12.25, 560F 3.6, 610O 6, 680L 6, 900S -.7, 1060S 0", duoi: "250S -3.4, 400S -2.6, 455L -2.6, 590F 2, 660O 6.4, 710S 6, 920S -.7, 1070S 0", cup: "25L 0, 105S 20, 180L 20, 270S 0, 445L 0, 495S 22, 555L 22, 640O -9, 860S 2, 1000S 0",
    }),
    ...cuaTruot("75S 1.5, 180L 1.5, 285S -1.1, 385L -1.1, 455O 1.6, 555L 1.6, 655F 0, 720O .7, 840S 0", "75S 4.6, 180L 4.6, 285S 0, 385L 0, 455O 3.75, 555L 3.75, 655F 0, 720O 1.2, 840S 0", "75S .7, 180L .7, 285S 0"),
  }, { tron: true }),
  ve: goc.ve,
};
