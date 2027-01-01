import goc, { duoi } from "../ky/arrows-spin.mjs";
export default {
  y: "Ba cung rút đuôi nín thở, cung trên phóng đi trước, húc vào đuôi cung phải thì cung phải mới chạy, cung phải lại húc cung dưới, cả ba chạy nhanh tới mức văng rộng ra ngoài, quay trọn vòng rồi thu về mỗi người một chỗ",
  spec: duoi(1060, {
    chay: "140S -20, 165L -20, 710S 368, 860G 359, 960G 360",
    dam: "140S 0, 170L 0, 310S 47, 530L 47, 840S 0",
    rut: "170S .48, 530L .48, 830S 0",
    to: "150S .92, 180L .92, 430G 1.2, 560L 1.2, 800G .98, 940G 1",
  }),
  ve: goc.ve,
};
