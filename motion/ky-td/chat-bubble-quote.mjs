import { spec } from "./_td.mjs";
import goc from "../ky/chat-bubble-quote.mjs";
// Mỗi ngón nhấc lên kéo bong bóng lên một nấc; hai nhịp gập đập bong bóng xuống lại, ngửa hẳn quanh đỉnh đuôi.
const ngon = (x, d) => ({
  o: `${x} 13.6667`, up: "than",
  ty: `${90 + d}G .8, ${215 + d}O -1.1, 345L -1.1, 430G .6, 520G -.8, 610G .5, 750G -.1, 900G 0`,
  r: `${90 + d}G 6, ${215 + d}O -13, 345L -13, 430G 21, 520G -6, 610G 15, 750G -2, 900G 0`,
  sy: `${90 + d}G .93, ${215 + d}O 1.07, 345L 1.07, 430G .87, 520G 1.03, 610G .91, 750G 1`,
});
export default {
  y: "Hai dấu ngoặc giơ lên lần lượt như hai ngón tay làm dấu trích dẫn, nhấc bong bóng lên hai nấc, rồi cùng gập mạnh hai nhịp, mỗi nhịp đập bong bóng ngửa quanh đỉnh đuôi và hạ xuống",
  spec: spec(940, {
    n1: ngon(9, 0), n2: ngon(15, 85),
    than: { o: "3 21.6667", ty: "90L 0, 205O -2.2, 235L -2.2, 335O -4.4, 365L -4.4, 455O -1.8, 530G -2.8, 545L -2.8, 640F .3, 780G 0", r: "90L 0, 310G 3, 365L 3, 455O -8, 530G -1, 545L -1, 640O -6, 780G 1, 910G 0" },
  }),
  ve: goc.ve,
};
