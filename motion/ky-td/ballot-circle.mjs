import { nutDai } from "../ky/ballot-circle.mjs";
export default {
  y: "Hai nút của chiếc đài cơ: nút trên bật phồng lên bắn dòng của nó vọt dài quá khung, nút dưới bị ấn thụt và dòng dưới rút còn một mẩu, rồi cạch một cái hai nút đổi vai, sau đó cả hai nhả về bằng nhau",
  ...nutDai(940, {
    nut: ["95S .92, 215O 1.16, 290L 1.16, 430G .76, 535L .76, 730S 1.07, 870S 1", "95L 1, 210O .87, 325L .87, 460O 1.3, 545L 1.3, 750S .94, 880S 1"],
    dai: ["95S -.8, 120L -.8, 250O 2, 295L 2, 430G -3.4, 535L -3.4, 745S .7, 880S 0", "95L 0, 220O -1.8, 345L -1.8, 510O 4.8, 560L 4.8, 770S -.7, 890S 0"],
    day: ["120L 0, 230O .3, 295L .3, 430G -.6, 535L -.6, 745S 0", "95L 0, 220O -.3, 345L -.3, 475O .5, 560L .5, 765S 0"],
  }),
};
