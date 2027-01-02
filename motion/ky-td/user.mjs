import { spec } from "./_td.mjs";
import goc from "../ky/user.mjs";
export default {
  y: "Người rụt cổ nhún xuống rồi bật nhảy, đầu vọt lên trước, vai rướn đuổi theo, vai đáp đất trước và bẹp ra, đầu rơi xuống sau dúi một nhịp rồi ngẩng về",
  spec: spec(960, {
    vai: {
      o: "12 22.6667", ty: "176L 0, 390O -3.3, 435L -3.3, 585F 0",
      sy: "150S .82, 182L .82, 335O 1.06, 430G 1, 585L 1, 645O .82, 770G 1.03, 880G 1", sx: "150S 1.05, 182L 1.05, 335O .97, 430G 1, 585L 1, 645O 1.06, 770G .99, 880G 1",
    },
    dau: { o: "12 6", ty: "150S 2, 165L 2, 345O -4.6, 415L -4.6, 612F 1.5, 790G -.4, 900G 0", tx: "165L 0, 350O .5, 612G 0" },
  }),
  ve: goc.ve,
};
