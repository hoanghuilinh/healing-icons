import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "M21 10.75V7a2.6667 2.6667 0 0 0-2.6667-2.6667h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v11.3333a2.6667 2.6667 0 0 0 2.6667 2.6667h4.9995M3 9h18", V1 = "M7.6667 4.3333v-2.6667", V2 = "M16.3333 4.3333v-2.6667";
const KHOI = "m18.3333,3.3333H5.6667c-2.0221,0-3.6667,1.6445-3.6667,3.6667v11.3333c0,2.0221,1.6445,3.6667,3.6667,3.6667h5c.5521,0,1-.4479 1-1s-.4479-1-1-1h-5c-.9193,0-1.6667-.7473-1.6667-1.6667v-8.3333h16v.75c0,.5521.4479 1 1 1s1-.4479 1-1v-3.75c0-2.0221-1.6445-3.6667-3.6667-3.6667Z", K1 = "M6.6667 1.6667a1 1 0 0 1 2 0v2.6667a1 1 0 0 1-2 0z", K2 = "M15.3333 1.6667a1 1 0 0 1 2 0v2.6667a1 1 0 0 1-2 0z";
const TO = "m11.3333,18.6667c0-4.0436,3.2904-7.3333,7.3333-7.3333 1.2008,0,2.3319.2956,3.3333.8096v-4.8096H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h6.4763c-.5139-1.0013-.8096-2.1325-.8096-3.3333Z";
const DAUD = "M5.6667 3.3333h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667V8.6667h-20V7A3.6667 3.6667 0 0 1 5.6667 3.3333", D1 = "M6.6667 6.6667V1.6667a1 1 0 0 1 2 0V6.6667z", D2 = "M15.3333 6.6667V1.6667a1 1 0 0 1 2 0V6.6667z";
const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICH = "M16.3333 18.6667L18 20.3333L21 17";
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const dia = (c) => khoet(denNet("tich", TICH), mang("dau", DIA, c));
// Nét tích giữ nguyên lúc nhấc lên, chỉ rút ngắn trong lúc rơi rồi vẽ ra khi chạm, để lúc nào cũng còn là dấu tích. Mép phải và đáy dấu chạm đúng 24: Chromium vẽ hình đang chạy nhoè thêm 0,1, nên giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Con dấu tích nhấc lên khỏi góc lịch rồi đóng mạnh xuống, tờ lịch lún nghiêng theo, vòng treo nảy lên, nét tích vẽ dài ra ngay khi chạm",
  spec: spec(880, {
    than: { o: "12 22", r: "100G 0, 260G -1.5, 380L -1.5, 470O 4, 630G -1, 800G 0", ty: "380L 0, 460O .6667, 540L .6667, 700G 0" },
    v1: { o: "7.6667 4.3333", up: "than", ty: "400L 0, 490O -.8667, 590F 0" },
    v2: { o: "16.3333 4.3333", up: "than", ty: "380L 0, 470O -1.2667, 580F 0" },
    dau: { o: "18.6667 18.6667", s: "100O .9, 260G 1, 285L 1, 380F .95, 430O .9, 580G 1", tx: "100G 0, 260G -1.8667, 285L -1.8667, 380F 0, 430O .2, 580G -.16, 878.3L -.16, 879.1L 0", ty: "100G 0, 260G -1.8667, 285L -1.8667, 380F 0, 430O .2, 580G -.16, 878.3L -.16, 879.1L 0", r: "100O 8, 260G -20, 285L -20, 380F 0" },
    tich: { o: "18.1333 18.9333", up: "dau", d: "290L 0, 375G .5, 385L .5, 520O 0", s: "380L 1, 520O 1.18, 680G 1" },
  }, { tron: true }),
  ve: {
    outline: net("v1", V1) + net("v2", V2) + net("than", KHUNG) + dia(2),
    "outline-duo": mang("than", "M3 7a2.6667 2.6667 0 0 1 2.6667-2.6667h12.6667a2.6667 2.6667 0 0 1 2.6667 2.6667v2H3z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("than", KHUNG) + dia(1),
    fill: mang("v1", K1) + mang("v2", K2) + mang("than", KHOI) + dia(2),
    "fill-duo": khoet(den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"), mang("than", TO, 2, 'opacity=".4"'), "p") + mang("than", DAUD) + mang("v1", D1) + mang("v2", D2) + dia(1),
  },
};
