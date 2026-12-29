import { spec, mang, khoet } from "./_dung.mjs";
import { lanThan, bongTron, DIA } from "./msg-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như chat-bubble-clock. Dấu chạm mép phải và đáy 18: giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích bong bóng tròn lăn quanh tâm, đuôi quất theo rồi yên",
  spec: spec(1080, {
    dau: { o: "14 14", s: "110O .9, 310G 1, 530L 1, 635O 1.03, 730G 1.03, 860G .96, 960G 1", tx: "2L -.1, 110L -.1, 310G -.15, 530L -.15, 635O -.2, 730G -.2, 860G -.1, 1078L -.1, 1079L 0", ty: "2L -.1, 110O .25, 310G -.15, 530L -.15, 635O -1.3, 730G -1.3, 860G -.06, 960G -.1, 1078L -.1, 1079L 0" },
    phut: { o: "14 14", up: "dau", r: "100O -22, 600S 366, 780G 360" },
    gio: { o: "14 14", up: "dau", r: "100G -35, 600S 4, 780G 0" },
    than: lanThan(540),
  }, { tron: true }),
  ve: bongTron({ phu: (c) => khoet(kim("gio", "M14 14L15.6191 14.665") + kim("phut", "M14 14V12.25"), mang("dau", DIA, c), "t") }),
};
