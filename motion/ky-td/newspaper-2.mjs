import goc, { bayToi } from "../ky/newspaper-2.mjs";
import { quayDeu } from "../ky/msg-quote.mjs";
import { spec } from "./_td.mjs";
const DUR = 980;
export default {
  y: "Như tin nóng trong phim: tờ báo lùi ra xa vặn ngược lấy đà, xoay tít trọn một vòng vòng qua góc trên rồi lao tới, đập phập to quá cỡ vào mặt người xem, tờ sau văng mạnh ra rồi khép lại, hai dòng tít chạy vụt ra",
  spec: spec(DUR, bayToi(DUR, {
    root: { r: `110S -20, ${quayDeu(110, 550, -20, 366, 26)}, 590L 366, 760G 358, 900G 360`, s: "120S .88, 220L .82, 420L .82, 560F 1.19, 600L 1.19, 760G .97, 900G 1", tx: "120S -1.4, 330S 3.7, 550F 0", ty: "120S 1.2, 330S -3.7, 550F 0" },
    gay: "110S 4, 320S -16, 450L -16, 595F 4, 750G -3, 890G 0",
    c1: "160S 3.2, 450L 3.2, 590O 8.2, 750G 7.3333", c2: "160S 3.2, 505L 3.2, 645O 8.2, 800G 7.3333",
  }), { tron: true }),
  ve: goc.ve,
};
