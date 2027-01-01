import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-down-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên lượn hai khúc cua nối nhau: nghiêng cánh này uốn mình sà xuống, lật sang cánh kia văng ngang ra phải rồi ôm cua xuống dưới quá khung, thân cong theo đường bay, rồi thẳng cánh trượt về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      cup: "166.667S 0, 316.667S -8, 433.333S 2, 533.333S -8, 683.333S -8, 883.333S 2, 1033.333S 0", duoi: "166.667S .8, 333.333S -1, 500S -1.8, 700S 1.2, 950S -.3, 1100S 0", x: "166.667S -2, 333.333S -1.6, 533.333S 4.6, 700S 2.8, 950S -.4, 1100S 0", y: "166.667S -2.4, 333.333S 2.6, 500S 1.8, 700S 5.2, 950S -.5, 1100S 0", nghieng: "166.667S -4, 316.667S 5, 500S -6, 683.333S 12, 916.667S -2, 1100S 0", uon: "166.667S -12, 350S 24, 516.667S -18, 666.667S -34, 883.333S 12, 1033.333S 0", lech: "166.667S 6, 316.667S -10, 500S 9, 666.667S 9, 883.333S -5, 1033.333S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
