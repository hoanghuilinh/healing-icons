import { spec } from "./_td.mjs";
import goc from "../ky/photo-plus.mjs";
import { lui } from "../ky/photo-minus.mjs";
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật vọt lên xoay nửa vòng, đạp góc ảnh lún hẳn xuống, núi trồi cao, mặt trời nhảy theo, rồi tất cả lắng về chỗ",
  spec: spec(940, {
    dau: { o: "19 5", deu: 90, r: "155O -40, 180L -40, 480S 188, 660G 178, 820G 180", s: "155O .8, 180L .8, 400G 1.22, 490G 1.22, 660G .95, 820G 1", tx: "180L 0, 430O 1.0667, 490L 1.0667, 660G 0", ty: "180L 0, 430O -2.9333, 490L -2.9333, 660G .3333, 820G 0" },
    khung: { o: "3.3333 20.6667", r: "270L 0, 440O 10, 490L 10, 690G -1.6, 850G 0", tx: "270L 0, 440O -2, 490L -2, 690G .3333, 850G 0", ty: "270L 0, 440O .8, 490L .8, 690G 0" },
    got: { o: "22 8", up: "khung", ty: "270L 0, 420O 3, 500L 3, 690G 0" },
    ...lui([[270, "L", 0], [430, "O", 0.8], [490, "L", 0.8], [660, "G", 0]]),
    nui: { o: "12 20", up: "khung", ty: "290L 0, 470O -2.2667, 510L -2.2667, 710G .8, 860G 0" },
    troi: { o: "7.6667 9.6667", up: "khung", ty: "310L 0, 500O -1.8, 530L -1.8, 730G .8, 880G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
