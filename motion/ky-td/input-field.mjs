import { goChu, VE } from "../ky/input-field.mjs";
export default {
  y: "Gõ hăng quá tay: con trỏ lao về đầu dòng húc thẳng vào vách trái làm cả ô xô văng ra ngoài, rồi vừa gõ vừa húc trả, mỗi phím đẩy ô sang phải một nấc, phím chốt thì cả ô chồm lên trên góc dưới phải, dòng chữ vụt đi, rồi ô đổ xuống ngồi yên",
  spec: goChu(1000, {
    x: "4S 1, 12F -7, 17L -7, 20O -2, 22L -2, 25O 1.3333, 38L 1.3333, 45S -.2, 52S 0",
    nga: "4S 3, 10S -10, 13O 4, 17S 2, 19O 8, 23S 0, 25O 7, 29S 0, 37L 0, 41S -7, 50S 0",
    phim: [19, 24, 30, 35], dai: "27L 0, 30O -3.4, 32L -3.4, 35O -6.8, 38L -6.8, 44F -14", het: 44,
    root: { o: "21 18.6667", tx: "11L 0, 15O -3.8, 17L -3.8, 19O -2.3, 22L -2.3, 24O -.7, 28L -.7, 30O .7, 33L .7, 35O 1.6, 42S 1.9, 54S 0", ty: "17L 0, 19F .6, 22S 0, 24F .6, 27S 0, 30F .6, 32S 0, 42L 0, 47F 0", r: "11L 0, 15O -3.5, 21S 0, 33L 0, 41S 9, 43L 9, 49F -1.2, 54S 0" },
  }),
  ve: VE,
};
