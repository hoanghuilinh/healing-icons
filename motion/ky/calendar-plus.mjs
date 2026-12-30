import { spec, net, mang, khoet } from "./_dung.mjs";
const KHUNG = "M15.75 6.75v-1.5a2 2 0 0 0-2-2h-9.5a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h7.2324M2.25 6.75h13.5", V1 = "M5.75 3.25v-2", V2 = "M12.25 3.25v-2";
const KHOI = "m13.75,2.5H4.25c-1.5166,0-2.75,1.2334-2.75,2.75v8.5c0,1.5166,1.2334,2.75,2.75,2.75h7.2324c.4141,0,.75-.3359.75-.75s-.3359-.75-.75-.75h-7.2324c-.6895,0-1.25-.5605-1.25-1.25v-6.25h12.75c.4141,0,.75-.3359.75-.75v-1.5c0-1.5166-1.2334-2.75-2.75-2.75Z", K1 = "M5 1.25a.75.75 0 0 1 1.5 0v2a.75.75 0 0 1-1.5 0z", K2 = "M11.5 1.25a.75.75 0 0 1 1.5 0v2a.75.75 0 0 1-1.5 0z";
const TO = "m12.5,15.25v-.25h-.25c-1.2402,0-2.25-1.0093-2.25-2.25s1.0098-2.25,2.25-2.25h.25v-.25c0-1.2407,1.0098-2.25,2.25-2.25.7103,0,1.3373.3374,1.75.8535v-3.3535H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h8.631c-.2402-.3579-.381-.7876-.381-1.25Z";
const DAUD = "M4.25 2.5h9.5a2.75 2.75 0 0 1 2.75 2.75V6.5h-15V5.25A2.75 2.75 0 0 1 4.25 2.5", D1 = "M5 5V1.25a.75.75 0 0 1 1.5 0V5z", D2 = "M11.5 5V1.25a.75.75 0 0 1 1.5 0V5z";
const NGANG = "M17.25 12.75h-5", DOC = "M14.75 10.25v5", cong = (c) => net("dau", DOC, c) + net("dau", NGANG, c);
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" d="${d}"/>`;
const DAU = { o: "14.75 12.75", deu: 90, r: "130G -28, 410G 97, 560G 88, 700G 90", tx: "130G 0, 320O -1, 400L -1, 560G -.15, 720G 0", ty: "130G 0, 320O -1.1, 400L -1.1, 560G 0" };
// Dấu cộng quay 90 độ là trùng hình cũ (deu), nên dừng ở 90.
export default {
  y: "Dấu cộng thu lại xoay ngược rồi bật to xoay một phần tư vòng, đẩy tờ lịch ngả sang bên, hai vòng treo lắc trễ theo sau",
  spec: spec(840, {
    than: { o: "9 16.5", tx: "210L 0, 390O -.4, 560G .15, 740G 0", r: "210L 0, 390O -5, 560G 1, 740G 0" },
    v1: { o: "5.75 3.25", up: "than", r: "250L 0, 420O 18, 590G -9, 760G 0" },
    v2: { o: "12.25 3.25", up: "than", r: "220L 0, 390O 18, 560G -9, 730G 0" },
    dau: { ...DAU, s: "130O .85, 390O 1.16, 560G .97, 700G 1" },
    // Khoảng hở (Fill Duo) đi cùng dấu nhưng nở ít hơn, để không ăn lên sát vạch tiêu đề làm tờ lịch còn một sợi mỏng.
    ho: { ...DAU, s: "130O .85, 390O .97, 560G .97, 700G 1" },
  }, { tron: true }),
  ve: {
    outline: net("v1", V1) + net("v2", V2) + net("than", KHUNG) + cong(2),
    "outline-duo": mang("than", "M2.25 5.25a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5H2.25z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("than", KHUNG) + cong(1),
    fill: mang("v1", K1) + mang("v2", K2) + mang("than", KHOI) + cong(2),
    "fill-duo": khoet(denNet("ho", DOC) + denNet("ho", NGANG), mang("than", TO, 2, 'opacity=".4"'), "p") + mang("than", DAUD) + mang("v1", D1) + mang("v2", D2) + cong(1),
  },
};
