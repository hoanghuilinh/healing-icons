import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-up-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
export default {
  y: "Mũi tên là cần câu quăng mồi: vung ngược ra sau, thân oằn theo đà, rồi quất mạnh tới trước, ngọn cần trễ lại cong vút, bật thẳng ném cả mũi tên bay ra ngoài góc trên phải, thân còn rung bần bật mấy nhịp rồi thu về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      x: "216.667S -4.2, 250L -4.2, 333.333F 1, 433.333F 0", y: "216.667S -3.1, 250L -3.1, 333.333F 1.8, 433.333F 0", mui: "216.667S -1, 250L -1, 333.333F -1, 433.333F 8, 483.333O 9.8, 533.333L 9.8, 850S -.8, 1016.667S 0", duoi: "333.333L 0, 450F 6.8, 533.333O 9, 566.667L 9, 866.667S -.8, 1033.333S 0",
      nghieng: "216.667S -22, 250L -22, 333.333F -14, 433.333S 6, 516.667S -3, 600S 2, 683.333S 0", uon: "216.667S 14, 250L 14, 333.333F 42, 433.333S -22, 500S 22, 566.667S -17, 633.333S 11, 700S -6, 766.667S 0", cup: "216.667S -12, 300L -12, 366.667S 18, 483.333L 18, 650S -14, 900S 3, 1016.667S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
