import { spec } from "./_td.mjs";
import goc, { nut } from "../ky/button-plus.mjs";
const DUR = 960;
export default {
  y: "Nút nhô lên rồi bị ấn lún thật sâu, bẹp dí phình ra hai bên, dấu cộng thu lại lún theo, giữ một nhịp như ngón tay đang đè, nhả ra thì nút bật nảy hẳn lên khỏi chỗ, hất dấu cộng xoay nửa vòng bung to, rồi rơi về nhún nhẹ một cái",
  spec: spec(DUR, {
    ...nut(DUR, {
      tren: "130S -1.6, 160L -1.6, 260F 5.6, 345L 5.6, 500S -6, 530L -6, 670F .9, 740O 1.3, 880G 0",
      day: "130S -.9, 160L -.9, 260F 2.9, 345L 2.9, 500S -3.8, 530L -3.8, 670F .3, 740O .4, 880G 0",
      phinh: "130S -.5, 160L -.5, 260F 3.2, 345L 3.2, 500S -1, 530L -1, 670F .3, 740O .5, 880G 0",
      dau: { deu: "90", tx: "160L 0, 260F 3.2, 345L 3.2, 500S 2.6, 530L 2.6, 670F .2, 800G 0", ty: "130S -.9, 160L -.9, 260F 2.9, 345L 2.9, 500S -3.1, 530L -3.1, 670F .3, 740O .5, 880G 0", s: "160L 1, 260F .85, 345L .85, 500S 1.3, 540L 1.3, 690G .95, 850G 1", r: "130S -14, 160L -14, 260F -24, 345L -24, 625S 184, 740G 178.5, 860G 180" },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
