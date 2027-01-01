import goc, { T } from "../ky/circle-caret-up.mjs";
import { nhipTam } from "../ky/circle-caret-down.mjs";
export default {
  y: "Như leo vách kẹt thật cao: tam giác tì vách trái, đạp sang phải, đạp về trái, lại sang phải, mỗi cú cao hơn một bậc, cú chót húc nóc đội cả vòng bay lên, rồi cả hai thả xuống đáp nhẹ",
  spec: nhipTam(T, 1180, {
    x: "150S -3, 175L -3, 300S 3.4, 320L 3.4, 440S -3.3, 460L -3.3, 580S 2.4, 600L 2.4, 715S 0",
    y: "150S 1.7, 175L 1.7, 300S .9, 320L .9, 440S -.7, 460L -.7, 580S -2.5, 600L -2.5, 715S -4.5, 830S -8.8, 855L -8.8, 1060S .5, 1160G 0",
    r: "150S 9, 175L 9, 300S -9, 320L -9, 440S 9, 460L 9, 580S -8, 600L -8, 715S 2, 845L 0, 1160L 0",
    dai: "600L 0, 660S .1, 715S 0, 765S -.16, 845L -.08, 960S .04, 1100G 0",
    rong: "600L 0, 715L 0, 765S .13, 845L .06, 960S -.03, 1100G 0",
    h: 270,
    dat: "705L 0, 830S 4.7, 860L 4.7, 1060S -.45, 1160G 0",
    lech: "145L 0, 195S -1.3, 290S 0, 300L 0, 350S 1.3, 430S 0, 440L 0, 490S -1.3, 570S 0, 580L 0, 625S 1, 720S 0",
  }),
  ve: goc.ve,
};
