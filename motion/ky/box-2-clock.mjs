import { spec, mang, khoet } from "./_dung.mjs";
import { hopCheo, xoHop, TRON, DIA } from "./box-2-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như message-clock. Dấu chạm mép 18: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích hộp nghiêng quanh góc đáy rồi rơi phịch xuống, băng dính trên nắp trượt trễ theo đà",
  spec: spec(1140, {
    dau: { o: "14 14", s: "110O .9, 310G .93, 595L .93, 700O .955, 900G .955, 1040G 1", tx: "2L -.14, 1138.6L -.14, 1139.3L 0", ty: "2L -.12, 110O .22, 310G -.1, 595L -.1, 700O -.5, 740G -.5, 870G -.12, 1138.6L -.12, 1139.3L 0" },
    phut: { o: "14 14", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "14 14", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    ...xoHop(645),
  }, { tron: true }),
  ve: hopCheo(TRON, (c) => khoet(kim("gio", "M14 14L15.6191 14.665") + kim("phut", "M14 14V12.25"), mang("dau", DIA, c), "t")),
};
