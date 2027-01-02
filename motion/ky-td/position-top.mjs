import { H } from "../ky/position-top.mjs";
import { datO, roi } from "../ky/position-bottom.mjs";
export default {
  y: "Bám trần tuột tay: đầu phải của tấm tuột khỏi trần rơi phịch xuống, gạt văng chấm bên phải rồi chạm khẽ hàng chấm dưới đáy, cả tấm treo chéo lủng lẳng ở đầu trái đu một nhịp, rồi vung mình hất đầu phải vọt lên, cả tấm bay quá nóc, bẹp lại rồi hạ về nằm ngang",
  ...datO(1100, H, {
    o: { o: "5 5", r: `110S -2, 140L -2, ${roi(140, -2, 325, 38)}, 425S 27, 510S 34, ${roi(510, 34, 685, -5)}, 745L -5, 890S 1.5, 1010S 0`, ty: "140L 0, 325S 1.6, 510S 1.6, 685S -5, 755L -5, 910S .6, 1020S 0" },
    dang: { b: "680L 0, 722O 1.6, 755L 1.6, 900S -.4, 1010S 0", l: "680L 0, 722O -1, 755L -1, 900S 0", r: "680L 0, 722O -1, 755L -1, 900S 0" },
  }),
};
