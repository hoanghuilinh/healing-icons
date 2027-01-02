import { spec } from "./_td.mjs";
import { canDo, veCanDo } from "../ky/gauge.mjs";
export default {
  y: "Cân sức khoẻ bị nhảy lên: mặt cân lún sâu, kim vọt quá đà sang phải, người bật nhảy khỏi cân thì cả cái cân tung theo khỏi sàn, chao nghiêng trên không với kim tụt lắc lư, rơi phịch xuống bè ra rồi yên",
  spec: canDo(1000, "5S -12, 15S 106, 20S 66, 24S 84, 34S -18, 40S 24, 46S -8, 53S 0", {
    o: "12 21.3333", ty: "21L 0, 31O -3.6, 34L -3.4, 41F 0", r: "21L 0, 31S -11, 36S 7, 41S 0",
    sy: "5S 1.07, 9F .78, 14S .9, 19S .82, 21L .82, 27O 1.14, 34S 1, 41L 1, 43O .84, 49S 1.04, 56S 1", sx: "5S .97, 9F 1.13, 14S 1.05, 19S 1.1, 21L 1.1, 27O .93, 34S 1, 41L 1, 43O 1.1, 49S .98, 56S 1",
  }),
  ve: veCanDo,
};
