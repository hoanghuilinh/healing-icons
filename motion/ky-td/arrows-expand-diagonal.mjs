import { spec } from "./_td.mjs";
import goc, { keoGoc } from "../ky/arrows-expand-diagonal.mjs";
const DUR = 1200;
export default {
  y: "Mũi trên phóng vọt ra ngoài khung, luồng gió hút mũi dưới trôi tuột theo sau, mũi dưới ghì lại, chúi đầu về góc mình rồi phóng ngược ra, giật mũi trên khựng chao một cái, rồi lần lượt lùi về chỗ",
  spec: spec(DUR, keoGoc(DUR, {
    mui: "133.33S -3, 150L -3, 250F 5.6, 300O 7.6, 466.67L 7.6, 533.33O 6, 600L 6, 800S -.7, 966.67S 0", duoi: "133.33S -1.3, 166.67L -1.3, 283.33F 2.6, 350O 4.6, 466.67L 4.6, 550O 3.4, 600L 3.4, 816.67S -.7, 983.33S 0", cup: "150L 0, 233.33F 10, 316.67O -6, 466.67S 0", nghieng: "250L 0, 333.33S 6, 433.33S 0, 483.33L 0, 566.67S -7, 683.33S 3, 800S 0",
  }, {
    mui: "133.33S -1, 200L -1, 366.67S -6.4, 400L -6.4, 500F 5.4, 550O 7.8, 650L 7.8, 900S -.7, 1083.33S 0", duoi: "133.33S -.8, 183.33L -.8, 350S -5.6, 416.67L -5.6, 533.33F 2.4, 616.67O 4.6, 650L 4.6, 916.67S -.7, 1100S 0", cup: "200L 0, 300S -6, 400S 0, 483.33F 10, 566.67O -6, 716.67S 0", nghieng: "200L 0, 300S -9, 400S 0, 550L 0, 633.33S 5, 766.67S -2, 883.33S 0",
  }), { tron: true }),
  ve: goc.ve,
};
