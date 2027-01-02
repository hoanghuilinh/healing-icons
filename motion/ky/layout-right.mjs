import { spec } from "./_dung.mjs";
import { veHopVach } from "./layout-bottom.mjs";
/** Hộp có vạch đứng bên phải: gay là mốc của vạch quanh chân vạch, hop là mốc của cả hộp. */
export const giuGay = (dur, { gay, hop }) => ({ spec: spec(dur, { hop: { o: "12 12", ...hop }, gay: { o: "17.6667 16.3333", up: "hop", ...gay } }), ve: veHopVach((v) => v("gay", "M17.6667 16.3333V7.6667")) });
export default {
  y: "Giữ thăng bằng cây gậy: vạch chới với ngả đầu sang trái, chân gậy cuống cuồng chạy đuổi theo sang trái, chạy lố nên đầu lại đổ sang phải, chân quay lại đuổi, đầu gậy cộc vào vách phải xô hộp giật đi, nhờ vậy chân vừa kịp về dưới đầu và đứng thẳng",
  ...giuGay(890, {
    gay: { tx: "135S .7, 355G -7.2, 365L -7.2, 530F -1.15, 615O .3, 755S 0", r: "135S -8, 205S -19, 365S 13, 465S 19, 530L 17.5, 620O 3, 710S -4, 825S 0" },
    hop: { tx: "530L 0, 590O 1.15, 655L 1, 795S 0" },
  }),
};
