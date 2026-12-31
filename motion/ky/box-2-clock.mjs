import { spec, mang, khoet } from "./_dung.mjs";
import { hopCheo, xoHop, TRON, DIA } from "./box-2-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như message-clock. Dấu chạm mép 24: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích hộp nghiêng quanh góc đáy rồi rơi phịch xuống, băng dính trên nắp trượt trễ theo đà",
  spec: spec(1140, {
    dau: { o: "18.6667 18.6667", s: "110O .9, 310G .93, 595L .93, 700O .955, 900G .955, 1040G 1", tx: "2L -.1867, 1138.6L -.1867, 1139.3L 0", ty: "2L -.16, 110O .2933, 310G -.1333, 595L -.1333, 700O -.6667, 740G -.6667, 870G -.16, 1138.6L -.16, 1139.3L 0" },
    phut: { o: "18.6667 18.6667", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    ...xoHop(645),
  }, { tron: true }),
  ve: hopCheo(TRON, (c) => khoet(kim("gio", "M18.6667 18.6667L20.8255 19.5533") + kim("phut", "M18.6667 18.6667V16.3333"), mang("dau", DIA, c), "t")),
};
