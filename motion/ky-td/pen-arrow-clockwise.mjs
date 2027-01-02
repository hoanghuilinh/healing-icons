import goc, { compa } from "../ky/pen-arrow-clockwise.mjs";
import { quayDeu } from "../ky/organize-objs.mjs";
const DUR = 1200;
const sp = compa(DUR, {
  but: `183.333S -26, ${quayDeu(11, 36, -26, 384.6)}, 783.333S 360`, voi: "183.333S 2.5, 566.667L 2.5, 700G 0", nga: "183.333L 0, 333.333S -16, 600S 0",
  dau: `183.333S -126.8, ${quayDeu(11, 40, -126.8, 365.9)}, 833.333G 360`, duoi: `183.333S 80, ${quayDeu(15, 42, 80, 364, 4, 5)}, 866.667G 360`,
  canh: "83.333S .93, 600L .93, 716.667O 0", vong: "183.333S .95, 500S 1.1, 716.667S 1",
}, { o: "12 21.6667", ty: "166S 1, 216L 1, 500S 0, 600S 1.6, 725O -4.2, 766L -4.2, 866F .6, 905O 1.2, 1070S 0", sy: "500L 1, 600S .92, 715O 1.03, 860F 1, 905O .92, 1060S 1" });
export default {
  y: "Compa mở rộng quét một vòng thật lớn, hết nét thì cả vòng nhún xuống rồi tung bổng lên như quăng vòng, mũi tên bật ra trên không, rơi xuống nhún bẹp rồi yên",
  spec: sp, ve: goc.ve,
};
