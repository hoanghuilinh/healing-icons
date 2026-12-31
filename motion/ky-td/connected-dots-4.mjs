import { spec } from "./_td.mjs";
import goc, { gian } from "../ky/connected-dots-4.mjs";
const DUR = 1040;
export default {
  y: "Giàn bốn chấm vươn cao rồi trên dưới ép sát vào nhau đẩy trái phải văng rộng ra ngoài, giàn vặn mình bật ngược lại cho trái phải ép vào và trên dưới vọt ra, rồi lắng về hình thoi",
  spec: spec(DUR, { root: { o: "12 12", r: "150S 4, 170L 4, 360S -9, 400L -9, 610S 9, 650L 9, 820G -1.5, 960G 0" }, ...gian(DUR,
    "150S 1.6, 170L 1.6, 360S -3.1, 400L -3.1, 610S 3.3, 650L 3.3, 820G -.7, 960G 0",
    "150S -1.6, 170L -1.6, 360S 3.5, 400L 3.5, 610S -3.1, 650L -3.1, 820G .5, 960G 0",
  ).bp }, { tron: true }),
  ve: goc.ve,
};
