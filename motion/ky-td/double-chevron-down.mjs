import { spec } from "./_td.mjs";
import goc, { TREN, DUOI } from "../ky/double-chevron-down.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 980;
export default {
  y: "Hai bậc thang sập nối nhau: bậc dưới tuột chốt một bên, nghiêng rồi rơi xa và nẩy lên một cái, bậc trên lơ lửng một nhịp, chênh sang bên kia rồi rơi từ trên cao đập xuống, ép cả hai bè sát qua mặt khung, rồi được nâng về chỗ",
  spec: spec(DUR, {
    ...nhipGoc("t", TREN, { tien: "150S -2, 275S -2.4, 455F 9.3, 510O 10.5, 580L 10.5, 800S -.6, 950G 0", ma: "230L 0, 345S -6, 455F -1, 510O 9, 580L 8, 800S -4, 950G 0", mb: "230L 0, 345S 6, 455F 1, 510O 9, 580L 8, 800S -4, 950G 0" }, DUR),
    ...nhipGoc("d", DUOI, { tien: "150S -1.6, 175L -1.6, 310F 6.4, 380O 5, 450F 6.2, 510O 7.3, 580L 7.3, 780S -.6, 930G 0", ma: "110L 0, 230S 7, 310F 2, 350O 12, 400S 0, 450L 4, 510O 18, 580L 17, 780S -5, 930G 0", mb: "110L 0, 230S -7, 310F -2, 350O 12, 400S 0, 450L 4, 510O 18, 580L 17, 780S -5, 930G 0" }, DUR),
  }, { tron: true }),
  ve: goc.ve,
};
