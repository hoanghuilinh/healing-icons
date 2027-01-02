import { spec } from "./_td.mjs";
import { HINH, TO } from "../ky/rect-arrow-up-right.mjs";
import { khungMem } from "../ky/rect-login.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
const K = khungMem(DUR, HINH, {
  cDay: "200L 0, 283.333S 1.6, 316.667S 1.6, 416.667S 0, 733.333L 0, 800O 1.3, 916.667S -.4, 1033.333S 0", tren: "733.333L 0, 800O 2.6, 833.333L 2.6, 966.667S -.7, 1083.333S 0",
}, { sai: 0.2 });
export default {
  y: "Trượt ván bật nhảy: mũi tên trôi về đuôi ván rồi lao cong qua đáy vọt lên góc trên phải, kéo mũi ván vểnh cao, cả tấm ván bay bổng lên, duỗi phẳng giữa không trung rồi rơi đập xuống đất, nóc dúm lại và bật phẳng",
  spec: spec(DUR, {
    root: { o: "12 12", r: "166.667S -7, 200L -7, 316.667S 2, 466.667O -17, 516.667L -17, 733.333S 0", ty: "166.667S .8, 316.667S 1, 516.667O -3.9, 566.667L -3.9, 733.333F 1.2, 833.333L 1.2, 966.667S -.3, 1083.333S 0" },
    ...K.bp,
    ...tenManh(DUR, HINH.ten, {
      x: "166.667S -5.6, 200L -5.6, 416.667S .5, 566.667L .5, 733.333S -1, 833.333L -1, 1000S 0", y: "166.667S 1.8, 200L 1.8, 300S 3.6, 433.333S -.9, 566.667L -.9, 733.333S .6, 800O 3, 833.333L 3, 983.333S -.3, 1083.333S 0",
      nghieng: "166.667S 14, 200L 14, 300S 45, 433.333S 12, 566.667L 12, 733.333S 0", duoi: "200L 0, 316.667S -1.4, 433.333S 0",
    }, 4.2426),
  }, { tron: true }),
  ve: K.ve(TO),
};
