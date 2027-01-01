import { spec } from "./_td.mjs";
import goc, { HINH, canhRieng } from "../ky/arrow-symbol-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1250;
export default {
  y: "Mũi tên co mình đạp nước rồi bơi sải ba nhịp, hai cánh thay nhau vươn và quạt, thân nhấp nhô uốn sóng trườn hẳn ra ngoài khung, khép cả hai cánh lướt một đoạn, rồi xoè cánh hãm lại trôi về",
  spec: spec(DUR, {
    ...canhRieng(tenManh(DUR, HINH, {
      mui: "166.667S -2.8, 350G .8, 400S .8, 550G 3.4, 600S 3.3, 750G 6, 850S 5.8, 1083.333S -.4, 1216.667S 0", duoi: "166.667S -.8, 383.333G 0, 583.333G 2.6, 783.333G 6, 866.667S 5.4, 1083.333S -.4, 1216.667S 0", y: "166.667S .8, 350S -1.3, 550S 1.3, 750S -1, 916.667S .4, 1083.333S 0", nghieng: "166.667S 4, 366.667S -6, 566.667S 6, 766.667S -4, 950S 1, 1083.333S 0", uon: "166.667S 28, 383.333S -44, 583.333S 44, 783.333S -30, 950S 14, 1100S 0", vay: "166.667S -56, 400S 84, 600S -84, 800S 58, 966.667S -26, 1116.667S 0",
    }, HINH.dai / 2), "166.667S 18, 350S -24, 550G 22, 733.333S -22, 833.333S 16, 950S -16, 1100S 2, 1216.667S 0", "166.667S -22, 350G 22, 566.667S -24, 750G 20, 833.333S 18, 950S -16, 1100S 2, 1216.667S 0"),
  }, { tron: true }),
  ve: goc.ve,
};
