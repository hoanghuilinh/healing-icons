import { spec } from "./_td.mjs";
import goc, { HINH, canhRieng } from "../ky/arrow-symbol-left.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên co mình đạp nước rồi bơi sải: cánh này quạt phắt về sau rồi tới cánh kia, thân nhấp nhô uốn sóng, chậm rãi vươn cánh ra rồi quạt nhịp nữa vọt hẳn ra ngoài khung, khép cả hai cánh lướt một đoạn, rồi xoè cánh hãm lại trôi về",
  spec: spec(DUR, {
    ...canhRieng(tenManh(DUR, HINH, {
      mui: "166.667S -2.8, 183.333L -2.8, 350G 1.8, 483.333S 1.8, 666.667G 6, 766.667S 5.9, 1016.667S -.4, 1166.667S 0", duoi: "166.667S -.8, 200L -.8, 400G .6, 500S .8, 716.667G 6, 800S 5.5, 1016.667S -.4, 1166.667S 0", y: "166.667S 1, 333.333S -1.3, 500S 1.3, 666.667S -1.2, 866.667S .5, 1033.333S 0", nghieng: "166.667S 4, 333.333S -6, 500S 6, 666.667S -5, 900S 2, 1033.333S 0", uon: "166.667S 10, 266.667S 28, 350S -30, 483.333S 0, 600S 30, 683.333S -30, 833.333S 16, 950S -6, 1050S 0", vay: "166.667S -18, 283.333S -54, 366.667S 58, 500S 0, 616.667S -58, 700S 58, 850S -30, 966.667S 10, 1066.667S 0",
    }, HINH.dai / 2), "166.667S -20, 250S 26, 316.667L 24, 483.333S -22, 500L -22, 583.333S 26, 766.667L 22, 900S -18, 1050S 2, 1166.667S 0", "166.667S -20, 233.333L -20, 316.667S 26, 383.333L 24, 550S -22, 566.667L -22, 650S 26, 766.667L 22, 900S -18, 1050S 2, 1166.667S 0"),
  }, { tron: true }),
  ve: goc.ve,
};
