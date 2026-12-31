import { spec } from "./_td.mjs";
import goc, { nhech } from "../ky/message-smile.mjs";
const DUR = 980;
export default {
  y: "Miệng nhếch mép sang trái, chao qua nhếch mép sang phải như đang cố làm mặt nghiêm, bong bóng lắc lư theo, rồi chịu không nổi cười toét rộng hai bên, cả bong bóng nảy bật lên ngửa đầu ra sau",
  spec: spec(DUR, nhech(DUR, {
    r: "155S 28, 200L 28, 385S -32, 425L -32, 580O 0", s: "425L 1, 580O 1.16, 720L 1.16, 920G 1", ty: "425L 0, 580O -.4, 720L -.4, 920G 0",
    trai: "155S 46, 200L 46, 385S 26, 425L 26, 580O 77, 720L 77, 920G 45", phai: "155S 26, 200L 26, 385S 50, 425L 50, 580O 77, 720L 77, 920G 45",
    than: { r: "165S -5, 210L -5, 400S 8, 435L 8, 595O -13, 660L -13, 820G 4, 955G 0", tx: "435L 0, 595O .8, 660L .8, 820G 0", ty: "435L 0, 580O -2.8, 640L -2.8, 760F .3, 860G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
