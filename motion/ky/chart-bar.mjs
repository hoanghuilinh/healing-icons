import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TRUC = "m2.75,2.75v10c0,1.105.895,2,2,2h10.5", TRUCF = "m15.25,15.5H4.75c-1.5166,0-2.75-1.2334-2.75-2.75V2.75c0-.4141.3359-.75.75-.75s.75.3359.75.75v10c0,.6895.5605,1.25,1.25,1.25h10.5c.4141,0,.75.3359.75.75s-.3359.75-.75.75Z";
// Mỗi cột = đầu cột (thân kéo dài xuống, che phần dưới đáy) + đáy. Chỉ đầu cột đi lên xuống nên nét và góc bo không đổi.
const THAP = "M5.75 24V8.25a1 1 0 0 1 1-1h3V24", CAO = "M9.75 24V4.75a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V24", DAY = "M5.75 11.75H13.75", CHE = "M-40 11.75H58V58H-40z";
const THAPF = "M5.5 24V8a1 1 0 0 1 1-1H8a1 1 0 0 1 1 1V24Z", CAOF = "M10.5 24V4.5a1 1 0 0 1 1-1H13a1 1 0 0 1 1 1V24Z";
const goc = (x) => `M${x - 0.6} 11H${x}a1 1 0 0 0 1 1h1.5a1 1 0 0 0 1-1h.6V13H${x - 0.6}Z`, CHEF = "M-40 12H58V58H-40Z" + goc(5.5) + goc(10.5);
const cot = (c) => net("cao", CAO, c) + net("thap", THAP, c);
export default {
  y: "Hai cột cùng bị ấn xuống sát trục làm trục lún theo, rồi cột thấp vọt lên trước, cột cao vọt lên sau, vươn quá chiều cao một chút và cùng đứng yên",
  spec: spec(880, {
    day: { o: "9 11.75", ty: "190S 1, 240L 1, 420O 0" },
    thap: { o: "7.25 11.75", ty: "190S 2.6, 205L 2.6, 420O -1.15, 700G 0" },
    cao: { o: "12.25 11.75", ty: "190S 4.6, 230L 4.6, 470O -1.4, 750G 0" },
    truc: { o: "9 14.75", ty: "90G 0, 200S .75, 240L .75, 420O -.15, 600G 0" },
  }),
  ve: {
    outline: khoet(den("day", CHE), cot(2)) + net("day", DAY, 2) + net("truc", TRUC),
    "outline-duo": khoet(den("day", CHE), mang("cao", CAO + "Z", 2, 'opacity=".3"') + mang("thap", THAP + "Z", 2, 'opacity=".3"') + cot(1)) + net("day", DAY) + net("truc", TRUC),
    fill: mang("truc", TRUCF) + khoet(den("day", CHEF), mang("cao", CAOF, 2) + mang("thap", THAPF, 2)),
    "fill-duo": mang("truc", TRUCF, 2, 'opacity=".4"') + khoet(den("day", CHEF), mang("cao", CAOF) + mang("thap", THAPF)),
  },
};
