import { phimBam } from "./keys-left-right.mjs";
// Khác keys-left-right (bập bênh nối nhau): đây là ba tiếng rời như gõ nhạc, nhẹ, NẶNG, nhẹ; phím nhả hẳn giữa hai tiếng.
export default {
  y: "Gõ nhạc trên hai phím: chạm khẽ phím dưới một tiếng, rồi dộng phím trên một tiếng nặng làm phím dưới nảy to ra và hai phím mờ hai bên bắn dạt ra, sau cùng chạm khẽ phím dưới thêm một tiếng nhỏ cho dứt câu",
  ...phimBam(920, {
    a: "225L 0, 295S -.12, 385S .85, 470L .85, 590S -.1, 720S 0", b: "20L 0, 110S .5, 160L .5, 245S 0, 375L 0, 425S -.45, 470L -.45, 580S .5, 635L .5, 750S 0",
    da: "60G -.1, 200L -.1, 260S -.27, 390S -.1, 490L -.1, 560S -.26, 660L -.26, 740S -.16, 904L -.16, 920L 0", db: "20O -.05, 110S -.25, 160L -.25, 245S -.16, 365L -.16, 405S -.61, 485L -.61, 580S -.25, 635L -.25, 750S -.16, 904L -.16, 920L 0",
    nga: "375L 0, 430S 2.5, 470L 2.5, 590S -2, 730S 0", vao: "45L 0, 115S .35, 245S 0, 290S .25, 375L .25, 425S -.42, 470L -.42, 590S .1, 750S 0",
  }, true),
};
