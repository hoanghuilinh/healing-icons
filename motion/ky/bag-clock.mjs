import { spec, mang, khoet } from "./_dung.mjs";
import { tuiXach, duTui } from "./bag-user.mjs";
import { TRON } from "./bag-check.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như message-clock và box-2-clock. Dấu chạm mép 18: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, đúng lúc điểm giờ thì mặt đồng hồ giật lên hích túi văng quanh tay cầm, quai chùng lại rồi túi rơi về kéo quai căng",
  spec: spec(1140, {
    dau: { o: "14 14", s: "110O .88, 310G .93, 595L .93, 690O .98, 750G .98, 900G .98, 1010G 1", tx: "2L -.12, 595L -.12, 690O -.4, 750G -.4, 900G -.12, 1137L -.12, 1139L 0", ty: "2L -.12, 110O .3, 310G -.1, 595L -.1, 690O -.55, 750G -.55, 900G -.12, 1137L -.12, 1139L 0" },
    phut: { o: "14 14", up: "dau", r: "110O -22, 610S 366, 780G 360" },
    gio: { o: "14 14", up: "dau", r: "110G -35, 610S 4, 780G 0" },
    ...duTui(645, { dai: 130, giu: 30, ve: 170, cong: "S" }),
  }, { tron: true }),
  ve: tuiXach(TRON, (c) => khoet(kim("gio", "M14 14L15.6191 14.665") + kim("phut", "M14 14V12.25"), mang("dau", "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", c), "t")),
};
