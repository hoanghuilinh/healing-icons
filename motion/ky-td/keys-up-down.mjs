import { phimBam } from "../ky/keys-left-right.mjs";
export default {
  y: "Gõ nhạc trên hai phím: chạm khẽ phím dưới một tiếng, phím trên nhấc cao rồi bị dộng một tiếng nặng làm phím dưới nảy to văng xuống và hai phím mờ bắn dạt hẳn ra hai bên, sau cùng chạm khẽ phím dưới thêm một tiếng nhỏ cho dứt câu",
  ...phimBam(980, {
    a: "215L 0, 300S -.35, 405S .93, 500L .93, 630S -.3, 780S 0", b: "110S .6, 170L .6, 260S 0, 400L 0, 445S -.9, 500L -.9, 625S .6, 685L .6, 810S 0",
    da: "215L 0, 300S 2, 405S -.6, 500L -.6, 630S .5, 780S 0", db: "110S -.2, 170L -.2, 260S 0, 400L 0, 445S 2.1, 500L 2.1, 625S -.2, 685L -.2, 810S 0",
    nga: "400L 0, 455S 7, 500L 7, 630S -4, 790S 0", vao: "45L 0, 120S .35, 260S 0, 400L 0, 455S -2.4, 500L -2.4, 640S .1, 810S 0",
  }, true),
};
