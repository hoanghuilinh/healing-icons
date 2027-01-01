import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-up-to-line.mjs";
import { tenManh, vachVong } from "../ky/arrow-down-to-line.mjs";
const DUR = 1100;
export default {
  y: "Mũi tên khuỵu cong cả thân như gối gập rồi duỗi bật phóc lên, húc tấm trần văng khỏi khung lật chao, tấm trần rơi sập xuống gõ trúng đầu, mũi tên bị dúi thụp xuống oằn thân, rồi cả hai nhún một cái về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "170S -2.5, 190L -2.5, 300F 1.3, 385O 3.5, 565F 1.15, 640O -1.6, 800S .35, 950S 0", duoi: "170S -1.4, 195L -1.4, 305F 4.4, 410O 6.6, 578F .6, 655O -2.6, 810S .4, 960S 0",
      uon: "183.333S 42, 200L 42, 300S 0, 560L 0, 650S -38, 783.333S 9, 900S 0", cup: "170S -8, 190L -8, 285F 6, 385O -9, 555S 4, 620O -11, 800S 0",
    }),
    ...vachVong(DUR, HINH.vach, { di: "170S -.75, 190L -.75, 290S 0, 300L 0, 410O 4.7, 565F -.15, 600L -.15, 700O .5, 800F 0", lac: "300L 0, 410O -9, 565F 0, 700O 3, 800F 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
