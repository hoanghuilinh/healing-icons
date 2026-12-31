import { spec } from "./_td.mjs";
import goc, { phongDay } from "../ky/notification.mjs";
const DUR = 1020;
export default {
  y: "Chấm báo co lại bật ra ngoài lấy đà rồi nhảy chồm vào góc và phồng to căng, ép ô vuông dẹp hẳn thành hình thoi và trượt về góc dưới trái, ô vuông bật vươn trở lại hất chấm văng ra ngoài rồi chấm rơi về góc",
  spec: spec(DUR, phongDay(DUR, {
    vao: "160S -2.2, 185L -2.2, 385O 4.2, 500L 4.2, 660G -3, 860G 0", R: "0L 3, 160S 2.5, 185L 2.5, 410O 5.4, 500L 5.4, 650G 2.7, 860G 3",
    ep: "0L 1, 235L 1, 410O .76, 500L .76, 660G 1.09, 860G 1", phinh: "0L 1, 235L 1, 410O 1.09, 500L 1.09, 660G .95, 860G 1", doi: "235L 0, 410O 1.6, 500L 1.6, 670G -.5, 860G 0",
    hep: [5, 7],
  }), { tron: true }),
  ve: goc.ve,
};
