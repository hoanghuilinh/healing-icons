import { spec } from "./_td.mjs";
import goc, { HINH, manhVang } from "../ky/arrow-through-line-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1100;
export default {
  y: "Mũi tên giật phắt ra khỏi vạch làm hai nửa vạch lật tung, hai nửa chập lại thành một vạch liền chắn trước mặt, mũi tên ghìm rồi đâm thủng phóng vọt qua, hai mảnh vạch văng xa quay tít trọn vòng, rồi bay về kẹp lấy thân",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "45S .9, 250S -12.6, 345S -13.1, 360L -13.1, 460F 2.4, 515O 5.6, 620L 5.6, 830S -.7, 1000S 0", duoi: "45S .5, 255S -4.2, 345S -3.2, 370L -3.2, 480F 1, 570O 5.8, 640L 5.8, 850S -.7, 1010S 0", cup: "40L 0, 110S 20, 380L 20, 470L 20, 560O -8, 780S 2, 940S 0",
    }),
    ...manhVang(
      { x: "90L 0, 170O -1.5, 220L -1.5, 345S 0, 392L 0, 500O 3, 600L 3, 790S 0", y: "90L 0, 170O -4.6, 220L -4.6, 345S 1, 392L 1, 505O -4.5, 600L -4.5, 790F .2, 880S -.4, 990S 0", r: "90L 0, 168L 80, 215L 92, 345S 184, 385S 180, 392L 180, 795L -187, 900S -176, 1020S -180" },
      { x: "90L 0, 165O -1.5, 215L -1.5, 340S 0, 392L 0, 485O 3.6, 580L 3.6, 740S 0", y: "90L 0, 165O 2.4, 215L 2.4, 340S -2, 392L -2, 500O 3.1, 580L 3.1, 740F -.1, 830S .35, 950S 0", r: "90L 0, 166L -80, 210L -92, 340S -184, 380S -180, 392L -180, 745L 190, 850S 175, 980S 180" }),
  }, { tron: true }),
  ve: goc.ve,
};
