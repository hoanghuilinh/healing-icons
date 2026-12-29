import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "M15.75 8.0625V5.25a2 2 0 0 0-2-2h-9.5a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h3.7496M2.25 6.75h13.5", V1 = "M5.75 3.25v-2", V2 = "M12.25 3.25v-2";
const KHOI = "m13.75,2.5H4.25c-1.5166,0-2.75,1.2334-2.75,2.75v8.5c0,1.5166,1.2334,2.75,2.75,2.75h3.75c.4141,0,.75-.3359.75-.75s-.3359-.75-.75-.75h-3.75c-.6895,0-1.25-.5605-1.25-1.25v-6.25h12v.5625c0,.4141.3359.75.75.75s.75-.3359.75-.75v-2.8125c0-1.5166-1.2334-2.75-2.75-2.75Z", K1 = "M5 1.25a.75.75 0 0 1 1.5 0v2a.75.75 0 0 1-1.5 0z", K2 = "M11.5 1.25a.75.75 0 0 1 1.5 0v2a.75.75 0 0 1-1.5 0z";
const TO = "m8.5,14c0-3.0327,2.4678-5.5,5.5-5.5.9006,0,1.7489.2217,2.5.6072v-3.6072H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h4.8572c-.3854-.751-.6072-1.5994-.6072-2.5Z";
const DAUD = "M4.25 2.5h9.5a2.75 2.75 0 0 1 2.75 2.75V6.5h-15V5.25A2.75 2.75 0 0 1 4.25 2.5", D1 = "M5 5V1.25a.75.75 0 0 1 1.5 0V5z", D2 = "M11.5 5V1.25a.75.75 0 0 1 1.5 0V5z";
const DIA = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", PHUT = "M14 14V12.25", GIO = "M14 14L15.6191 14.665";
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
const dia = (c) => khoet(denNet("gio", GIO) + denNet("phut", PHUT), mang("dau", DIA, c));
// Hai kim khớp nhau: kim giờ đi chậm suốt lượt quét chứ không đứng chờ. Mặt đồng hồ nhô lên lúc quét để kim đọc được ở 16 px. Mép phải và đáy dấu chạm đúng 18: Chromium vẽ hình đang chạy nhoè thêm 0,1, nên giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, kim giờ nhích theo, đúng lúc điểm giờ thì hai vòng treo rung lên như chuông",
  spec: spec(1000, {
    than: { o: "9 16.5", r: "110L 0, 570G 2, 650O -3.5, 750G 2, 850G -.8, 950G 0" },
    v1: { o: "5.75 3.25", up: "than", r: "110L 0, 570G -5, 640O 22, 725G -17, 805G 10, 885G -4, 975G 0" },
    v2: { o: "12.25 3.25", up: "than", r: "110L 0, 570G 5, 640O -22, 725G 17, 805G -10, 885G 4, 975G 0" },
    dau: { o: "14 14", s: "110O .9, 310G 1.06, 570L 1.06, 680O .94, 840G 1", tx: "110O -.1, 310G -.45, 570L -.45, 680O -.15, 840G -.12, 994L -.12, 999L 0", ty: "110O -.1, 310G -.45, 570L -.45, 680O -.15, 840G -.12, 994L -.12, 999L 0" },
    phut: { o: "14 14", up: "dau", r: "110O -20, 610S 366, 800G 360" },
    gio: { o: "14 14", up: "dau", r: "110G -35, 610S 4, 800G 0" },
  }, { tron: true }),
  ve: {
    outline: net("v1", V1) + net("v2", V2) + net("than", KHUNG) + dia(2),
    "outline-duo": mang("than", "M2.25 5.25a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5H2.25z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("than", KHUNG) + dia(1),
    fill: mang("v1", K1) + mang("v2", K2) + mang("than", KHOI) + dia(2),
    "fill-duo": khoet(den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"), mang("than", TO, 2, 'opacity=".4"'), "p") + mang("than", DAUD) + mang("v1", D1) + mang("v2", D2) + dia(1),
  },
};
