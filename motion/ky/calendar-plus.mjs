import { spec, net, mang, khoet } from "./_dung.mjs";
const KHUNG = "M21 9v-2a2.6667 2.6667 0 0 0-2.6667-2.6667h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v11.3333a2.6667 2.6667 0 0 0 2.6667 2.6667h9.6432M3 9h18", V1 = "M7.6667 4.3333v-2.6667", V2 = "M16.3333 4.3333v-2.6667";
const KHOI = "m18.3333,3.3333H5.6667c-2.0221,0-3.6667,1.6445-3.6667,3.6667v11.3333c0,2.0221,1.6445,3.6667,3.6667,3.6667h9.6432c.5521,0,1-.4479 1-1s-.4479-1-1-1h-9.6432c-.9193,0-1.6667-.7473-1.6667-1.6667v-8.3333h17c.5521,0,1-.4479 1-1v-2c0-2.0221-1.6445-3.6667-3.6667-3.6667Z", K1 = "M6.6667 1.6667a1 1 0 0 1 2 0v2.6667a1 1 0 0 1-2 0z", K2 = "M15.3333 1.6667a1 1 0 0 1 2 0v2.6667a1 1 0 0 1-2 0z";
const TO = "m16.6667,20.3333v-.3333h-.3333c-1.6536,0-3-1.3457-3-3s1.3464-3,3-3h.3333v-.3333c0-1.6543,1.3464-3,3-3 .9471,0,1.7831.4499,2.3333 1.138v-4.4713H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h11.508c-.3203-.4772-.508-1.0501-.508-1.6667Z";
const DAUD = "M5.6667 3.3333h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667V8.6667h-20V7A3.6667 3.6667 0 0 1 5.6667 3.3333", D1 = "M6.6667 6.6667V1.6667a1 1 0 0 1 2 0V6.6667z", D2 = "M15.3333 6.6667V1.6667a1 1 0 0 1 2 0V6.6667z";
const NGANG = "M23 17h-6.6667", DOC = "M19.6667 13.6667v6.6667", cong = (c) => net("dau", DOC, c) + net("dau", NGANG, c);
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" d="${d}"/>`;
const DAU = { o: "19.6667 17", deu: 90, r: "130G -28, 410G 97, 560G 88, 700G 90", tx: "130G 0, 320O -1.3333, 400L -1.3333, 560G -.2, 720G 0", ty: "130G 0, 320O -1.4667, 400L -1.4667, 560G 0" };
// Dấu cộng quay 90 độ là trùng hình cũ (deu), nên dừng ở 90.
export default {
  y: "Dấu cộng thu lại xoay ngược rồi bật to xoay một phần tư vòng, đẩy tờ lịch ngả sang bên, hai vòng treo lắc trễ theo sau",
  spec: spec(840, {
    than: { o: "12 22", tx: "210L 0, 390O -.5333, 560G .2, 740G 0", r: "210L 0, 390O -5, 560G 1, 740G 0" },
    v1: { o: "7.6667 4.3333", up: "than", r: "250L 0, 420O 18, 590G -9, 760G 0" },
    v2: { o: "16.3333 4.3333", up: "than", r: "220L 0, 390O 18, 560G -9, 730G 0" },
    dau: { ...DAU, s: "130O .85, 390O 1.16, 560G .97, 700G 1" },
    // Khoảng hở (Fill Duo) đi cùng dấu nhưng nở ít hơn, để không ăn lên sát vạch tiêu đề làm tờ lịch còn một sợi mỏng.
    ho: { ...DAU, s: "130O .85, 390O .97, 560G .97, 700G 1" },
  }, { tron: true }),
  ve: {
    outline: net("v1", V1) + net("v2", V2) + net("than", KHUNG) + cong(2),
    "outline-duo": mang("than", "M3 7a2.6667 2.6667 0 0 1 2.6667-2.6667h12.6667a2.6667 2.6667 0 0 1 2.6667 2.6667v2H3z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("than", KHUNG) + cong(1),
    fill: mang("v1", K1) + mang("v2", K2) + mang("than", KHOI) + cong(2),
    "fill-duo": khoet(denNet("ho", DOC) + denNet("ho", NGANG), mang("than", TO, 2, 'opacity=".4"'), "p") + mang("than", DAUD) + mang("v1", D1) + mang("v2", D2) + cong(1),
  },
};
