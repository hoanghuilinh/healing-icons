import { spec } from "./_td.mjs";
import goc, { nut } from "../ky/button-plus.mjs";
const DUR = 960;
export default {
  y: "Nút nhô lên rồi bị ấn lún thật sâu, bẹp dí phình ra hai bên, dấu cộng thu lại lún theo, giữ một nhịp như ngón tay đang đè, nhả ra thì nút nảy vọt lên cao khỏi chỗ, dấu cộng xoay một phần tư vòng trên không, rồi rơi phịch xuống nhún nhẹ một cái",
  spec: spec(DUR, {
    ...nut(DUR, {
      tren: "130S -1.4, 160L -1.4, 255F 5.4, 335L 5.4, 505S -9, 540L -9, 690F 1.6, 725L 1.6, 875G 0",
      day: "130S -.8, 160L -.8, 255F 2.7, 335L 2.7, 505S -6.6, 540L -6.6, 690F .5, 725L .5, 875G 0",
      phinh: "130S -.4, 160L -.4, 255F 2.8, 335L 2.8, 505S -.9, 540L -.9, 690F .8, 725L .8, 875G 0",
      rutP: "160L 0, 250S 1.75, 545L 1.75, 760G 0", rutD: "335L 0, 420S 1.1, 545L 1.1, 760G 0",
      dau: { deu: "90", tx: "160L 0, 255F 1.6, 335L 1.6, 505S .8, 540L .8, 690F .2, 800G 0", ty: "130S -.8, 160L -.8, 255F 2.7, 335L 2.7, 500S -7.1, 540L -7.1, 690F .5, 725L .5, 875G 0", s: "160L 1, 255F .86, 335L .86, 505S 1.2, 550L 1.2, 710G .96, 850G 1", r: "130S -12, 160L -12, 255F -20, 335L -20, 565S 98, 715G 88.5, 850G 90" },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
