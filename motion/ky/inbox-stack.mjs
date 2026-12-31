import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Khay như inbox.mjs nhưng cao hơn 1,3333: miệng võng "mieng" nằm trong thân "khay".
const KHAY = "M8.3333 11.6667H2.3827a2.6667 2.6667 0 0 0-.0493.5053v4.1613a2.6667 2.6667 0 0 0 2.6667 2.6667h14a2.6667 2.6667 0 0 0 2.6667-2.6667v-4.1613a2.6667 2.6667 0 0 0-.0493-.5053H15.6667", NEN = "M2.3333 11.6667h19.3333v4.6667a2.6667 2.6667 0 0 1-2.6667 2.6667H5a2.6667 2.6667 0 0 1-2.6667-2.6667z", MIENG = "M8.3333 4v9a1.3333 1.3333 0 0 0 1.3333 1.3333h4.6667a1.3333 1.3333 0 0 0 1.3333-1.3333V4";
const KHOI = "M2.3827 10.6667H21.6173a1 1 0 0 1 .9813.8107a3.7333 3.7333 0 0 1 .068.6947v4.1613A3.6667 3.6667 0 0 1 19 20H5A3.6667 3.6667 0 0 1 1.3333 16.3333v-4.1613a3.7333 3.7333 0 0 1 .068-.6947a1 1 0 0 1 .9813-.8107Z";
const LO = den("khay", "M8.3333 10.6667a1 1 0 0 1 1 1v.2H14.6667v-.2a1 1 0 0 1 1-1V9H8.3333Z") + den("mieng", "M9.3333 9V13a.3333.3333 0 0 0 .3333.3333H14.3333a.3333.3333 0 0 0 .3333-.3333V9Z");
const T1 = "M5 7.6667H19", T2 = "M7.6667 3.6667H16.3333";
const khayNet = khoet(den("khay", "M-26.6667-26.6667h77.3333V11.4667h-77.3333z"), net("mieng", MIENG), "m") + net("khay", KHAY), khayTo = khoet(LO, mang("khay", KHOI), "k");
export default {
  y: "Hai tờ giấy nhấc lên chao nghiêng ngược nhau, tờ dưới rơi phẳng xuống khay làm khay nhún, tờ trên rơi theo đè lên, cả chồng nén sát lún sâu cùng khay rồi bật trở lên tách ra về chỗ",
  spec: spec(900, {
    t1: { o: "12 7.6667", ty: "160S -.9, 190L -.9, 310F 1.2, 350O 2, 410L 2, 505O 5, 540L 5, 675G -.6, 830G 0", r: "160S -5, 190L -5, 310F 0, 675L 0, 700G -1.5, 830G 0" },
    t2: { o: "12 3.6667", ty: "175S -1.4, 235L -1.4, 410F 3.2, 505O 6.2, 540L 6.2, 690G -1, 850G 0", r: "175S 9, 235L 9, 410F 0, 675L 0, 720G -3, 850G 0" },
    khay: { o: "12 20", ty: "300L 0, 350O .55, 410L .55, 505O 2.6, 540L 2.6, 670G -.6, 820G 0", sy: "300L 1, 350O .96, 410L .97, 505O .86, 540L .86, 670G 1.04, 820G 1", sx: "410L 1, 505O 1.03, 540L 1.03, 670G .99, 820G 1" },
    mieng: { o: "12 13.3333", up: "khay", ty: "300L 0, 355O .6, 410L .5, 510O 1.3, 545L 1.3, 660G -.8, 830G 0" },
  }, { tron: true }),
  ve: {
    outline: net("t1", T1, 2) + net("t2", T2, 2) + khayNet,
    "outline-duo": khoet(den("mieng", MIENG + "z"), mang("khay", NEN, 2, 'opacity=".3"'), "n") + net("t1", T1) + net("t2", T2) + khayNet,
    fill: net("t1", T1, 2) + net("t2", T2, 2) + khayTo,
    "fill-duo": mo(0.4, net("t1", T1, 2)) + mo(0.2, net("t2", T2, 2)) + khayTo,
  },
};
