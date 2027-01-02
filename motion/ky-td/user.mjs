import { spec } from "./_td.mjs";
import goc from "../ky/user.mjs";
export default {
  y: "Người rụt cổ nhún xuống rồi bật nhảy, đầu vọt lên trước, vai rướn đuổi theo, vai đáp đất trước và bẹp ra, đầu rơi xuống sau dúi một nhịp rồi ngẩng về",
  spec: spec(960, {
    vai: {
      o: "12 22.6667", ty: "200L 0, 400O -3.3, 435L -3.3, 575F 0",
      sy: "150S .82, 200L .82, 345O 1.06, 430G 1, 575L 1, 645O .82, 770G 1.03, 880G 1", sx: "150S 1.05, 200L 1.05, 345O .97, 430G 1, 575L 1, 645O 1.06, 770G .99, 880G 1",
    },
    dau: { o: "12 6", ty: "150S 2, 165L 2, 345O -4.9, 425L -4.9, 655F 1.75, 790G -.4, 900G 0", tx: "165L 0, 350O .5, 655G 0" },
  }),
  ve: goc.ve,
};
