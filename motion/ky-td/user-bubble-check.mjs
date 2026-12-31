import { spec } from "./_td.mjs";
import goc from "../ky/user-bubble-check.mjs";
export default {
  y: "Nét tích rút ngắn lúc bong bóng thu về mũi đuôi, rồi quất vụt ra làm bong bóng nảy bổng lên quá cỡ quanh mũi đuôi, người đang cúi đầu rướn thẳng lên ngước nhìn",
  spec: spec(880, {
    bong: { o: "11 14.3333", s: "170O .86, 215L .86, 380O 1.12, 450L 1.12, 640G .985, 790G 1", r: "170O 7, 215L 7, 390O -9, 450L -9, 640G 2.5, 800G 0", tx: "215L 0, 380O 1.3, 450L 1.3, 640G 0", ty: "170O .5, 215L .5, 380O -1, 450L -1, 620G .3, 780G 0" },
    tich: { o: "16.3333 11", up: "bong", d: "160G .665, 215L .665, 370O 0", r: "160G 12, 215L 12, 370O -6, 450L -6, 620G 3, 780G 0", s: "215L 1, 390O 1.05, 450L 1.05, 620G 1" },
    vai: { o: "5 21.6667", sy: "190G .85, 270L .85, 430O 1.25, 510L 1.25, 700G .95, 840G 1" },
    dau: { o: "5 11", ty: "190G .85, 270L .85, 430O -3.6, 510L -3.6, 700G .4, 840G 0", tx: "190G .4, 270L .4, 430O -.8, 510L -.8, 700G .1, 840G 0" },
  }),
  ve: goc.ve,
};
