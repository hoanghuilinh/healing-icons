import { dayThung, veThung } from "../ky/sort-middle-to-bottom.mjs";
import { HINH } from "../ky/sort-middle-to-top.mjs";
const B = dayThung(1050, {
  cao: "11S 3.7, 15L 3.7, 25S 2.6, 39L 2.6, 43S -1.4, 53S 0", mui: "11S .9, 15L .9, 25S -.8, 39L -.8, 51S 0",
  day: { ty: "11S .2, 15L .2, 27S -3.4, 39L -3.4, 53S .3, 59S 0" },
  gach: { o: "5.6667 5", ty: "17L 0, 28S -2.6, 39L -2.6, 52S .2, 58S 0" },
  dong: { o: "3 19", ty: "16L 0, 28S -4.75, 39L -4.75, 46F 0, 50O -1, 55F 0", r: "16L 0, 28S 26, 33S 13, 39S 23, 46F 0" },
});
export default {
  y: "Câu được cá: đầu dây thõng xuống móc lấy một đầu dòng dưới cùng, cả cần câu giật bổng lên quá khung, con cá treo lủng lẳng đu qua đu lại, rồi tuột móc rơi đánh bẹt xuống đáy nẩy lên một cái",
  spec: B.spec, ve: veThung(B.nac, -1, HINH),
};
