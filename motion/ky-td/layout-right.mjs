import { giuGay } from "../ky/layout-right.mjs";
export default {
  y: "Giữ thăng bằng cây gậy: vạch chới với ngả đầu sang trái, chân gậy cuống cuồng chạy đuổi gần hết hộp, chạy lố nên đầu đổ sang phải, chân quay lại đuổi, đầu gậy tông cộc vào vách phải xô cả hộp văng đi nghiêng một bên, hộp rơi về thì gậy vừa đứng thẳng",
  ...giuGay(1020, {
    gay: { tx: "145S .9, 395G -9.6, 430L -9.6, 615S -1.5, 715O .3, 860S 0", r: "145S -10, 225S -21, 410S 19, 520S 21, 615L 20, 720O 3, 820S -5, 950S 0" },
    hop: { tx: "615L 0, 700O 4.1, 755L 4.1, 930S 0", ty: "615L 0, 690O -1, 860S .3, 950S 0", r: "615L 0, 700O 6, 750L 6, 880S -1.5, 970S 0" },
  }),
};
