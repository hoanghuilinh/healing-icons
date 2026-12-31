import { spec } from "./_td.mjs";
import goc, { goDong } from "../ky/note.mjs";
export default {
  y: "Giấy tụt hẳn xuống một dòng, rồi giật lên từng nấc đúng bằng một dòng như máy đánh chữ, mỗi nấc gõ ra một dòng ở cùng một chỗ, xong thì buông về",
  // Mỗi nấc là 3,6667, đúng khoảng cách hai dòng: chữ luôn hiện ra ở y = 12 như đầu búa của máy chữ.
  spec: spec(1000, {
    giay: { o: "12 12", ty: "145O 3.6667, 260L 3.6667, 320O 0, 420L 0, 480O -3.6667, 565L -3.6667, 635O -4.6, 665L -4.6, 830G .7, 960G 0", r: "145O -1.5, 260S 1, 320O -1, 420S 1, 480O -1, 565S .5, 635O 0" },
    ...goDong([[140, 262], [305, 422], [465, 565]], 130),
  }, { tron: true }),
  ve: goc.ve,
};
