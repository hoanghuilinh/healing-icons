import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-turn-up-2.mjs";
import { khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1250;
export default {
  y: "Mũi tên thụp xuống nấp, ló nửa đầu liếc sang trái, vươn cao quá khung ngó hẳn sang phải, thấy gì đó thì giật mình thụp phắt xuống co rúm, rồi mới rón rén nhô lên về chỗ",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "150S -5.5, 165L -5.5, 255F -2, 295O -1.5, 410L -1.5, 445S -2.3, 545F 3.6, 590O 4.8, 745L 4.8, 860F -4.7, 895O -5.3, 960L -5.3, 1180S 0",
    lac: "190L 0, 300O -14, 410L -14, 535S 0, 625O 14, 745L 14, 840S 0", gocM: "190L 0, 310O -10, 410L -10, 535S 0, 630O 11, 745L 11, 850S 0",
    duoi: "150S -1.4, 265F .8, 430S 0, 570F 2.8, 745L 2.8, 865F -2, 960L -2, 1180S 0", gocD: "460L 0, 580F 14, 745L 14, 870F -5, 1000S 0", y: "460L 0, 580F -1.6, 745L -1.6, 860F .8, 960L .8, 1160S 0",
    cup: "755L 0, 850F 5, 960L 4, 1160S 0",
  }), { tron: true }),
  ve: goc.ve,
};
