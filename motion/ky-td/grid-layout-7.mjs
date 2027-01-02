import { baKhoi } from "../ky/grid-layout-5.mjs";
import { O7 } from "../ky/grid-layout-7.mjs";
// Hai phu kiệu bước hai bước, rùn xuống, rồi cùng bật lên tung thanh trên bay khỏi nóc.
const thap = "26L 0, 31S 1.7, 32L 1.7, 35O -1, 40L -1, 44S 0, 45O 1.5, 54S 0", tung = "26L 0, 32L 0, 37O -3.3, 40L -3.3, 44F 0";
export default {
  y: "Khiêng kiệu rồi tung: hai ô dưới bước thay nhau làm thanh trên lắc qua lắc lại, cả hai rùn thấp lấy sức rồi cùng bật lên tung thanh kiệu bay khỏi nóc, thanh rơi về làm hai ô khuỵu xuống đỡ",
  ...baKhoi(1000, O7, {
    a: { ty: `2S .2, 8S -2.8, 10L -2.8, 16S 0, ${tung}`, r: "2L 0, 8S 10, 10L 10, 16S 0", y0: thap },
    b: { ty: `12L 0, 19S -2.8, 21L -2.8, 26S 0, ${tung}`, r: "12L 0, 19S -10, 21L -10, 26S 0", y0: thap },
    t: { r: "2S -.5, 8S 14, 10L 14, 19S -14, 21L -14, 28S 0, 32L 0, 38O 5, 44F -1, 47O 2, 56S 0", ty: "2S .2, 8S -.6, 14S .6, 19S -.6, 26S .2, 31S 1.9, 32L 1.9, 39O -5.1, 40L -5.1, 44F .3, 46O 1.7, 55S 0" },
  }),
};
