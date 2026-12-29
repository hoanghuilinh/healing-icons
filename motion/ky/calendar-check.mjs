import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "M15.75 8.0625V5.25a2 2 0 0 0-2-2h-9.5a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h3.7496M2.25 6.75h13.5", V1 = "M5.75 3.25v-2", V2 = "M12.25 3.25v-2";
const KHOI = "m13.75,2.5H4.25c-1.5166,0-2.75,1.2334-2.75,2.75v8.5c0,1.5166,1.2334,2.75,2.75,2.75h3.75c.4141,0,.75-.3359.75-.75s-.3359-.75-.75-.75h-3.75c-.6895,0-1.25-.5605-1.25-1.25v-6.25h12v.5625c0,.4141.3359.75.75.75s.75-.3359.75-.75v-2.8125c0-1.5166-1.2334-2.75-2.75-2.75Z", K1 = "M5 1.25a.75.75 0 0 1 1.5 0v2a.75.75 0 0 1-1.5 0z", K2 = "M11.5 1.25a.75.75 0 0 1 1.5 0v2a.75.75 0 0 1-1.5 0z";
const TO = "m8.5,14c0-3.0327,2.4678-5.5,5.5-5.5.9006,0,1.7489.2217,2.5.6072v-3.6072H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h4.8572c-.3854-.751-.6072-1.5994-.6072-2.5Z";
const DAUD = "M4.25 2.5h9.5a2.75 2.75 0 0 1 2.75 2.75V6.5h-15V5.25A2.75 2.75 0 0 1 4.25 2.5", D1 = "M5 5V1.25a.75.75 0 0 1 1.5 0V5z", D2 = "M11.5 5V1.25a.75.75 0 0 1 1.5 0V5z";
const DIA = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M12.25 14L13.5 15.25L15.75 12.75";
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const dia = (c) => khoet(denNet("tich", TICH), mang("dau", DIA, c));
// Nét tích giữ nguyên lúc nhấc lên, chỉ rút ngắn trong lúc rơi rồi vẽ ra khi chạm, để lúc nào cũng còn là dấu tích. Mép phải và đáy dấu chạm đúng 18: Chromium vẽ hình đang chạy nhoè thêm 0,1, nên giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Con dấu tích nhấc lên khỏi góc lịch rồi đóng mạnh xuống, tờ lịch lún nghiêng theo, vòng treo nảy lên, nét tích vẽ dài ra ngay khi chạm",
  spec: spec(880, {
    than: { o: "9 16.5", r: "100G 0, 260G -1.5, 380L -1.5, 470O 4, 630G -1, 800G 0", ty: "380L 0, 460O .5, 540L .5, 700G 0" },
    v1: { o: "5.75 3.25", up: "than", ty: "400L 0, 490O -.65, 590F 0" },
    v2: { o: "12.25 3.25", up: "than", ty: "380L 0, 470O -.95, 580F 0" },
    dau: { o: "14 14", s: "100O .9, 260G 1, 285L 1, 380F .95, 430O .9, 580G 1", tx: "100G 0, 260G -1.4, 285L -1.4, 380F 0, 430O .15, 580G -.12, 878.3L -.12, 879.1L 0", ty: "100G 0, 260G -1.4, 285L -1.4, 380F 0, 430O .15, 580G -.12, 878.3L -.12, 879.1L 0", r: "100O 8, 260G -20, 285L -20, 380F 0" },
    tich: { o: "13.6 14.2", up: "dau", d: "290L 0, 375G .5, 385L .5, 520O 0", s: "380L 1, 520O 1.18, 680G 1" },
  }, { tron: true }),
  ve: {
    outline: net("v1", V1) + net("v2", V2) + net("than", KHUNG) + dia(2),
    "outline-duo": mang("than", "M2.25 5.25a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5H2.25z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("than", KHUNG) + dia(1),
    fill: mang("v1", K1) + mang("v2", K2) + mang("than", KHOI) + dia(2),
    "fill-duo": khoet(den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"), mang("than", TO, 2, 'opacity=".4"'), "p") + mang("than", DAUD) + mang("v1", D1) + mang("v2", D2) + dia(1),
  },
};
