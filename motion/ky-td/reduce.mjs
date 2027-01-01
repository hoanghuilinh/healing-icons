import { spec } from "./_td.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import goc, { manTrap } from "../ky/reduce.mjs";
const DUR = 1000;
export default {
  y: "Màn trập chụp liền hai kiểu: bốn góc hé ra xoáy ngược, rồi cuốn nhau xoay nửa vòng vừa xoay vừa khép lại đánh tách, hé ra một chút lại tách thêm cái nữa, rồi bung mở và yên",
  spec: spec(DUR, manTrap({
    truot: "150S -.5, 200L -.5, 433.333S 3.25, 483.333L 3.25, 566.667S .9, 633.333F 3.25, 683.333L 3.25, 800O -.8, 933.333S 0", vao: "150S -1.5, 200L -1.5, 433.333S 0, 683.333L 0, 800O -1.1, 933.333S 0",
  }, { o: "12 12", r: quay(DUR, [[0, 166.667, 0, -24, 80, 80], [200, 450, -24, 180, 60, 50]]) }), { tron: true }),
  ve: goc.ve,
};
