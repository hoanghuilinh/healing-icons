import { spec } from "./_td.mjs";
import goc, { boGoc, truGiuaCua } from "../ky/window-minus.mjs";
const DUR = 950;
export default {
  y: "Dấu trừ co về giữa, cửa sổ nhấc bổng rướn cao, rồi dấu trừ bật dài ra thì cửa sổ rơi sập xuống dưới, lùn và hẹp lại như thu vào thanh tác vụ, rồi cửa sổ bật vọt cao lên, hai chấm nháy lần lượt và cửa sổ đậu về chỗ",
  spec: spec(DUR, {
    ...boGoc(DUR, {
      trai: "160O -.6, 225L -.6, 405S 1.6, 475L 1.6, 655G -.9, 815G 0", phai: "160O .6, 225L .6, 405S -1.6, 475L -1.6, 655G .9, 815G 0",
      tren: "160O -3, 225L -3, 405S 8, 475L 8, 655G -3.4, 815G 0", day: "160O -1.6, 225L -1.6, 405S 4.4, 475L 4.4, 655G -1.8, 815G 0", n1: 555, n2: 635,
    }),
    ...truGiuaCua(DUR, [[0, "L", 8.6667, 15.3333], [160, "O", 10.9, 13.1], [200, "L", 10.9, 13.1], [300, "S", 7.4, 16.6], [370, "G", 8.5, 15.5], [475, "L", 8.5, 15.5], [655, "G", 8.8, 15.2], [815, "G", 8.6667, 15.3333]], "160O -2.2, 225L -2.2, 405S 8.1, 475L 8.1, 655G -2.6, 815G 0"),
  }, { tron: true }),
  ve: goc.ve,
};
