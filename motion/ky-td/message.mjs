import { spec } from "./_td.mjs";
import goc, { HOP, hopDong } from "../ky/message.mjs";
const DUR = 960;
export default {
  y: "Bong bóng nhún trên mũi đuôi như lò xo: nén bẹp dí cho đuôi lún gần hết, bật vọt vươn cao thót eo và ngả hẳn đầu, rơi xuống lún thêm một nhịp rồi đứng yên",
  spec: spec(DUR, hopDong(DUR, HOP,
    { o: "7.6667 21.6667", r: "225L 0, 400O -11, 470L -11, 640G 3, 830G 0", ty: "225L 0, 390O -1.6, 460L -1.6, 580F 0" },
    { T: "180S 5.2, 225L 5.2, 395O -1.6, 465L -1.6, 640G 2.4, 790G -.5, 915G 0", B: "180S 2.2, 225L 2.2, 395O -2.6, 465L -2.6, 640G 1.3, 790G -.3, 915G 0", L: "180S -2.4, 225L -2.4, 395O 1.7, 465L 1.7, 640G -1, 790G .2, 915G 0", P: "180S 2.4, 225L 2.4, 395O -2.6, 465L -2.6, 640G 1, 790G -.2, 915G 0" },
  ), { tron: true }),
  ve: goc.ve,
};
