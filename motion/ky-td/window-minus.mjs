import { spec } from "./_td.mjs";
import goc, { boGoc, truGiuaCua } from "../ky/window-minus.mjs";
const DUR = 900;
export default {
  y: "Dấu trừ co về giữa, cửa sổ nhấc bổng rướn cao, rồi dấu trừ bật dài ra thì cửa sổ rơi sập xuống dưới, bẹp lùn và hẹp hẳn lại như thu vào thanh tác vụ, hai chấm nháy lần lượt, rồi cửa sổ bật vọt cao lên và đậu về chỗ",
  spec: spec(DUR, {
    ...boGoc(DUR, {
      trai: "160O -.6, 225L -.6, 405S 2.3, 475L 2.3, 650G -.9, 800G 0", phai: "160O .6, 225L .6, 405S -2.3, 475L -2.3, 650G .9, 800G 0",
      tren: "160O -3, 225L -3, 405S 9.4, 475L 9.4, 650G -3.4, 810G 0", day: "160O -1.6, 225L -1.6, 405S 4.5, 475L 4.5, 650G -1.8, 810G 0", n1: 440, n2: 520,
    }),
    ...truGiuaCua(DUR, [[0, "L", 8.6667, 15.3333], [160, "O", 10.9, 13.1], [200, "L", 10.9, 13.1], [355, "S", 7.8, 16.2], [475, "L", 7.8, 16.2], [640, "G", 8.9, 15.1], [780, "G", 8.6667, 15.3333]], "160O -2.2, 225L -2.2, 405S 7.65, 475L 7.65, 650G -2.6, 810G 0"),
  }, { tron: true }),
  ve: goc.ve,
};
