import { spec, net, mang, khoet } from "./_dung.mjs";
const MAT = "M12 21.6667C17.3388 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6613 17.3388 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z";
const PHUT = "M12 6.3333V12", GIO = "M12 12L16.3333 15", kim = (c) => net("gio", GIO, c) + net("phut", PHUT, c);
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
export default {
  y: "Kim phút lùi lại rồi quét trọn một vòng, vừa qua số 12 thì kim giờ nhích từ 3 giờ sang 4 giờ, vỏ đồng hồ giật nhẹ theo tiếng tích",
  spec: spec(1000, {
    root: { o: "12 12", s: "150O .95, 620G .95, 730O 1.03, 900G 1", ty: "620G 0, 720O .6667, 900G 0" },
    phut: { o: "12 12", r: "150O -30, 690S 368, 870G 360" },
    gio: { o: "12 12", r: "150O -30, 620G -30, 730O 7, 900G 0" },
  }),
  ve: {
    outline: net("vo", MAT) + kim(2),
    "outline-duo": mang("vo", MAT, 2, 'opacity=".3"') + net("vo", MAT) + kim(1),
    fill: khoet(denNet("gio", GIO) + denNet("phut", PHUT), mang("vo", "M12,1.3333C6.1187,1.3333,1.3333,6.1187,1.3333,12s4.7853,10.6667,10.6667,10.6667,10.6667-4.7853,10.6667-10.6667S17.8813,1.3333,12,1.3333Z")),
    "fill-duo": mang("vo", "M1.3333 12C1.3333 6.1091 6.1091 1.3333 12 1.3333C17.8909 1.3333 22.6667 6.1091 22.6667 12C22.6667 17.8909 17.8909 22.6667 12 22.6667C6.1091 22.6667 1.3333 17.8909 1.3333 12Z", 2, 'opacity=".4"') + kim(1),
  },
};
