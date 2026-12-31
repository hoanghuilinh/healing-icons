import { spec } from "./_td.mjs";
import goc, { nhunI } from "../ky/label-info.mjs";
const DUR = 980;
export default {
  y: "Chữ i nhún sâu trong đĩa rồi bật thẳng dậy, chấm nảy lên, cả đĩa đạp mạnh vào sườn tấm nhãn mà nhảy vọt lên cao, nhãn văng bổng ngược sang bên kia quanh lỗ xỏ dây, đĩa rơi bịch xuống chỗ cũ làm chữ i lún bẹp, nhãn đu về quá đà rồi đứng yên",
  spec: spec(DUR, nhunI(DUR,
    { r: "165O -4, 225L -4, 420O 27, 460L 27, 645G -10, 800G 3, 915G 0" },
    { ty: "165O 1.4, 190L 1.4, 365O -6, 415L -6, 565F .4, 625O 1.2, 800G 0", tx: "165O -.3, 190L -.3, 365O 4, 415L 4, 565F 0", r: "165O -8, 190L -8, 365O 26, 415L 26, 565F 0" },
    { sy: "165O .55, 190L .55, 325O 1.15, 450G 1, 555L 1, 630O .6, 800G 1" },
    { ty: "165O 1.8, 190L 1.8, 335O -.95, 440L -.95, 555F .1, 630O 1.6, 800G -.2, 905G 0" },
  ), { tron: true }),
  ve: goc.ve,
};
