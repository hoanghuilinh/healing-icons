import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/chevron-right.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 940;
// Khác bản trong khung: một cú bóp dài thay vì hai nấc, bay ra ngoài khung thì kẹp đớp lại một cái giữa chừng.
export default {
  y: "Kẹp tóc lò xo bị bóp một hơi thật nhọn và kéo lùi ra sau, buông tay thì bung toang, bắn khỏi khung bên phải, tới nơi kẹp tách lại một cái rồi trôi về, cánh hé ra như cũ",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "230S -4.6, 262L -4.6, 465S 8.8, 505L 8.8, 760S -.6, 905S 0",
    m: "230S -19, 262L -19, 425S 13, 448L 13, 555S -14, 590L -14, 760S 5, 905S 0",
    c: "90S 6, 230S 0, 262L 0, 325S -13, 430S 8, 500S 9, 585S -8, 700S 4, 830S 0",
  }, DUR), { tron: true }),
  ve: goc.ve,
};
