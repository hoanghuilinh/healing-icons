import { spec } from "./_td.mjs";
import goc, { HINH, khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1200;
export default {
  y: "Xe lao tới phanh cháy đường nên trượt quá cua sang trái: mũi chúi, cánh xoè ghì, đuôi vểnh bổng lên rồi rập rình thêm một nhịp, nhả phanh thì rơi tuột thẳng xuống dưới khung, đuôi quất xuống, nẩy ngược lên rồi về chỗ",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "170S -7, 340S -6.6, 450F 4, 490O 4.6, 690S -2.6, 880S .8, 1060S 0", x: "80S .6, 230O -3, 340L -3, 480S 0", y: "170S 1.6, 340S 1.4, 450F .9, 690S -1, 880S .2, 1060S 0",
    nghieng: "80L 0, 225O -9, 290S -5, 340S -8, 450F 0", gocD: "80L 0, 225O -34, 290S -20, 340S -30, 455F 20, 620S -14, 800S 6, 980S 0",
    cup: "70S 0, 180O -13, 335L -13, 420F 13, 500O -8, 690S 2, 860S 0"
  }, { tam: [11, 14] }), { tron: true }),
  ve: goc.ve,
};
