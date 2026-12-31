import { spec } from "./_td.mjs";
import goc from "../ky/inbox-arrow-up.mjs";
import { khayHop } from "../ky/inbox-arrow-down.mjs";
export default {
  y: "Mũi tên nhún sâu xuống miệng khay, đạp một phát rồi phóng vọt lên cao khỏi khay; khay bẹp rúm dưới cú đạp, hai vách bị hích bạt toang, miệng khay bật căng lên theo còn khay ở lại dưới, rồi mũi tên rơi về đạp khay bẹp thêm một cái",
  spec: spec(1000, {
    ten: { o: "12 11", ty: "190S 3.4, 235L 3.4, 420G -3.1, 485L -3.1, 625F .4, 720O 1.9, 860G -.4, 960G 0", sy: "190S .8, 235L .8, 305O 1.14, 485L 1.12, 630F 1.06, 720O .9, 870G 1", sx: "190S 1.06, 235L 1.06, 300O .86, 360L .86, 480G .96, 625F 1" },
    ...khayHop({
      khay: { ty: "190S 1.4, 228L 1.4, 252O 2, 256L 2, 370G 0, 620L 0, 700O 1.5, 850G -.3, 960G 0", sy: "190S .92, 228L .92, 252O .82, 256L .82, 370G 1.05, 480L 1.05, 620F 1, 700O .88, 850G 1.03, 960G 1", sx: "228L 1, 252O 1.07, 256L 1.07, 370G 1, 620L 1, 700O 1.04, 850G 1" },
      mieng: "190S 1.2, 228L 1.2, 246O 1.5, 340G -2.3, 485L -2.3, 620F .4, 700O 1.4, 850G -.3, 960G 0", vach: "190S 3, 235L 3, 330O -10, 485L -10, 640G -7, 700L -7, 850G 2, 960G 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
