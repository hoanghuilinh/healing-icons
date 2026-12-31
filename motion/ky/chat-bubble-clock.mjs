import { spec, mang, khoet, den } from "./_dung.mjs";
import { batThan, bongBong, TRON } from "./chat-bubble-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như calendar-clock. Mép phải dấu chạm 24: giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích bong bóng bật ngửa quanh đỉnh đuôi rồi rơi về",
  spec: spec(1050, {
    dau: { o: "18.6667 17.3333", s: "110O .9, 310G 1.02, 540L 1.02, 655O 1.07, 700G 1.07, 830G .98, 930G 1", tx: "110O -.1333, 310G -.2667, 540L -.2933, 655O -.48, 700G -.48, 830G -.1333, 1044L -.1333, 1049L 0", ty: "110O .5333, 310G .2667, 540L .2667, 655O -.6667, 700G -.6667, 830G .1333, 930G 0" },
    phut: { o: "18.6667 17.3333", up: "dau", r: "110O -22, 610S 366, 790G 360" },
    gio: { o: "18.6667 17.3333", up: "dau", r: "110G -35, 610S 4, 790G 0" },
    than: batThan(565),
  }, { tron: true }),
  ve: bongBong({
    ...TRON,
    ho: den("dau", "M18.6667 10a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"),
    phu: (c) => khoet(kim("gio", "M18.6667 17.3333L20.8255 18.22") + kim("phut", "M18.6667 17.3333V15"), mang("dau", "M18.6667 12a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", c), "t"),
  }),
};
