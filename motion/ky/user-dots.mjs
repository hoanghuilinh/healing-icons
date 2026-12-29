import { spec, den } from "./_dung.mjs";
import { nguoi } from "./user-alert.mjs";
import { baCham } from "./folder-dots.mjs";
// LO: khoảng hở của hình gốc. Một bản nằm yên theo vai, một bản nhô lên khi chấm đầu nhảy, nên trần khe luôn phẳng, không bị khoét thành từng múi quanh mỗi chấm.
const C = baCham(13, 15), DUR = 900, T = 185, LO = "M20 12.5H10A2.5 2.5 0 0 0 10 17.5H20z", LO2 = "M20 12.7H10.4A2.5 2.5 0 0 0 7.9 15.2V16L9 17.2H20z";
export default {
  y: "Ba chấm nhún xuống rồi nhảy lần lượt như làn sóng, sóng chui qua dưới vai nâng người bồng bềnh ngả sang bên này rồi đổ sang bên kia, đầu trôi theo sau",
  spec: spec(DUR, {
    ...C.bp(DUR, { cao: [2, 2, 3.2], tx: [0, 0.15, 0.75] }),
    than: { o: "9 17", ty: `${T}L 0, 335O -.85, 400L -.85, 560F .15, 700G 0`, r: `${T}L 0, 335O -6, 380L -6, 585S 4.5, 735S -1, 840S 0`, tx: `${T}L 0, 335O -.3, 380L -.3, 585S .2, 735G 0` },
    vai: { o: "9 17", up: "than" },
    lo: { o: "13 15", up: "than", tx: "115L 0, 200O -.4, 320L -.4, 480G 0", ty: "115L 0, 200O -1.3, 320L -1.3, 480G 0" },
    mat: { o: "9 4.5", up: "than", tx: `${T}L 0, 300O .35, 430S -.4, 600S .6, 750S -.1, 870S 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M13.6301 11.8333C12.4901 10.5601 10.8456 9.75049 8.99999 9.75049C6.44899 9.75049 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C4.99589 15.7544 5.91739 15.9712 6.95689 16.1072", ho: den("vai", LO) + den("lo", LO2) + den("c3", "M16 13.1a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8") }, C.ve),
};
