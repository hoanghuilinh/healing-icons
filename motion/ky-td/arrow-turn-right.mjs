import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-turn-right.mjs";
import { khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1200;
export default {
  y: "Xe rồ ga bốc đầu: ghì lại sát cua, đuôi bết dài xuống, vọt một số thì đầu xe bốc lên, khựng nhịp sang số, vọt tiếp ra hẳn ngoài khung với đầu xe dựng cao, rồi đầu đập xuống đường nẩy một cái, đuôi bị giật theo",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "166.67S -7.6, 200L -7.6, 300F -2.4, 350O -3, 383.33L -3, 483.33F 4.2, 533.33O 4.8, 766.67S -1.4, 966.67S .3, 1083.33S 0", x: "383.33L 0, 500F 2.3, 566.67L 2.3, 766.67S -.6, 966.67S 0",
    duoi: "166.67S -3, 200L -3, 516.67S -3.4, 650G 2.8, 833.33S -1, 1016.67S 0", y: "200L 0, 500S -.4, 633.33F 1, 783.33S 0",
    gocM: "166.67S 4, 200L 4, 300O -13, 383.33S -5, 483.33O -19, 550S -18, 666.67F 7, 783.33S -3, 933.33S 1, 1066.67S 0", cup: "200L 0, 283.33F 9, 350O -4, 383.33L -4, 483.33F 12, 550O -6, 716.67S 0"
  }), { tron: true }),
  ve: goc.ve,
};
