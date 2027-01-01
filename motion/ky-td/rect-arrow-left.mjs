import { spec } from "./_td.mjs";
import { HINH, TO } from "../ky/rect-arrow-left.mjs";
import { bangNac } from "../ky/rect-arrow-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
const B = bangNac(DUR, HINH.bang, { phai: "533.333L 0, 616.667S 1, 716.667S -2.6, 750L -2.6, 950S 0", trai: "1100L 0" }, { khung: { o: "12 12", tx: "333.333L 0, 433.333S .9, 500L .9, 650S -3.4, 716.667L -3.4, 950S .4, 1083.333S 0", k: "150L 0, 250S -9, 283.333L -9, 383.333S 6, 483.333S 2, 583.333S -14, 616.667L -14, 716.667S 10, 866.667S -4, 1000S 0" } });
export default {
  y: "Vuốt thẻ hai lần: lần đầu mũi tên quệt hụt, tấm thẻ chỉ xiên đi rồi bật lại chứ không chạy, lần hai mũi tên lùi xa quệt mạnh, cả tấm thẻ tuột phăng sang trái, phanh gấp chồm tới trước rồi trôi về",
  spec: spec(DUR, {
    ...B.bp,
    ...tenManh(DUR, HINH.ten, {
      mui: "116.667S -1, 133.333L -1, 233.333F 2.2, 283.333L 2.2, 416.667S -3, 466.667L -3, 583.333F 2.4, 650O 5.2, 716.667L 5.2, 950S -.4, 1083.333S 0",
      duoi: "116.667S -.4, 133.333L -.4, 250F 1.6, 283.333L 1.6, 416.667S -2, 466.667L -2, 583.333F 1.4, 683.333O 6, 716.667L 6, 950S -.4, 1083.333S 0",
      cup: "416.667S 0, 466.667S 5, 583.333S -8, 716.667L -8, 900S 0",
    }),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
