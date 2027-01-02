import { dui, hutBui } from "../ky/position-right.mjs";
export default {
  y: "Hút bụi: tấm bên phải phồng má thở ra, rồi há miệng hút một hơi thật mạnh, cả đám chấm ùa sang phải dồn cứng vào miệng, tấm nghẹn bị dúi văng ra ngoài mép phải kéo theo cả đám, rồi thở phào trôi về, nhả chấm về hàng",
  ...hutBui(1080, {
    tam: `135S -1, 175L -1, 300S 0, ${dui(425, 550, 0, 5.9)}, 595L 5.9, 810S -.6, 950S 0`,
    mep: `${dui(425, 550, 0, 0.8)}, 595L .8, 780S -.3, 910S 0`, mieng: "135S 7, 175L 7, 290S -18, 445L -18, 545S 5, 595L 5, 770S 0",
    cham: [`220L 0, 412S 1, ${dui(425, 550, 1, 6.6)}, 570L 7.6, 800S -.5, 970S 0`, `220L 0, 418S 2.6, ${dui(425, 550, 2.6, 6.6)}, 563L 9.2, 795S -.6, 970S 0`, `225L 0, 423S 4.2, ${dui(425, 550, 4.2, 6.6)}, 556L 10.8, 790S -.7, 980S 0`, `220L 0, 415S 4.6, ${dui(425, 550, 4.6, 6.6)}, 560L 11.2, 800S -.6, 980S 0`, `215L 0, 418S 10.1, ${dui(425, 550, 10.1, 5.3)}, 560L 15.4, 800S -.8, 980S 0`],
  }),
};
