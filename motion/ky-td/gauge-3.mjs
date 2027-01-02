import { spec } from "./_td.mjs";
import { veGa, vachNe } from "../ky/gauge-3.mjs";
const DUR = 1100, GOC = "83.333S -9, 200S 67, 233.333L 67, 333.333S 18, 500S 115, 550S 110, 600S 115, 650S 110, 683.333S 112, 850S -8, 950S 3, 1050S 0";
export default {
  y: "Rú ga hai hồi rồi bốc đầu: hồi đầu kim nhấp lên một vạch làm đồng hồ gằn xuống, hồi sau kim vọt tới vạch cuối thì cả đồng hồ chồm dựng lên trên góc trái, run bần bật giữa không trung, nhả ga thì sập xuống còn kim tụt về thò dài qua khe",
  spec: spec(DUR, {
    root: {
      o: "5 21", r: "83.333O 0, 200S 3, 333.333S 2, 516.667S -17, 566.667S -14, 616.667S -17, 666.667S -14, 700S -15, 833.333F 3, 916.667O -1.5, 1016.667S 0",
      ty: "83.333O .5, 200S 1, 333.333S 1, 516.667S -3.8, 700L -3.8, 833.333F .8, 933.333O 0", tx: "333.333L 0, 516.667S -.8, 700L -.8, 833.333F 0",
    },
    kim: { o: "12 13.3333", r: GOC, d: "83.333S .47, 841.667L .47, 925O 0" },
    ...Object.fromEntries([0, 1, 2].map((i) => ["v" + i, vachNe(DUR, GOC, i)])),
  }),
  ve: veGa,
};
