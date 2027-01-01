import { spec } from "./_td.mjs";
import { mayGiay } from "../ky/paper-plane-2.mjs";
import goc, { MAY, gio, rung } from "../ky/paper-plane-fast.mjs";
const DUR = 980, TX = "90S -1, 300S -2.2, 340L -2.2, 480F 4.6, 540L 4.6, 750G -.6, 900G 0";
export default {
  y: "Máy bay giấy bị gió thổi ép lùi hẳn về sau, hai cánh rung lật phật mạnh, hai vệt gió lần lượt trôi vụt về sau, rồi máy bay thu cánh vọt xa kéo hai vệt gió mới dài ra và hãm lại trôi về chỗ",
  spec: spec(DUR, {
    ...mayGiay(DUR, MAY,
      { o: "13 11", tx: TX, ty: "90S 1, 300S 2.2, 340L 2.2, 480F -4.6, 540L -4.6, 750G .6, 900G 0", r: "60S 4, 120S -7, 180S 7, 240S -7, 295S 5, 340S 0" },
      rung(DUR, { phi: "60S -14, 120S 25, 180S -25, 240S 25, 295S -18, 340S 0", w: "300S 1, 340L 1, 470F .66, 540L .66, 690O 1.1, 860G 1", q: "340L 0, 470F 1.4, 540L 1.4, 690O -1.2, 860G 0", c: "340L 0, 470F .4, 540L .4, 690O -.8, 860G 0" })),
    ...gio(DUR, { moc: [[10, 175, 370], [100, 265, 450]], sau: [2.4, 3.4], tx: TX, theo: 0.83 }),
  }, { tron: true }),
  ve: goc.ve,
};
