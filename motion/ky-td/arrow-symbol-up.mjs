import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-symbol-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên nhún sâu, đập cánh một nhịp bốc lên, giương cánh đập nhịp nữa thật mạnh vọt hẳn ra khỏi khung, lơ lửng trên đó vỗ phành phạch mấy nhịp nhỏ như chim ruồi, rồi xoè cánh rơi xuống chạm đất nhún một cái",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "183.333S -3, 316.667F 1.8, 433.333S .2, 600F 6, 633.333O 6.2, 700S 5.5, 766.667S 6, 833.333S 5.2, 1000S -1.4, 1116.667S .2, 1183.333S 0", duoi: "183.333S -1.6, 333.333F 1.2, 450S -1, 600F 7.4, 700S 5.2, 766.667S 6, 833.333S 5, 1000S 0, 1183.333L 0", cup: "183.333S -24, 300S 20, 350L 18, 433.333S -22, 583.333S 24, 633.333S -14, 700S 12, 766.667S -14, 833.333S 10, 916.667S -22, 1016.667S 10, 1116.667S -3, 1183.333S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
