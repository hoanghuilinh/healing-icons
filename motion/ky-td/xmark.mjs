import { spec } from "./_td.mjs";
import goc from "../ky/xmark.mjs";
// Hai nét luôn bắt chéo ngay giữa nên lúc nào cũng là dấu x; khép và xoạc quanh chỗ bắt chéo, không tách rời thành chữ V.
export default {
  y: "Hai nét như hai lưỡi kiếm bắt chéo: choãi ra chùng xuống, khép nhọn tung vút qua nóc khung, rồi lao xuống xoạc thật rộng chém phập một nhát, rung khép lại rồi yên",
  spec: spec(960, {
    root: { o: "12 12", ty: "160S 1.1, 215L 1.4, 400S -5.9, 480S -6.1, 560S -4.2, 625L 2.3, 690S 2.1, 820S -.4, 930S 0", r: "215L 0, 420S -4, 480L -4, 560S -2, 625L 0" },
    mot: { o: "12 12", r: "160S 6.5, 215L 8.5, 390S -14, 490S -13, 560S -6, 630L 14, 690S 12, 820S -4, 930S 0" },
    hai: { o: "12 12", r: "160S -6.5, 215L -8.5, 390S 14, 490S 13, 560S 6, 630L -14, 690S -12, 820S 4, 930S 0" },
  }),
  ve: goc.ve,
};
