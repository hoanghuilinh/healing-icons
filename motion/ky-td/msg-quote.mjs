import goc, { quayDeu, quayNgoac } from "../ky/msg-quote.mjs";
import { spec } from "./_td.mjs";
export default {
  y: "Bong bóng nhún xuống rồi tung mình lên, cặp dấu mở ngoặc lộn nửa vòng thành dấu đóng ngoặc ngay trên đỉnh, bong bóng lăn ngược vểnh đuôi lên, rồi rơi về trong lúc cặp dấu lộn nốt nửa vòng, lăn quá sang bên kia và yên",
  spec: spec(980, quayNgoac(`110S 16, ${quayDeu(110, 330, 16, -187)}, 400S -180, ${quayDeu(400, 595, -180, -369)}, 750G -356, 890G -360`, {
    r: "110S -10, 340O 30, 410L 30, 615S -20, 770G 4, 910G 0", ty: "110S 1, 340O -4.6, 410L -4.6, 590F .7, 740G -.3, 890G 0", tx: "110S .4, 340O 0, 410L 0, 615S .6, 770G 0",
    sy: "110S .95, 330O 1, 580L 1, 625O .93, 760G 1.01, 890G 1",
  })),
  ve: goc.ve,
};
