import { spec } from "./_td.mjs";
import { mayGiay } from "../ky/paper-plane-2.mjs";
import goc, { MAY, gio, rung } from "../ky/paper-plane-fast.mjs";
const DUR = 1020, TX = "100S -1, 420S -2.2, 460L -2.2, 610F 4.6, 660L 4.6, 860G -.6, 970G 0";
export default {
  y: "Máy bay giấy bị gió thổi ép lùi hẳn về sau, hai cánh rung lật phật mạnh, hai vệt gió chạy vụt qua phía sau lần lượt, rồi thu cánh vọt xa kéo hai vệt gió dài ra và hãm lại trôi về chỗ",
  spec: spec(DUR, {
    ...mayGiay(DUR, MAY,
      { o: "13 11", tx: TX, ty: "100S 1, 420S 2.2, 460L 2.2, 610F -4.6, 660L -4.6, 860G .6, 970G 0", r: "75S 4, 140S -7, 205S 7, 270S -7, 335S 7, 400S -5, 460S 0" },
      rung(DUR, { phi: "75S -14, 140S 25, 205S -25, 270S 25, 335S -25, 400S 18, 460S 0", w: "420S 1, 460L 1, 590F .66, 660L .66, 800O 1.1, 960G 1", q: "460L 0, 590F 1.4, 660L 1.4, 800O -1.2, 960G 0", c: "460L 0, 590F .4, 660L .4, 800O -.8, 960G 0" })),
    ...gio(DUR, { moc: [[10, 100, 275, 365, 560], [75, 165, 350, 440, 620]], truoc: [-1.8, -1.9], sau: [2.4, 3.4], tx: TX }),
  }, { tron: true }),
  ve: goc.ve,
};
