import goc, { compa } from "../ky/pen-arrow-clockwise.mjs";
import { quayDeu } from "../ky/organize-objs.mjs";
const DUR = 1200;
const sp = compa(DUR, {
  but: `183.333S -26, ${quayDeu(13, 37, -26, 364)}, 766.667G 360`, voi: "183.333S 2.5, 500L 2.5, 616.667G 0", nga: "216.667L 0, 350S -16, 550S 0",
  dau: `183.333S -126.8, ${quayDeu(13, 42, -126.8, 365.9)}, 850G 360`, duoi: `183.333S 140, ${quayDeu(18, 44, 140, 364, 4, 5)}, 883.333G 360`,
  canh: "83.333S .6, 600L .6, 733.333O 0", vong: "183.333S .95, 500S 1.1, 716.667S 1",
}, { o: "12 21.6667", ty: "166S 1, 216L 1, 500S 0, 600S 1.6, 725O -4.2, 766L -4.2, 866F .6, 905O 1.2, 1070S 0", sy: "500L 1, 600S .92, 715O 1.03, 860F 1, 905O .92, 1060S 1" });
export default {
  y: "Compa mở rộng quét một vòng thật lớn, hết nét thì cả vòng nhún xuống rồi tung bổng lên như quăng vòng, mũi tên bật ra trên không, rơi xuống nhún bẹp rồi yên",
  spec: sp, ve: goc.ve,
};
