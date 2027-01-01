import { muiLon, veMuiLon, HINH } from "../ky/share-all-left.mjs";
const DUR = 1100, B = muiLon(DUR, {
  lon: { tx: "166.667S 2.4, 516.667L 2.4, 700S -.4, 800S -.4, 950S 0", r: "166.667S -10, 200L -10, 316.667S 9, 350L 9, 466.667S -12, 500L -12, 616.667S 13, 666.667L 13, 833.333S -3, 966.667S 0" },
  duoi: { x: "166.667S -2, 516.667L -2, 700S .3, 800S .3, 950S 0", y: "166.667S -12, 200L -12, 316.667S 2, 350L 2, 466.667S -14.5, 500L -14.5, 616.667S 3, 666.667L 3, 833.333S -2, 966.667S 0" },
  phu: { tx: "166.667S 3.45, 250L 3.45, 366.667O .9, 533.333L .9, 683.333S -3.5, 733.333L -3.5, 900S .6, 1000S 0", r: "166.667S -10, 200L -10, 316.667S 9, 350L 9, 466.667S -12, 500L -12, 616.667S 11, 700L 11, 866.667S -2, 983.333S 0" },
}, 1, 0.45, 0.15);
export default {
  y: "Mũi lớn quất đuôi hai nhát như vung roi: nhát đầu thổi dấu phụ nhích đi một nấc, nhát sau vểnh cao hơn quất mạnh hơn hất dấu phụ bay tuột ra xa, rồi mũi lớn rướn theo hút nó về sát đầu",
  spec: B.spec, ve: veMuiLon(B.nac, HINH),
};
