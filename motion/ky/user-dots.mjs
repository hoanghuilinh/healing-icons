import { spec, den } from "./_dung.mjs";
import { nguoi } from "./user-alert.mjs";
import { baCham } from "./folder-dots.mjs";
// LO: khoảng hở của hình gốc. Một bản nằm yên theo vai, một bản nhô lên khi chấm đầu nhảy, nên trần khe luôn phẳng, không bị khoét thành từng múi quanh mỗi chấm.
const C = baCham(17.3333, 20), DUR = 900, T = 185, LO = "M26.6667 16.6667H13.3333A3.3333 3.3333 0 0 0 13.3333 23.3333H26.6667z", LO2 = "M26.6667 16.9333H13.8667A3.3333 3.3333 0 0 0 10.5333 20.2667V21.3333L12 22.9333H26.6667z";
export default {
  y: "Ba chấm nhún xuống rồi nhảy lần lượt như làn sóng, sóng chui qua dưới vai nâng người bồng bềnh ngả sang bên này rồi đổ sang bên kia, đầu trôi theo sau",
  spec: spec(DUR, {
    ...C.bp(DUR, { cao: [2.6667, 2.6667, 4.2667], tx: [0, 0.2, 1] }),
    than: { o: "12 22.6667", ty: `${T}L 0, 335O -1.1333, 400L -1.1333, 560F .2, 700G 0`, r: `${T}L 0, 335O -6, 380L -6, 585S 4.5, 735S -1, 840S 0`, tx: `${T}L 0, 335O -.4, 380L -.4, 585S .2667, 735G 0` },
    vai: { o: "12 22.6667", up: "than" },
    lo: { o: "17.3333 20", up: "than", tx: "115L 0, 200O -.5333, 320L -.5333, 480G 0", ty: "115L 0, 200O -1.7333, 320L -1.7333, 480G 0" },
    mat: { o: "12 6", up: "than", tx: `${T}L 0, 300O .4667, 430S -.5333, 600S .8, 750S -.1333, 870S 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M18.1735 15.7777C16.6535 14.0801 14.4608 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C6.6612 21.0059 7.8899 21.2949 9.2759 21.4763", ho: den("vai", LO) + den("lo", LO2) + den("c3", "M21.3333 17.4667a2.5333 2.5333 0 1 0 0 5.0667a2.5333 2.5333 0 1 0 0-5.0667") }, C.ve),
};
