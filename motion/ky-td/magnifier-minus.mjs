import { spec } from "./_td.mjs";
import goc from "../ky/magnifier-minus.mjs";
// Hai nấc lùi: mỗi nấc giật mạnh rồi nhích lại một chút, nên đọc ra hai cú bấm "nhỏ lại" chứ không phải một mạch trôi.
const DI = "110S -.7, 125L -.7, 265S 2.7, 325S 2.35, 465S 4.8, 540S 4.6, 790S -.3, 900S 0";
export default {
  y: "Kính giật lùi chéo về góc dưới phải hai nấc, mỗi nấc nhỏ hẳn đi một cỡ và dấu trừ quất dài ra một cái, tới nấc hai thì tay cầm ra ngoài khung, rồi cả kính trôi về đúng cỡ",
  spec: spec(960, {
    root: { o: "22 22", tx: DI, ty: DI, s: "110S 1.03, 125L 1.03, 265S .9, 325S .91, 465S .8, 540S .805, 790S 1.01, 900S 1" },
    tru: { o: "10.3333 10.3333", sx: "110S .66, 125L .66, 265S 1.22, 335S .74, 465S 1.24, 560S 1.2, 790S .97, 900S 1" },
  }),
  ve: goc.ve,
};
