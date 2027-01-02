import { spec } from "./_dung.mjs";
import { veHopVach } from "./layout-bottom.mjs";
/** Hộp có vạch đứng bên phải: gay là mốc của vạch quanh chân vạch, hop là mốc của cả hộp. */
export const giuGay = (dur, { gay, hop }) => ({ spec: spec(dur, { hop: { o: "12 12", ...hop }, gay: { o: "17.6667 16.3333", up: "hop", ...gay } }), ve: veHopVach((v) => v("gay", "M17.6667 16.3333V7.6667")) });
export default {
  y: "Giữ thăng bằng cây gậy: vạch chới với ngả đầu sang trái, chân gậy cuống cuồng chạy đuổi theo sang trái, chạy lố nên đầu lại đổ sang phải, chân quay lại đuổi, đầu gậy cộc vào vách phải xô hộp giật đi, nhờ vậy chân vừa kịp về dưới đầu và đứng thẳng",
  ...giuGay(920, {
    gay: { tx: "135S .7, 355G -7.2, 395L -7.2, 565F -1.15, 650O .3, 790S 0", r: "135S -8, 205S -19, 375S 17, 480S 19, 565L 17.5, 655O 3, 745S -4, 860S 0" },
    hop: { tx: "565L 0, 625O 1.15, 690L 1, 830S 0" },
  }),
};
