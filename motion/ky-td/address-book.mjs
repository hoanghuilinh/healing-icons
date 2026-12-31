import { spec } from "./_td.mjs";
import goc from "../ky/address-book.mjs";
export default {
  y: "Ngón tay lướt dọc mép sổ: thẻ chữ cái trên bị ấn lút vào mép rồi bật vọt ra, tới lượt thẻ dưới, cả cuốn sổ chao mạnh quanh gáy theo từng cú ấn, người trên bìa nghiêng ngó theo sau",
  spec: spec(980, {
    bia: { o: "4.3333 12", tx: "130O .6, 215L .6, 335O -1.4, 395L -1.4, 520S -1, 575L -1, 750G .2, 900G 0", r: "130O 1.5, 215L 1.5, 335O -10, 395L -10, 520S 8, 575L 8, 750G -1.6, 910G 0" },
    the1: { o: "23 6.6667", up: "bia", tx: "130O 1.2, 165L 1.2, 265F -3.3333, 340L -3.3333, 470O 2, 520L 2, 690G -.2, 830G 0" },
    the2: { o: "23 13.3333", up: "bia", tx: "130O 1.2, 330L 1.2, 435F -3.3333, 510L -3.3333, 640O 2, 680L 2, 830G -.1333, 930G 0" },
    dau: { o: "12 8.3333", up: "bia", tx: "225L 0, 370O 2, 425L 2, 575S -2, 625L -2, 800G .4, 930G 0", ty: "225L 0, 370O -.4, 625L -.4, 800G 0" },
    vai: { o: "12 16.3333", up: "bia", tx: "225L 0, 355O .8, 415L .8, 560S -.8, 610L -.8, 785G .2, 930G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
