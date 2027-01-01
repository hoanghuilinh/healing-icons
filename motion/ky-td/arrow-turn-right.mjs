import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-turn-right.mjs";
import { khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1200;
export default {
  y: "Xe rồ ga bốc đầu: ghì lại sát cua, đuôi bết dài xuống, vọt một số thì đầu xe bốc lên, khựng nhịp sang số, vọt tiếp ra hẳn ngoài khung với đầu xe dựng cao, rồi đầu đập xuống đường nẩy một cái, đuôi bị giật theo",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "170S -7.6, 200L -7.6, 300F -2.4, 350O -3, 385L -3, 490F 4.2, 540O 4.8, 760S -1.4, 960S .3, 1080S 0", x: "385L 0, 500F 2.3, 560L 2.3, 760S -.6, 960S 0",
    duoi: "170S -3, 200L -3, 510S -3.4, 650G 2.8, 840S -1, 1020S 0", y: "200L 0, 500S -.4, 640F 1, 780S 0",
    gocM: "170S 4, 200L 4, 300O -13, 380S -5, 490O -19, 550S -18, 660F 7, 790S -3, 940S 1, 1060S 0", cup: "200L 0, 290F 9, 350O -4, 385L -4, 480F 12, 550O -6, 720S 0"
  }), { tron: true }),
  ve: goc.ve,
};
