import { spec, mang, khoet } from "./_dung.mjs";
import { tuiXach, duTui } from "./bag-user.mjs";
import { TRON } from "./bag-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như message-clock và box-2-clock. Dấu chạm mép 24: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích túi văng quanh tay cầm, quai chùng lại rồi túi rơi về kéo quai căng",
  spec: spec(1140, {
    dau: { o: "18.6667 18.6667", s: "110O .88, 310G .93, 595L .93, 690O .98, 750G .98, 900G .98, 1010G 1", tx: "2L -.16, 595L -.16, 690O -.5333, 750G -.5333, 900G -.16, 1137L -.16, 1139L 0", ty: "2L -.16, 110O .4, 310G -.1333, 595L -.1333, 690O -.7333, 750G -.7333, 900G -.16, 1137L -.16, 1139L 0" },
    phut: { o: "18.6667 18.6667", up: "dau", r: "110O -22, 610S 366, 780G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "110G -35, 610S 4, 780G 0" },
    ...duTui(645, { dai: 130, giu: 30, ve: 170, cong: "S" }),
  }, { tron: true }),
  ve: tuiXach(TRON, (c) => khoet(kim("gio", "M18.6667 18.6667L20.8255 19.5533") + kim("phut", "M18.6667 18.6667V16.3333"), mang("dau", "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", c), "t")),
};
