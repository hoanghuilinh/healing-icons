import { hopCaret, roi } from "./square-caret-down.mjs";
export const D = "M11.172 9.124 8.476 13.1066C8.0267 13.7707 8.5027 14.6667 9.304 14.6667H14.696C15.4973 14.6667 15.9733 13.7707 15.524 13.1066L12.828 9.124C12.432 8.5386 11.568 8.5386 11.172 9.124Z";
export default {
  y: "Phao nổi: tam giác bị dìm xuống một chút, tuột tay thì vọt lên húc trần, trần đội vồng nhấc hộp lên, rồi phao và hộp cùng lắc lư bập bềnh ngược nhịp nhau, nhỏ dần rồi lặng",
  ...hopCaret(980, D, {
    h: { ty: "190S .4, 318L .2, 410S -1.3, 440L -1.3, 590S .7, 745S -.35, 890S 0", r: "440L 0, 590S 3.5, 745S -2.5, 890S 0" },
    tren: "320L 0, 390O .9, 430L .9, 560S -.25, 680S 0",
  }, {
    o: "12 13.5", ty: `180S 1.5, 205L 1.5, ${roi(205, 1.5, 322, -2.8)}, 390O -4.7, 428L -4.7, 590S 1.2, 745S -.7, 880S .2, 960G 0`,
    r: "180S -4, 322S 0, 425L 0, 560S -12, 715S 9, 850S -3, 960G 0", sy: "180S .9, 205L .9, 290S 1.1, 322L 1.04, 390O .84, 425L .84, 540S 1.05, 680G 1",
  }),
};
