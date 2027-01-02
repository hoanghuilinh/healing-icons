import { dayThung, veThung } from "../ky/sort-middle-to-bottom.mjs";
import { HINH } from "../ky/sort-middle-to-top.mjs";
const B = dayThung(1100, {
  cao: "11S 3.7, 15L 3.7, 25S 2.6, 42L 2.6, 46S -1.4, 56S 0", mui: "11S .9, 15L .9, 25S -.8, 42L -.8, 54S 0",
  day: { ty: "11S .2, 15L .2, 27S -3.4, 42L -3.4, 56S .3, 62S 0" },
  gach: { o: "5.6667 5", ty: "17L 0, 28S -2.6, 42L -2.6, 55S .2, 61S 0" },
  dong: { o: "3 19", ty: "16L 0, 28S -4.75, 42L -4.75, 49F 0, 53O -1, 58F 0", r: "16L 0, 28S 26, 34S 13, 42S 23, 49F 0" },
});
export default {
  y: "Câu được cá: đầu dây thõng xuống móc lấy một đầu dòng dưới cùng, cả cần câu giật bổng lên quá khung, con cá treo lủng lẳng đu qua đu lại, rồi tuột móc rơi đánh bẹt xuống đáy nẩy lên một cái",
  spec: B.spec, ve: veThung(B.nac, -1, HINH),
};
