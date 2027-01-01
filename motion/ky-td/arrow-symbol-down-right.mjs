import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-down-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1250;
export default {
  y: "Mũi tên lượn hai khúc cua nối nhau: nghiêng cánh này uốn mình sà xuống, lật sang cánh kia văng ngang ra phải rồi ôm cua xuống dưới quá khung, thân cong theo đường bay, rồi thẳng cánh trượt về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      duoi: "166.667S .8, 350S -1, 516.667S -1.8, 733.333S 1.2, 983.333S -.3, 1150S 0", x: "166.667S -2, 350S -1.6, 550S 4.6, 733.333S 2.8, 983.333S -.4, 1150S 0", y: "166.667S -2.4, 350S 2.6, 516.667S 1.8, 733.333S 5.2, 983.333S -.5, 1150S 0", nghieng: "166.667S -4, 333.333S 5, 516.667S -6, 716.667S 12, 950S -2, 1150S 0", uon: "166.667S -12, 366.667S 24, 533.333S -18, 700S -44, 916.667S 12, 1083.333S 0", lech: "166.667S 6, 333.333S -16, 516.667S 16, 700S 16, 916.667S -7, 1083.333S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
