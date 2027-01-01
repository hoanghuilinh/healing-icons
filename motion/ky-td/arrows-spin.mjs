import goc, { duoi } from "../ky/arrows-spin.mjs";
export default {
  y: "Ba cung rút đuôi nín thở, cung trên phóng đi trước, húc vào đuôi cung phải thì cung phải mới chạy, cung phải lại húc cung dưới, cả ba văng rộng ra quay trọn vòng, cung dưới về sau cùng trượt tới thúc nhẹ vào đuôi cung trên rồi mới yên",
  spec: duoi(1060, {
    chay: "140S -20, 165L -20, 700S 364, 800G 360",
    dam: "140S 0, 170L 0, 290S 23.5, 510L 23.5, 790S 0",
    rut: "170S .2, 510L .2, 760S 0",
    to: "150S .92, 180L .92, 430G 1.15, 560L 1.15, 790G .99, 920G 1",
    hich: ["815L 0, 875O 6, 1010G 0", "1L 0", "640L 0, 825S 7.5, 990G 0"],
  }),
  ve: goc.ve,
};
