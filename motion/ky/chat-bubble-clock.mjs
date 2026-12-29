import { spec, mang, khoet, den } from "./_dung.mjs";
import { batThan, bongBong, TRON } from "./chat-bubble-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như calendar-clock. Mép phải dấu chạm 18: giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích bong bóng bật ngửa quanh đỉnh đuôi rồi rơi về",
  spec: spec(1000, {
    dau: { o: "14 13", s: "110O .9, 310G 1.02, 540L 1.02, 655O 1.09, 700G 1.09, 830G .98, 930G 1", tx: "110O -.1, 310G -.2, 540L -.2, 655O -.45, 700G -.45, 830G -.1, 994L -.1, 999L 0", ty: "110O .4, 310G .2, 540L .2, 655O -.6, 700G -.6, 830G .1, 930G 0" },
    phut: { o: "14 13", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "14 13", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    than: batThan(520),
  }, { tron: true }),
  ve: bongBong({
    ...TRON,
    ho: den("dau", "M14 7.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"),
    phu: (c) => khoet(kim("gio", "M14 13L15.6191 13.665") + kim("phut", "M14 13V11.25"), mang("dau", "M14 9a4 4 0 1 0 0 8a4 4 0 1 0 0-8", c), "t"),
  }),
};
