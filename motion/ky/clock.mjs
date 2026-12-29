import { spec, net, mang, khoet } from "./_dung.mjs";
const MAT = "M9 16.25C13.0041 16.25 16.25 13.0041 16.25 9C16.25 4.99594 13.0041 1.75 9 1.75C4.99594 1.75 1.75 4.99594 1.75 9C1.75 13.0041 4.99594 16.25 9 16.25Z";
const PHUT = "M9 4.75V9", GIO = "M9 9L12.25 11.25", kim = (c) => net("gio", GIO, c) + net("phut", PHUT, c);
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
export default {
  y: "Kim phút lùi lại rồi quét trọn một vòng, vừa qua số 12 thì kim giờ nhích từ 3 giờ sang 4 giờ, vỏ đồng hồ giật nhẹ theo tiếng tích",
  spec: spec(1000, {
    root: { o: "9 9", s: "150O .95, 620G .95, 730O 1.03, 900G 1", ty: "620G 0, 720O .5, 900G 0" },
    phut: { o: "9 9", r: "150O -30, 690S 368, 870G 360" },
    gio: { o: "9 9", r: "150O -30, 620G -30, 730O 7, 900G 0" },
  }),
  ve: {
    outline: net("vo", MAT) + kim(2),
    "outline-duo": mang("vo", MAT, 2, 'opacity=".3"') + net("vo", MAT) + kim(1),
    fill: khoet(denNet("gio", GIO) + denNet("phut", PHUT), mang("vo", "M9,1C4.589,1,1,4.589,1,9s3.589,8,8,8,8-3.589,8-8S13.411,1,9,1Z")),
    "fill-duo": mang("vo", "M1 9C1 4.58179 4.58179 1 9 1C13.4182 1 17 4.58179 17 9C17 13.4182 13.4182 17 9 17C4.58179 17 1 13.4182 1 9Z", 2, 'opacity=".4"') + kim(1),
  },
};
