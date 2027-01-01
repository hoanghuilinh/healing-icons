import { spec } from "./_td.mjs";
import { HINH, TO, nocCong } from "../ky/rect-arrow-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1100;
// Khe mũi tới nóc = 2 + độ cong - mui.
const NOC = "133.333S -.9, 166.667L -.9, 233.333S -.5, 383.333O 5.9, 450L 5.9, 583.333F -1.8, 633.333L -1.8, 783.333S 1.3, 916.667S -.4, 1016.667S 0";
const B = nocCong(DUR, HINH.bang, NOC, { sai: 0.22 });
export default {
  y: "Mũi tên húc nóc vồng cao như chóp lều, mái căng tới hết cỡ thì lộn ngược, võng sâu thành lòng chảo dập mũi tên lún sát đáy, rồi mái bật phẳng hất mũi tên nhấc lên và cả hai yên chỗ",
  spec: spec(DUR, {
    ...B.bp,
    ...tenManh(DUR, HINH.ten, {
      mui: "133.333S -1.9, 166.667L -1.9, 233.333F .1, 248L .1, 398O 6.7, 450L 6.7, 583.333F -1.1, 633.333L -1.1, 783.333S 1.2, 916.667S -.4, 1016.667S 0", duoi: "133.333S -.8, 166.667L -.8, 250F .6, 400O 4.7, 450L 4.7, 583.333F -.55, 633.333L -.55, 783.333S 1.5, 916.667S -.3, 1016.667S 0",
      cup: "133.333S 5, 200L 5, 316.667S 11, 450L 11, 583.333S 9, 633.333L 9, 783.333S 0",
    }),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
