import { spec } from "./_td.mjs";
import goc, { chay, chuyen } from "../ky/msg-dotted.mjs";
const DUR = 980;
export default {
  y: "Các đoạn vòng lùi lấy đà rồi chạy vút quanh bong bóng, luồn qua dưới đuôi, sức quay nhấc bổng cả bong bóng bay chếch lên như tin vừa được gửi, vòng phanh lại thì nó rơi về, chúi trên chóp đuôi rồi đứng yên",
  spec: spec(DUR, chuyen(DUR, {
    goc: `120S -13, 130L -13, ${chay(130, -13, 610, 189)}, 755G 178.3, 885G 180`,
    bong: { r: "140S 5, 160L 5, 390S -15, 450L -15, 610F 0, 690O 7, 810G -2, 940G 0", tx: "140S -.7, 160L -.7, 390S 2.6, 450L 2.6, 610F 0, 940L 0", ty: "140S .4, 160L .4, 390S -2.1, 450L -2.1, 610F 0, 940L 0", s: "140S .94, 160L .94, 390S 1.02, 610F 1, 690O .97, 810G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
