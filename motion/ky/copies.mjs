import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Hai gáy hồ sơ nhô sau ngăn trước. Ở Fill Duo mỗi gáy là cả tấm bìa nằm sau, lệch ngang thì lộ dải bìa bên hông ngăn.
const HOP = "M19 11H5a1.3333 1.3333 0 0 0-1.3333 1.3333V19a1.3333 1.3333 0 0 0 1.3333 1.3333H19a1.3333 1.3333 0 0 0 1.3333-1.3333V12.3333a1.3333 1.3333 0 0 0-1.3333-1.3333Z", HOPT = "M19 10H5A2.3333 2.3333 0 0 0 2.6667 12.3333V19A2.3333 2.3333 0 0 0 5 21.3333H19A2.3333 2.3333 0 0 0 21.3333 19V12.3333A2.3333 2.3333 0 0 0 19 10Z";
const GIUA = "M4.3333 8.3333a1.3333 1.3333 0 0 1 1.3333-1.3333H18.3333a1.3333 1.3333 0 0 1 1.3333 1.3333", SAU = "M5 4.3333a1.3333 1.3333 0 0 1 1.3333-1.3333H17.6667a1.3333 1.3333 0 0 1 1.3333 1.3333";
const BIA = (x, y) => `M${24 - x - 2.3333} ${y}H${x + 2.3333}A2.3333 2.3333 0 0 0 ${x} ${y + 2.3333}V18a2 2 0 0 0 2 2H${22 - x}a2 2 0 0 0 2-2V${y + 2.3333}A2.3333 2.3333 0 0 0 ${24 - x - 2.3333} ${y}Z`, GIUAD = BIA(3.3333, 6), SAUD = BIA(4, 2);
const gay = (c) => net("sau", SAU, c) + net("giua", GIUA, c);
export default {
  y: "Dỗ hồ sơ cho bằng mép: ngăn trước giật sang phải, hai gáy sau ì lại nên lệch thành bậc thang, rồi cả chồng nhấc lên dỗ hai cái, cái đầu gáy giữa khớp vào, cái sau gáy trong cùng khớp nốt",
  spec: spec(1000, {
    hop: { o: "12 21.3333", tx: "100O -.8, 250O 2.2, 430L 2.2, 620G 0", ty: "250L 0, 340O -1.2, 420F 1.6, 500O -1.2, 590F 1.8, 700O 0", sy: "410L 1, 440O .92, 510G 1, 580L 1, 615O .9, 740G 1" },
    giua: { o: "12 12", tx: "100O -.8, 130L -.8, 290O -1.4, 420L -1.4, 480O 1.5, 620G 0", ty: "120L 0, 250O -.3, 340O -1.5, 420F 1.3, 500O -1.6, 590F 1.4, 700O -.3, 850G 0" },
    sau: { o: "12 12", tx: "100O -.8, 170L -.8, 330O -3.2, 590L -3.2, 660O .5, 800G 0", ty: "150L 0, 260O -.5, 340O -1.85, 420F .7, 500O -1.9, 590F .9, 710O -.7, 880G 0" },
  }, { tron: true }),
  ve: {
    outline: gay(2) + net("hop", HOP),
    "outline-duo": mang("hop", HOP, 2, 'opacity=".3"') + gay(1) + net("hop", HOP),
    fill: gay(2) + mang("hop", HOPT),
    "fill-duo": khoet(den("giua", GIUAD) + den("hop", HOPT), mang("sau", SAUD, 2, 'opacity=".2"'), "s") + khoet(den("hop", HOPT), mang("giua", GIUAD, 2, 'opacity=".4"'), "g") + mang("hop", HOPT),
  },
};
