import { spec, net, mang, khoet } from "./_dung.mjs";
const KHUNG = "M21 13.2297V7a2.6667 2.6667 0 0 0-2.6667-2.6667h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v11.3333a2.6667 2.6667 0 0 0 2.6667 2.6667h7.5631M3 9h18", V1 = "M7.6667 4.3333v-2.6667", V2 = "M16.3333 4.3333v-2.6667";
const KHOI = "m18.3333,3.3333H5.6667c-2.0221,0-3.6667,1.6445-3.6667,3.6667v11.3333c0,2.0221,1.6445,3.6667,3.6667,3.6667h7.5625c.5521,0,1-.4479 1-1s-.4479-1-1-1h-7.5625c-.9193,0-1.6667-.7473-1.6667-1.6667v-8.3333h16v3.2299c0,.5521.4479 1 1 1s1-.4479 1-1v-6.2299c0-2.0221-1.6445-3.6667-3.6667-3.6667Z", K1 = "M6.6667 1.6667a1 1 0 0 1 2 0v2.6667a1 1 0 0 1-2 0z", K2 = "M15.3333 1.6667a1 1 0 0 1 2 0v2.6667a1 1 0 0 1-2 0z";
const TO = "M2 7.3333v11a3.6667 3.6667 0 0 0 3.6667 3.6667h12.6667a3.6667 3.6667 0 0 0 3.6667-3.6667V7.3333z";
const DAUD = "M5.6667 3.3333h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667V8.6667h-20V7A3.6667 3.6667 0 0 1 5.6667 3.3333", D1 = "M6.6667 6.6667V1.6667a1 1 0 0 1 2 0V6.6667z", D2 = "M15.3333 6.6667V1.6667a1 1 0 0 1 2 0V6.6667z";
const X1 = "M17 17l5.3333 5.3333", X2 = "M22.3333 17l-5.3333 5.3333", cheo = (c) => net("x1", X1, c) + net("x2", X2, c);
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" d="${d}"/>`;
// Hai nét cùng lùi, cùng chém: nét đang chém chỉ trượt hơn nét kia tối đa khoảng 1,3 mỗi trục nên cánh ngắn nhất còn từ 1,9, không lúc nào thành dấu tích hay chữ T.
// Lịch ngả về còn 0,6 độ trước nhát hai để đầu viền phải không chạm dấu đang nhấc.
export default {
  y: "Hai nét chéo chém xuống góc lịch lần lượt, mỗi nhát tờ lịch giật về một bên như lắc đầu, vòng treo văng theo",
  spec: spec(920, {
    than: { o: "12 22", r: "280L 0, 355O 3, 425G .6, 470L .6, 560O -5, 720G 1.2, 880G 0", tx: "470L 0, 560O -.5333, 720G 0", ty: "280L 0, 355O .35, 425G .1, 470L .1, 560O .5333, 720G 0" },
    v1: { o: "7.6667 4.3333", up: "than", r: "300L 0, 390O -16, 490L -10, 590O 18, 750G -5, 900G 0" },
    v2: { o: "16.3333 4.3333", up: "than", r: "280L 0, 370O -16, 470L -10, 570O 18, 730G -5, 880G 0" },
    x1: { o: "19.6667 19.6667", tx: "140G -2.2, 170L -2.2, 280F .45, 340L .45, 395G .2, 405L .2, 475F -.3, 600G 0", ty: "140G -2.2, 170L -2.2, 280F .45, 340L .45, 395G -.3, 405L -.3, 475F .1, 600G 0" },
    x2: { o: "19.6667 19.6667", tx: "140G -.95, 170L -.95, 280F .4, 340L .4, 395G .45, 405L .45, 475F -1.3, 610G 0", ty: "140G -.95, 170L -.95, 280F .4, 340L .4, 395G -.9, 405L -.9, 475F .5, 610G 0" },
  }, { tron: true }),
  ve: {
    outline: net("v1", V1) + net("v2", V2) + net("than", KHUNG) + cheo(2),
    "outline-duo": mang("than", "M3 7a2.6667 2.6667 0 0 1 2.6667-2.6667h12.6667a2.6667 2.6667 0 0 1 2.6667 2.6667v2H3z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("than", KHUNG) + cheo(1),
    fill: mang("v1", K1) + mang("v2", K2) + mang("than", KHOI) + cheo(2),
    "fill-duo": khoet(denNet("x1", X1) + denNet("x2", X2), mang("than", TO, 2, 'opacity=".4"'), "p") + mang("than", DAUD) + mang("v1", D1) + mang("v2", D2) + cheo(1),
  },
};
