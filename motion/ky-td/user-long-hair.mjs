import { spec, track } from "./_td.mjs";
import { khung, tai } from "../ky/file.mjs";
import goc from "../ky/user-long-hair.mjs";
// Mặt trượt đủ một vòng 24 đơn vị; đúng lúc chỉ còn thấy gáy (T) thì dải tóc nhảy về phía bên kia, mảng gáy che khoảnh khắc đó.
const M = track("tx", "170O -2.6, 200L -2.6, 630S 25, 780G 24", 1000), T = Array.from({ length: 600 }, (_, i) => i + 200).find((t) => tai(M, t) >= 11.3);
export default {
  y: "Xoay người trọn một vòng như múa, mặt khuất sau gáy tóc rồi hiện lại, hai lọn tóc bị ly tâm văng tung lên cao hai bên, dừng lại thì tóc rơi đập vào cổ và nảy ra",
  spec: spec(1000, {
    dau: { o: "12 14.6667", tx: "170O -1.2, 210L -1.2, 420G .6, 640G 0", ty: "170O .3, 210L .3, 430G -3.2, 560L -3.2, 720G .2, 840G 0", sy: "170O .92, 210L .92, 430G 1.05, 720G .97, 840G 1" },
    mai: khung(1000, "12 8.6667", "dau", (t) => ({ tx: tai(M, t) - (t > T ? 24 : 0) }), [T, T + 1]),
    gay: { o: "12 8.6667", up: "dau", op: `0L 0, ${T - 6}L 0, ${T - 5}L 1, ${T + 6}L 1, ${T + 7}L 0` },
    trai: { o: "5 12.3333", r: "180O -38, 225L -38, 480S 92, 580L 92, 785S -26, 900G 7, 970G 0", tx: "180O -.9, 225L -.9, 480S -3.4, 580L -3.4, 785G 0", ty: "225L 0, 480S -2.6, 580L -2.6, 785G 0", s: "225L 1, 480S 1.18, 580L 1.18, 785G 1" },
    phai: { o: "19 12.3333", r: "180O 38, 210L 38, 475S -92, 575L -92, 775S 26, 890G -7, 960G 0", tx: "180O -.4, 210L -.4, 460S 3.4, 575L 3.4, 775G 0", ty: "210L 0, 460S -2.6, 575L -2.6, 775G 0", s: "210L 1, 460S 1.18, 575L 1.18, 775G 1" },
    vai: { o: "12 22.3333", sy: "170O .9, 210L .9, 430G 1.1, 560L 1.1, 720G .95, 860G 1", sx: "170O 1.04, 430G .92, 560L .92, 720G 1.02, 860G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
