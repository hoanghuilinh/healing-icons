import { spec } from "./_td.mjs";
import goc from "../ky/clone-2.mjs";
export default {
  y: "Trốn tìm: tờ sau rụt mất sau lưng tờ trước, nghiêng đầu ló ra ở góc trên bên phải, thụt vào, rồi nhảy ùa ra khỏi góc trên bên trái, tờ trước giật bắn mình nhảy lùi",
  spec: spec(1000, {
    truoc: { o: "14.3333 22", tx: "170O -1.5, 560L -1.5, 690O 2.6, 760L 2.6, 900F 0", ty: "170O .8, 560L .8, 680O -.9, 790F .6, 900G 0", r: "560L 0, 680O 9, 760L 9, 880F -1.5, 960G 0" },
    sau: { o: "9.6667 9.6667", s: "110L 1, 180L .94, 200L .94, 250L 1, 530L 1, 555L .95, 585L 1", tx: "190G 3.1667, 320O 8.2, 480S 8.5, 560F 3.1667, 700O -4, 760L -4, 890F .3, 980G 0", ty: "190G 5.4667, 320O -.2, 480S -.5, 560F 5.4667, 700O -4.6, 760L -4.6, 890F .3, 980G 0", r: "190G 0, 320O 13, 480S 15, 560F 0, 700O -13, 760L -13, 890F 2, 980G 0" },
  }),
  ve: goc.ve,
};
