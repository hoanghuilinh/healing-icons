import { spec, mang, khoet } from "./_dung.mjs";
import { lanThan, bongTron, DIA } from "./msg-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như chat-bubble-clock. Dấu chạm mép phải và đáy 24: giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích bong bóng tròn lăn quanh tâm, đuôi quất theo rồi yên",
  spec: spec(1080, {
    dau: { o: "18.6667 18.6667", s: "110O .9, 310G 1, 530L 1, 635O 1.03, 730G 1.03, 860G .96, 960G 1", tx: "2L -.1333, 110L -.1333, 310G -.2, 530L -.2, 635O -.2667, 730G -.2667, 860G -.1333, 1078L -.1333, 1079L 0", ty: "2L -.1333, 110O .3333, 310G -.2, 530L -.2, 635O -1.7333, 730G -1.7333, 860G -.08, 960G -.1333, 1078L -.1333, 1079L 0" },
    phut: { o: "18.6667 18.6667", up: "dau", r: "100O -22, 600S 366, 780G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "100G -35, 600S 4, 780G 0" },
    than: lanThan(535),
  }, { tron: true }),
  ve: bongTron({ phu: (c) => khoet(kim("gio", "M18.6667 18.6667L20.8255 19.5533") + kim("phut", "M18.6667 18.6667V16.3333"), mang("dau", DIA, c), "t") }),
};
