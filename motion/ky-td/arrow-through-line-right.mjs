import { spec } from "./_td.mjs";
import goc, { HINH, manhVang } from "../ky/arrow-through-line-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên giật phắt ra khỏi vạch làm hai nửa vạch lật tung, hai nửa chập lại thành một vạch liền chắn trước mặt, mũi tên ghìm rồi đâm thủng phóng vọt qua, hai mảnh vạch văng xa quay tít trọn vòng, rồi bay về kẹp lấy thân",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "55S .9, 270S -12.6, 320S -12.9, 400S -13.1, 420L -13.1, 520F 2.4, 575O 5.6, 680L 5.6, 890S -.7, 1060S 0", duoi: "55S .5, 275S -4.2, 340S -4, 400S -3.2, 430L -3.2, 540F 1, 630O 5.8, 700L 5.8, 910S -.7, 1070S 0", cup: "40L 0, 110S 20, 440L 20, 530L 20, 620O -8, 840S 2, 1000S 0",
    }),
    ...manhVang(
      { x: "90L 0, 170O -1.5, 220L -1.5, 345S 0, 438L 0, 560O 3, 660L 3, 850S 0", y: "90L 0, 170O -5.8, 220L -5.8, 345S 1, 438L 1, 560O -5.9, 660L -5.9, 850F .2, 940S -.4, 1050S 0", r: "90L 0, 168L 80, 215L 92, 345S 184, 385S 180, 438L 180, 855L -187, 960S -176, 1080S -180" },
      { x: "90L 0, 165O -1.5, 215L -1.5, 340S 0, 438L 0, 545O 3.6, 640L 3.6, 800S 0", y: "90L 0, 165O 3.3, 215L 3.3, 340S -2, 438L -2, 545O 4.7, 640L 4.7, 800F -.1, 890S .35, 1010S 0", r: "90L 0, 166L -80, 210L -92, 340S -184, 380S -180, 438L -180, 805L 190, 910S 175, 1040S 180" }),
  }, { tron: true }),
  ve: goc.ve,
};
