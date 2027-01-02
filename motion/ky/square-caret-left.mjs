import { hopCaret, roi } from "./square-caret-down.mjs";
// Tam giác đối xứng trên dưới: mặt trước và mặt sau giống hệt nhau, nên lật quanh trục ngang chỉ cần sy chạm đáy rồi mở lại, và không bao giờ đọc ra hướng khác.
/** Lật nửa vòng (úp mặt) quanh trục ngang từ a tới b ms; mỏng nhất là `day` nên khung nào cũng còn đọc ra tam giác. */
export const lat = (a, b, day = 0.37, n = 14) => Array.from({ length: n + 1 }, (_, i) => `${+(a + ((b - a) * i) / n).toFixed(1)}L ${+(day + (1 - day) * Math.abs(Math.cos((Math.PI * i) / n))).toFixed(3)}`).join(", ");
export const D = "M9.124 12.828 13.1067 15.524C13.7707 15.9733 14.6667 15.4973 14.6667 14.696V9.304C14.6667 8.5027 13.7707 8.0267 13.1067 8.476L9.124 11.172C8.5387 11.568 8.5387 12.432 9.124 12.828Z";
export default {
  y: "Lá bài bị búng: tam giác ngả ra sau, rồi lật úp nửa vòng quanh trục ngang trong lúc bay sang trái, mũi dúi vào vách đẩy vách lồi ra, hộp dạt theo, thân dồn bẹp rồi trôi về nằm yên",
  ...hopCaret(860, D, {
    h: { o: "12 21.3333", tx: "405L 0, 490O -.85, 530L -.85, 690S .25, 810G 0", r: "405L 0, 500O -2, 530L -2, 690S .7, 810G 0" },
    trai: "399L 0, 473O 1.1, 525L 1.1, 660S -.25, 770S 0",
  }, {
    o: "8.685 12", tx: `160S 1.35, 175L 1.35, ${roi(175, 1.35, 406, -3)}, 486O -4.2, 525L -4.2, 720S .3, 830G 0`,
    r: "160S 11, 175L 11, 390S 0", sy: lat(185, 390), sx: "405L 1, 480O .8, 525L .8, 640S 1.06, 760G 1",
  }),
};
