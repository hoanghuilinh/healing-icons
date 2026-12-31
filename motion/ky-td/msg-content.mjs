import { spec } from "./_td.mjs";
import goc, { xoa } from "../ky/msg-content.mjs";
const DUR = 980;
export default {
  y: "Hai dòng chữ trượt ngược chiều nhau như hai bàn tay xoa viên bi, bong bóng lăn hẳn một quãng sang trái như bi lăn trên bàn, rồi hai dòng trượt về kéo nó lăn trở lại, khớp thẳng lề",
  spec: spec(DUR, xoa({
    r: "160S 13, 180L 13, 430S -27, 500L -27, 700G 8, 880G 0",
    di: "160S 1.7, 180L 1.7, 430S -3.4, 500L -3.4, 700G .9, 880G 0", dy: "180L 0, 430S -.6, 500L -.6, 700G 0",
    a: "150S 2.1, 170L 2.1, 420S -2.1, 490L -2.1, 690G 1.2, 870G 0",
    b: "150S -2.2, 170L -2.2, 420S 4.4, 490L 4.4, 690G -1.4, 870G 0",
  })),
  ve: goc.ve,
};
