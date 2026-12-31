import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/contacts.mjs";
// Thẻ đẩy vạch phải khi hai mép còn cách nhau 1,1; cả dãy trôi như vừa vuốt một cái.
const DUR = 960, TX = "145O -1.4, 185L -1.4, 370O 5.4, 440L 5.3, 630S -1.2, 800G .2, 930G 0", the = doc("tx", TX, DUR);
export default {
  y: "Lướt danh thiếp: thẻ giữa nhích sang trái lấy đà rồi trượt vọt sang phải, đẩy vạch bên phải dạt ra ngoài, vạch trái trườn theo sau, rồi cả dãy lướt ngược về, người trong thẻ xô theo quán tính",
  spec: spec(DUR, {
    the: { o: "12 12", tx: TX },
    dau: { o: "12 9.6927", up: "the", tx: "185L 0, 300O -1.9, 440G 1.1, 480L 1.1, 620S 1.3, 770G -.6, 910G 0" },
    vai: { o: "12 14.334", up: "the", tx: "185L 0, 295O -1.3, 425G .6, 470L .6, 610S .8, 760G -.4, 900G 0" },
    phai: { o: "22.3333 12", tx: ghi((t) => Math.max(0, the(t) - 0.9), DUR) },
    trai: { o: "1.6667 12", tx: "145O -.8, 230L -.8, 450O 4.6, 480L 4.6, 640S -1.4, 810G .2, 930G 0" },
  }),
  ve: goc.ve,
};
