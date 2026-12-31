import { spec } from "./_td.mjs";
import goc, { boSach } from "../ky/book-bookmark.mjs";
const DUR = 960;
export default {
  y: "Sách nhún xuống nuốt thẻ đánh dấu vào trong, rồi nhảy nghiêng lên, thẻ tuột thõng ra thật dài kéo bìa sách há toang miệng quanh gáy, đuôi chữ V quẫy theo, ba chấm trên gáy nẩy lần lượt, sách rơi xuống thì bìa sập phập lại và thẻ rụt về",
  spec: spec(DUR, {
    root: { o: "4 22", ty: "165O 1.8, 225L 1.8, 410O -1.8, 475L -1.75, 620F .3, 675O 1.4, 830G 0", r: "225L 0, 410O -3, 475L -3, 620F 0" },
    ...boSach(DUR, {
      bia: "255L 0, 435O -13.5, 495L -13.5, 635F 0", he: [268, 634], n: [380, 440, 500], nay: 1.4,
      the: { ty: "165O -3.4, 225L -3.4, 360S 3, 440O 3.9, 490L 3.9, 640G -1.4, 800G 0", k: "225L 0, 350S -8, 470G 11, 600G -7, 720G 5, 840G 0" },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
