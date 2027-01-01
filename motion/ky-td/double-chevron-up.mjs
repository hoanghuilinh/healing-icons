import { spec } from "./_td.mjs";
import goc, { TREN, DUOI } from "../ky/double-chevron-up.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 1000;
export default {
  y: "Dấu dưới là đôi chân: xoạc rộng nhún thật thấp mà bàn chân vẫn bám đất, khép chân nhảy vọt, đội dấu trên rồi hất nó văng bổng ra ngoài khung, dấu trên chao nghiêng trên không, dấu dưới đáp xuống khuỵu gối, dấu trên rơi về nhún nhẹ",
  spec: spec(DUR, {
    ...nhipGoc("t", TREN, { tien: "300L 0, 465O 7.6, 560L 7.4, 750F -.9, 950S 0", ma: "300L 0, 360O -14, 480S 0, 580S 13, 740S -2, 800O 7, 960G 0", mb: "300L 0, 360O -14, 480S 12, 580S 0, 740S -2, 800O 7, 960G 0" }, DUR),
    ...nhipGoc("d", DUOI, { tien: "180S -2.62, 215L -2.62, 305F 2.9, 420O 6, 600F -.1, 685O -1.7, 910S 0", m: "180S 24, 215L 24, 305F -15, 420L -14, 510S 6, 600S -2, 685O 16, 910S 0" }, DUR),
  }, { tron: true }),
  ve: goc.ve,
};
