import { spec, net, mang, khoet } from "./_dung.mjs";
const KHUNG = "M15.75 9.9223V5.25a2 2 0 0 0-2-2h-9.5a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h5.6723M2.25 6.75h13.5", V1 = "M5.75 3.25v-2", V2 = "M12.25 3.25v-2";
const KHOI = "m13.75,2.5H4.25c-1.5166,0-2.75,1.2334-2.75,2.75v8.5c0,1.5166,1.2334,2.75,2.75,2.75h5.6719c.4141,0,.75-.3359.75-.75s-.3359-.75-.75-.75h-5.6719c-.6895,0-1.25-.5605-1.25-1.25v-6.25h12v2.4224c0,.4141.3359.75.75.75s.75-.3359.75-.75v-4.6724c0-1.5166-1.2334-2.75-2.75-2.75Z", K1 = "M5 1.25a.75.75 0 0 1 1.5 0v2a.75.75 0 0 1-1.5 0z", K2 = "M11.5 1.25a.75.75 0 0 1 1.5 0v2a.75.75 0 0 1-1.5 0z";
const TO = "M1.5 5.5v8.25a2.75 2.75 0 0 0 2.75 2.75h9.5a2.75 2.75 0 0 0 2.75-2.75V5.5z";
const DAUD = "M4.25 2.5h9.5a2.75 2.75 0 0 1 2.75 2.75V6.5h-15V5.25A2.75 2.75 0 0 1 4.25 2.5", D1 = "M5 5V1.25a.75.75 0 0 1 1.5 0V5z", D2 = "M11.5 5V1.25a.75.75 0 0 1 1.5 0V5z";
const X1 = "M12.75 12.75l4 4", X2 = "M16.75 12.75l-4 4", cheo = (c) => net("x1", X1, c) + net("x2", X2, c);
const denNet = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" d="${d}"/>`;
// Nét này nhấc thì nét kia còn nguyên, nên góc lịch lúc nào cũng thấy dấu chéo.
export default {
  y: "Hai nét chéo chém xuống góc lịch lần lượt, mỗi nhát tờ lịch giật về một bên như lắc đầu, vòng treo văng theo",
  spec: spec(920, {
    than: { o: "9 16.5", r: "280L 0, 360O 3.5, 470L 3, 560O -5, 720G 1.2, 880G 0", tx: "470L 0, 560O -.4, 720G 0", ty: "280L 0, 360O .3, 470L .2, 560O .4, 720G 0" },
    v1: { o: "5.75 3.25", up: "than", r: "300L 0, 390O -16, 490L -10, 590O 18, 750G -5, 900G 0" },
    v2: { o: "12.25 3.25", up: "than", r: "280L 0, 370O -16, 470L -10, 570O 18, 730G -5, 880G 0" },
    x1: { o: "14.75 14.75", d: "140G .38, 170L .38, 280F 0", tx: "140G -2.4, 170L -2.4, 280F .35, 410G 0", ty: "140G -2.4, 170L -2.4, 280F .35, 410G 0" },
    x2: { o: "14.75 14.75", d: "200G 0, 350G .72, 370L .72, 470F 0", tx: "200G 0, 350G .3, 370L .3, 470F -.4, 600G 0", ty: "200G 0, 350G -.15, 370L -.15, 470F .4, 600G 0" },
  }, { tron: true }),
  ve: {
    outline: net("v1", V1) + net("v2", V2) + net("than", KHUNG) + cheo(2),
    "outline-duo": mang("than", "M2.25 5.25a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5H2.25z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("than", KHUNG) + cheo(1),
    fill: mang("v1", K1) + mang("v2", K2) + mang("than", KHOI) + cheo(2),
    "fill-duo": khoet(denNet("x1", X1) + denNet("x2", X2), mang("than", TO, 2, 'opacity=".4"'), "p") + mang("than", DAUD) + mang("v1", D1) + mang("v2", D2) + cheo(1),
  },
};
