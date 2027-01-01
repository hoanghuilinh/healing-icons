import { spec } from "./_td.mjs";
import goc, { HINH, canhRieng } from "../ky/arrow-symbol-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên co mình đạp nước rồi bơi sải ba nhịp, hai cánh thay nhau vươn và quạt, thân nhấp nhô uốn sóng trườn hẳn ra ngoài khung, khép cả hai cánh lướt một đoạn, rồi xoè cánh hãm lại trôi về",
  spec: spec(DUR, {
    ...canhRieng(tenManh(DUR, HINH, {
      mui: "166.667S -2.8, 333.333G .8, 383.333S .8, 533.333G 3.4, 583.333S 3.3, 716.667G 6, 816.667S 5.8, 1033.333S -.4, 1166.667S 0", duoi: "166.667S -.8, 366.667G 0, 566.667G 2.6, 750G 6, 833.333S 5.4, 1033.333S -.4, 1166.667S 0", y: "166.667S .8, 333.333S -1.3, 533.333S 1.3, 716.667S -1, 883.333S .4, 1033.333S 0", nghieng: "166.667S 4, 350S -6, 550S 6, 733.333S -4, 916.667S 1, 1033.333S 0", uon: "166.667S 28, 366.667S -44, 566.667S 44, 750S -30, 916.667S 14, 1050S 0", vay: "166.667S -56, 383.333S 84, 583.333S -84, 766.667S 58, 933.333S -26, 1066.667S 0",
    }, HINH.dai / 2), "166.667S 18, 333.333S -24, 533.333G 22, 700S -22, 800S 16, 916.667S -16, 1050S 2, 1166.667S 0", "166.667S -22, 333.333G 22, 550S -24, 716.667G 20, 800S 18, 916.667S -16, 1050S 2, 1166.667S 0"),
  }, { tron: true }),
  ve: goc.ve,
};
