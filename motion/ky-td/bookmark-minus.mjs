import { spec } from "./_td.mjs";
import { vai } from "../ky/bookmark-check.mjs";
import goc, { truDai } from "../ky/bookmark-minus.mjs";
const DUR = 980;
export default {
  y: "Dấu trừ co lại thành một chấm làm dải vải chùng dài xuống, rồi bật dài ra hai bên giật dải cuốn rút lên ngắn ngủn như rèm cuộn, giữ một nhịp rồi thả cho dải rơi tuột dài quá hẳn xuống, nảy co lên và rủ yên",
  spec: spec(DUR, {
    ...vai(DUR, {
      rut: "150O 1.6, 220L 1.6, 410O -6, 485L -6, 640F 4.2, 785G -1.3, 920G 0",
      sau: "150O .5, 220L .5, 410O 2.3, 485L 2.3, 640F -.8, 720O 1.6, 850G -.4, 950G 0",
      xoe: "150O -.7, 220L -.7, 390O 1.3, 485L 1.3, 640F -1, 785G .4, 920G 0",
    }),
    ...truDai([[0, "L", 3], [150, "O", 0.3], [200, "L", 0.3], [375, "O", 4.2], [485, "L", 4.2], [640, "G", 2.4], [785, "G", 3.2], [900, "G", 3]], DUR),
  }, { tron: true }),
  ve: goc.ve,
};
