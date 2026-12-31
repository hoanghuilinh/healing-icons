import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TRUC = "m3.6667,3.6667v13.3333c0,1.4733 1.1933,2.6667,2.6667,2.6667h14", TRUCF = "m20.3333,20.6667H6.3333c-2.0221,0-3.6667-1.6445-3.6667-3.6667V3.6667c0-.5521.4479-1 1-1s1 .4479 1 1v13.3333c0,.9193.7473,1.6667,1.6667,1.6667h14c.5521,0,1 .4479 1 1s-.4479 1-1 1Z";
// Mỗi cột = đầu cột (thân kéo dài xuống, che phần dưới đáy) + đáy. Chỉ đầu cột đi lên xuống nên nét và góc bo không đổi.
const THAP = "M7.6667 32V11a1.3333 1.3333 0 0 1 1.3333-1.3333h4V32", CAO = "M13 32V6.3333a1.3333 1.3333 0 0 1 1.3333-1.3333h2.6667a1.3333 1.3333 0 0 1 1.3333 1.3333V32", DAY = "M7.6667 15.6667H18.3333", CHE = "M-53.3333 15.6667H77.3333V77.3333H-53.3333z";
const THAPF = "M7.3333 32V10.6667a1.3333 1.3333 0 0 1 1.3333-1.3333H10.6667a1.3333 1.3333 0 0 1 1.3333 1.3333V32Z", CAOF = "M14 32V6a1.3333 1.3333 0 0 1 1.3333-1.3333H17.3333a1.3333 1.3333 0 0 1 1.3333 1.3333V32Z";
const goc = (x) => `M${x - 0.8} 14.6667H${x}a1.3333 1.3333 0 0 0 1.3333 1.3333h2a1.3333 1.3333 0 0 0 1.3333-1.3333h.8V17.3333H${x - 0.8}Z`, CHEF = "M-53.3333 16H77.3333V77.3333H-53.3333Z" + goc(7.3333) + goc(14);
const cot = (c) => net("cao", CAO, c) + net("thap", THAP, c);
export default {
  y: "Hai cột cùng bị ấn xuống sát trục làm trục lún theo, rồi cột thấp vọt lên trước, cột cao vọt lên sau, vươn quá chiều cao một chút và cùng đứng yên",
  spec: spec(880, {
    day: { o: "12 15.6667", ty: "190S 1.3333, 240L 1.3333, 420O 0" },
    thap: { o: "9.6667 15.6667", ty: "190S 3.4667, 205L 3.4667, 420O -1.5333, 700G 0" },
    cao: { o: "16.3333 15.6667", ty: "190S 6.1333, 230L 6.1333, 470O -1.8667, 750G 0" },
    truc: { o: "12 19.6667", ty: "90G 0, 200S 1, 240L 1, 420O -.2, 600G 0" },
  }),
  ve: {
    outline: khoet(den("day", CHE), cot(2)) + net("day", DAY, 2) + net("truc", TRUC),
    "outline-duo": khoet(den("day", CHE), mang("cao", CAO + "Z", 2, 'opacity=".3"') + mang("thap", THAP + "Z", 2, 'opacity=".3"') + cot(1)) + net("day", DAY) + net("truc", TRUC),
    fill: mang("truc", TRUCF) + khoet(den("day", CHEF), mang("cao", CAOF, 2) + mang("thap", THAPF, 2)),
    "fill-duo": mang("truc", TRUCF, 2, 'opacity=".4"') + khoet(den("day", CHEF), mang("cao", CAOF) + mang("thap", THAPF)),
  },
};
