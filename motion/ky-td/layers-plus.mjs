import { spec } from "./_td.mjs";
import goc from "../ky/layers-plus.mjs";
export default {
  y: "Dấu cộng vặn ngược rồi xoay bật vọt lên góc cao, lớp trên bay bổng nghiêng cánh đuổi theo, lớp dưới nhổm theo trễ, khoảng hở mở rộng rồi lần lượt đậu xuống chồng khít",
  spec: spec(980, {
    dau: { o: "19.6667 4.3333", deu: 90, r: "150O -35, 185L -35, 400S 97, 600G 88, 790G 90", s: "150O .75, 185L .75, 310S 1.15, 430G 1.04, 790G 1", tx: "150O -.3, 185L -.3, 390S 1.9, 590L 1.9, 850G 0", ty: "150O .5, 185L .5, 390S -3.6, 590L -3.6, 850G 0" },
    tren: { o: "12 12.8333", ty: "160O .9, 235L .9, 460S -4, 505L -4, 735F .4, 880O 0", tx: "235L 0, 460S -.3, 505L -.3, 735F 0", r: "160O 0, 235L 0, 440S 4, 505L 4, 735F 0", sy: "160O 1.04, 235L 1.04, 460S .94, 520L .94, 735F 1.02, 880O 1" },
    duoi: { o: "12 23.3333", ty: "160O .4, 235L .4, 300L .4, 540S -1.7, 590L -1.7, 745F .6, 900O 0", r: "300L 0, 540S 2, 590L 2, 745F 0" },
  }),
  ve: goc.ve,
};
