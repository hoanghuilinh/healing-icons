import { spec } from "./_td.mjs";
import goc from "../ky/take-selfie.mjs";
export default {
  y: "Khung ngắm trôi ra xa nghiêng hẳn máy tìm góc, người nghiêng đầu ngả vai tạo dáng ngược chiều, rồi dấu cộng xoay bật to như bấm máy, ba góc khung nháy bung rộng ra một cái, máy về thẳng, người đứng ngay lại",
  spec: spec(980, {
    khung: { o: "12 12", r: "130O -4, 155L -4, 350S 16, 460L 16, 640S -3.5, 780G .8, 900G 0", s: "155L 1, 350S 1.1, 460L 1.1, 640S 1" },
    g1: { o: "18 18", up: "khung", tx: "450L 0, 520O 2.1, 560L 2.1, 710G -0.4, 840G 0", ty: "450L 0, 520O 2.1, 560L 2.1, 710G -0.4, 840G 0" },
    g2: { o: "6 18", up: "khung", tx: "450L 0, 520O -2.1, 560L -2.1, 710G 0.4, 840G 0", ty: "450L 0, 520O 2.1, 560L 2.1, 710G -0.4, 840G 0" },
    g3: { o: "6 6", up: "khung", tx: "450L 0, 520O -2.1, 560L -2.1, 710G 0.4, 840G 0", ty: "450L 0, 520O -2.1, 560L -2.1, 710G 0.4, 840G 0" },
    cong: { o: "19.6667 4.3333", deu: 90, r: "350S -40, 420L -40, 600S 99, 730G 88, 850G 90", s: "130O .86, 350S .76, 420L .76, 525O 1.3, 570L 1.3, 720G .95, 850G 1", tx: "350S 1.2, 420L 1.2, 525O .4, 570L .4, 720G -.1, 850G 0", ty: "350S -1.2, 420L -1.2, 525O -.4, 570L -.4, 720G .1, 850G 0" },
    than: { o: "12 18", r: "140O 1.5, 165L 1.5, 370S -14, 545L -14, 720G 2.5, 860G 0", tx: "165L 0, 370S .5, 545L .5, 720G 0", ty: "165L 0, 370S -.8, 545L -.8, 720G .1, 860G 0" },
    dau: { o: "12 11.5", up: "than", tx: "175L 0, 385S -1.1, 555L -1.1, 740G .4, 875G 0", ty: "175L 0, 385S .2, 555L .2, 740G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
