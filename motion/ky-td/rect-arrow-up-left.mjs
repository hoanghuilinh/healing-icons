import { spec } from "./_td.mjs";
import { HINH, TO } from "../ky/rect-arrow-up-left.mjs";
import { bangNac } from "../ky/rect-arrow-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
const B = bangNac(DUR, HINH.bang, { trai: "133.333S 0.9, 183.333L 0.9, 250O -0.7, 316.667L -0.7, 383.333O -1.9, 450L -1.9, 533.333O -3.3, 600L -3.3, 766.667S .9, 916.667S -0.4, 1050S 0", phai: "133.333S -0.9, 183.333L -0.9, 250O 0.7, 316.667L 0.7, 383.333O 1.9, 450L 1.9, 533.333O 3.3, 600L 3.3, 766.667S -.9, 916.667S 0.4, 1050S 0", tren: "133.333S 0.85, 183.333L 0.85, 250O -0.66, 316.667L -0.66, 383.333O -1.8, 450L -1.8, 533.333O -3.13, 600L -3.13, 766.667S .85, 916.667S -0.38, 1050S -0", day: "133.333S -0.85, 183.333L -0.85, 250O 0.66, 316.667L 0.66, 383.333O 1.8, 450L 1.8, 533.333O 3.13, 600L 3.13, 766.667S -.85, 916.667S 0.38, 1050S 0" });
export default {
  y: "Đồng hồ áp suất: kim nằm ngang nhích lên từng nấc, mỗi nấc mặt đồng hồ lại phồng to thêm, nấc cuối kim vọt quá vạch, mặt đồng hồ căng hết cỡ rồi xì hơi xẹp nhỏ, kim tụt theo, rung nhẹ rồi về đúng vạch",
  spec: spec(DUR, {
    ...B.bp,
    ...tenManh(DUR, HINH.ten, {
      duoi: "900L 0",
      nghieng: "133.333S -38, 166.667L -38, 216.667O -24, 300L -24, 350O -9, 433.333L -9, 500O 18, 600L 18, 766.667S -13, 883.333S 5, 1000S -2, 1083.333S 0",
      x: "133.333S 2.7, 183.333L 2.7, 233.333O 1.3, 350S 0, 600L 0, 766.667S 1.6, 916.667S 0",
      y: "1100L 0",
    }, HINH.ten.dai),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
