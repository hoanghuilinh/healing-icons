import { nutDai } from "../ky/ballot-circle.mjs";
export default {
  y: "Hai nút của chiếc đài cơ: nút trên bật phồng lên bắn dòng của nó vọt dài quá khung, nút dưới bị ấn thụt và dòng dưới rút còn một mẩu, rồi cạch một cái hai nút đổi vai, sau đó cả hai nhả về bằng nhau",
  ...nutDai(940, {
    nut: ["100S .9, 235O 1.3, 335L 1.3, 475G .76, 565L .76, 730S 1.07, 870S 1", "100L 1, 225O .78, 340L .78, 480O 1.3, 570L 1.3, 750S .94, 880S 1"],
    dai: ["100S -1, 130L -1, 290O 4.4, 340L 4.4, 480G -4.4, 565L -4.4, 745S .7, 880S 0", "100L 0, 240O -4.4, 370L -4.4, 530O 4.4, 580L 4.4, 770S -.7, 890S 0"],
    day: ["125L 0, 255O .5, 340L .5, 475G -.6, 565L -.6, 745S 0", "100L 0, 235O -.6, 370L -.6, 500O .5, 580L .5, 765S 0"],
  }),
};
