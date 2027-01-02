import { spec } from "./_td.mjs";
import goc from "../ky/phone.mjs";
import { roi } from "./_vien.mjs";
const dan = (a, b) => roi(505, 684, a, b);
export default {
  y: "Ống nghe reo rung bần bật trên giá, được nhấc vung lên góc trên phải xoay dựng đứng áp vào tai, gật gù nghe một câu, rồi dằn mạnh xuống giá nảy lên một cái",
  spec: spec(980, {
    root: { o: "12 12", r: `50S -7, 105S 8, 160S -9, 215S 4, 400G 49, 455S 43, 505S 47, ${dan(47, -2)}, 745O 4, 850G 0`, tx: `50S .3, 215S .3, 400G 4.6, 505S 4.8, ${dan(4.8, -.4)}, 745O .9, 850G 0`, ty: `50S -.3, 215S -.3, 400G -2.3, 505S -2.3, ${dan(-2.3, .4)}, 745O -.9, 850G 0` },
  }),
  ve: goc.ve,
};
