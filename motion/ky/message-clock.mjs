import { spec, mang, khoet } from "./_dung.mjs";
import { lacThan, bongBong, TRON } from "./message-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như chat-bubble-clock. Mép phải dấu chạm 18: giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên chạm bong bóng, bong bóng lắc quanh mũi đuôi rồi đứng yên",
  spec: spec(1100, {
    dau: { o: "14 13", s: "110O .9, 310G 1.02, 540L 1.02, 655O 1.04, 700G 1.04, 830G .98, 930G 1", tx: "110O -.1, 310G -.2, 540L -.22, 655O -.27, 700G -.27, 830G -.1, 1094L -.1, 1099L 0", ty: "110O .4, 310G .2, 540L .2, 655O -.75, 700G -.75, 830G .1, 930G 0" },
    phut: { o: "14 13", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "14 13", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    than: lacThan(545),
  }, { tron: true }),
  ve: bongBong({
    ...TRON,
    phu: (c) => khoet(kim("gio", "M14 13L15.6191 13.665") + kim("phut", "M14 13V11.25"), mang("dau", "M14 9a4 4 0 1 0 0 8a4 4 0 1 0 0-8", c), "t"),
  }),
};
