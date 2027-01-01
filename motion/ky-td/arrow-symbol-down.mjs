import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-down.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
// Lúc đu như dù thì xoay quanh đuôi (cách mũi 16,67).
export default {
  y: "Hai cánh gập nhọn như ô, mũi tên vọt lên khỏi khung rồi cắm đầu lao xuống quá đáy khung, cánh bật bung hãm khựng, rồi cả mũi tên lơ lửng đung đưa qua lại như treo dù, cánh phập phồng, trôi lên về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "200S -4.4, 233.333L -4.4, 416.667F 4.6, 460O 5.4, 560L 5, 760S 1.6, 950S -.5, 1080S 0", duoi: "200S -4.8, 233.333L -4.8, 416.667F 2, 500O 9, 600S 5, 760S 1.2, 950S -.5, 1080S 0", cup: "200S 22, 408L 22, 516.667S -22, 600S -10, 690S -20, 800S -8, 950S 3, 1080S 0",
      nghieng: "440L 0, 590S 11, 750S -8, 900S 4, 1060S 0",
    }, HINH.dai),
  }, { tron: true }),
  ve: goc.ve,
};
