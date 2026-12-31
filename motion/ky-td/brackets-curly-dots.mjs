import { spec } from "./_td.mjs";
import goc, { loXo, tung } from "../ky/brackets-curly-dots.mjs";
const DUR = 960;
export default {
  y: "Hai ngoặc nhọn nén sâu xuống như lò xo đứng trên chân, rồi bật giãn vọt hẳn khỏi mặt đất, hất cả hàng ba chấm văng cao lên tận vai ngoặc, chấm giữa bay cao nhất, ngoặc đáp xuống trước, chấm rơi sau làm lò xo nhún thêm một nhịp nhẹ rồi yên",
  spec: spec(DUR, {
    ...loXo(DUR, {
      vai: "150S 4.6, 185L 4.6, 345O -6, 375L -6, 520F .6, 600O 1.7, 740G -.5, 870G 0",
      mui: "150S 2.3, 185L 2.3, 345O -3.9, 375L -3.9, 520F .3, 600O .85, 740G -.25, 870G 0",
      chan: "215L 0, 345O -2.2, 375L -2.2, 520F 0",
    }),
    c1: tung(0, { ep: 150, T: 195, D: 360, C: 545, h: 8.6 }), c2: tung(1, { ep: 150, T: 188, D: 372, C: 600, h: 11 }), c3: tung(2, { ep: 150, T: 195, D: 360, C: 545, h: 8.6 }),
  }, { tron: true }),
  ve: goc.ve,
};
