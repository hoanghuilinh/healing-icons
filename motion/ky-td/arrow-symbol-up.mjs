import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1250;
export default {
  y: "Mũi tên nhún sâu, đập cánh một nhịp bốc lên, giương cánh đập nhịp nữa thật mạnh vọt hẳn ra khỏi khung, lơ lửng trên đó vỗ phành phạch mấy nhịp nhỏ như chim ruồi, rồi xoè cánh rơi xuống chạm đất nhún một cái",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "183.333S -3, 333.333F 1.8, 450S .2, 616.667F 6, 666.667O 6.2, 733.333S 5.5, 800S 6, 866.667S 5.2, 1050S -1.4, 1166.667S .2, 1233.333S 0", duoi: "183.333S -1.6, 350F 1.2, 466.667S -1, 633.333F 7.4, 733.333S 5.2, 800S 6, 866.667S 5, 1033.333S 0, 1233.333L 0", cup: "183.333S -24, 316.667S 20, 366.667L 18, 450S -22, 600S 24, 666.667S -14, 733.333S 12, 800S -14, 866.667S 10, 950S -22, 1066.667S 10, 1166.667S -3, 1233.333S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
