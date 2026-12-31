import { spec } from "./_td.mjs";
import goc, { hoiDap } from "../ky/help-chat.mjs";
const DUR = 1000;
export default {
  y: "Dấu hỏi ngả ra sau rồi nghiêng hẳn đầu sang phải thắc mắc, cả bong bóng hỏi nghiêng lăn theo, bong bóng sau thụp xuống lấy đà rồi nhảy vọt lên khỏi vai nó gật gù trả lời, dấu hỏi bật thẳng dậy, chấm nảy một cái như vỡ lẽ, bong bóng sau rơi xuống nhún chỗ cũ",
  spec: spec(DUR, hoiDap(DUR, {
    hoi: { r: "125S -9, 340O 17, 565L 17, 695S -7, 815S 2.5, 920S 0", ty: "575L 0, 665O -.9, 760F .15, 840S 0" },
    cham: { tx: "125S .4, 340O -.7, 565L -.7, 695S .2, 820S 0", ty: "575L 0, 670O -.75, 753F .15, 835S 0" },
    truoc: { o: "10 11", r: "125S -5, 350O 13, 565L 13, 715S -6, 845S 1.6, 950S 0", tx: "125S .5, 350O -1.3, 565L -1.3, 715S .5, 860S 0" },
    sau: { o: "19 20", tx: "155L 0, 285S -.6, 490O 3, 595L 3, 780G 0", ty: "155L 0, 285S 2, 490O -6.6, 605L -6.3, 780G 1, 910S 0", r: "155L 0, 285S -6, 485O 15, 575S -7, 680S 6, 810S -2, 920S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
