import { giuGay } from "../ky/layout-right.mjs";
export default {
  y: "Giữ thăng bằng cây gậy: vạch chới với ngả đầu sang trái, chân gậy cuống cuồng chạy đuổi quá giữa hộp, chạy lố nên đầu đổ sang phải, chân quay lại đuổi, đầu gậy tông cộc vào vách phải xô cả hộp văng đi nghiêng một bên, hộp rơi về thì gậy vừa đứng thẳng",
  ...giuGay(970, {
    gay: { tx: "145S .8, 380G -7.5, 390L -7.5, 565F -1.5, 665O .3, 810S 0", r: "145S -7, 225S -21, 390S 14, 500S 21, 565L 20, 670O 3, 770S -5, 900S 0" },
    hop: { tx: "565L 0, 650O 4.1, 705L 4.1, 880S 0", ty: "565L 0, 640O -1, 810S .3, 900S 0", r: "565L 0, 650O 6, 700L 6, 830S -1.5, 920S 0" },
  }),
};
