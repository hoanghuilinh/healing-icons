import { spec } from "./_td.mjs";
import goc from "../ky/inbox-arrow-up.mjs";
import { khayHop } from "../ky/inbox-arrow-down.mjs";
export default {
  y: "Mũi tên nhún sâu xuống miệng khay, đạp một phát rồi phóng vọt lên cao khỏi khay; khay bẹp rúm dưới cú đạp, hai vách bị hích bạt toang, rồi cả khay bật nhảy khỏi mặt đất đuổi theo, rơi xuống bẹp một cái và đón mũi tên đáp về",
  spec: spec(1000, {
    ten: { o: "12 11", ty: "190S 3.4, 235L 3.4, 440G -5.3, 475L -5.3, 625F .4, 720O 1.9, 860G -.4, 960G 0", sy: "190S .8, 235L .8, 305O 1.1, 440G 1, 480L 1, 630F 1.06, 720O .9, 870G 1", sx: "190S 1.06, 235L 1.06, 300O .86, 340L .86, 470G 1" },
    ...khayHop({
      khay: { ty: "190S 1.4, 228L 1.4, 252O 1.9, 256L 1.9, 395G -2.5, 480L -2.5, 635F .3, 700O 1.6, 850G -.3, 960G 0", sy: "190S .92, 228L .92, 252O .86, 256L .86, 390G 1.07, 480L 1.05, 635F 1, 700O .87, 850G 1.03, 960G 1", sx: "228L 1, 252O 1.06, 256L 1.06, 390G .97, 620F 1, 700O 1.04, 850G 1" },
      mieng: "190S 1.2, 228L 1.2, 246O 1.5, 350G -1.6, 475L -1.6, 620F .4, 700O 1.4, 850G -.3, 960G 0", vach: "190S 3, 235L 3, 330O -14, 480L -14, 640G -9, 700L -9, 850G 2, 960G 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
