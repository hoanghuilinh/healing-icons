import { oHut } from "../ky/grid-obj-snap-to-bottom-left.mjs";
import { DINH } from "../ky/grid-obj-snap-to-top-right.mjs";
export default {
  y: "Đu xà đơn: góc trên phải nắm chặt xà, ô vung nhẹ lấy đà rồi sập xuống, văng vọt ra ngoài bên phải, lộn trọn một vòng qua đầu xà, hai khung kề nghển theo rồi rụt lại tránh, ô ập về góc quá đà một chút",
  ...oHut(1100, "b", { o: DINH, r: "6S 12, 8L 12, 43S -368, 46L -368, 55S -360", tx: "8L 0, 26S -.3, 43S 0", ty: "8L 0, 26S .3, 43S 0" }, {
    c: { ty: "8L 0, 13S .7, 18L .7, 27S -2.8, 34S -2.3, 42S 0, 46O .9, 56S 0", r: "18L 0, 27S 8, 36S 0, 42L 0, 46O 5, 57S 0" },
    a: { tx: "6S -.5, 8L -.5, 17S 0, 25S 1.4, 30L 1.4, 37S -.8, 42L -.8, 46O -1.5, 56S 0", r: "17L 0, 25S 10, 30L 10, 38S -9, 43L -9, 56S 0" },
    d: { tx: "43L 0, 47O -.8, 57S 0", ty: "43L 0, 47O .8, 57S 0" },
  }),
};
