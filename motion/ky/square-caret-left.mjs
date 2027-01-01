import { hopCaret } from "./square-caret-down.mjs";
// Tam giác đối xứng trên dưới: mặt trước và mặt sau giống hệt nhau, nên lật quanh trục ngang chỉ cần sy = |cos|, và không bao giờ đọc ra hướng khác.
/** Lật trọn một vòng quanh trục ngang từ a tới b ms, không mỏng hơn `day` để khung nào cũng còn thấy tam giác. */
export const lat = (a, b, day = 0.26) => {
  const g = Math.acos(day) / (2 * Math.PI), P = [0, 1, 2, 3, 4, 5].map((i) => (g * i) / 5), U = [...P, ...P.map((x) => 0.5 - x).reverse(), ...P.slice(1).map((x) => 0.5 + x), ...P.map((x) => 1 - x).reverse()];
  return U.map((u) => `${+(a + (b - a) * u).toFixed(1)}L ${+Math.abs(Math.cos(2 * Math.PI * u)).toFixed(3)}`).join(", ");
};
export const D = "M9.124 12.828 13.1067 15.524C13.7707 15.9733 14.6667 15.4973 14.6667 14.696V9.304C14.6667 8.5027 13.7707 8.0267 13.1067 8.476L9.124 11.172C8.5387 11.568 8.5387 12.432 9.124 12.828Z";
export default {
  y: "Lá bài bị búng: tam giác ngả ra sau, rồi lật tròn một vòng quanh trục ngang trong lúc bay sang trái, mũi dúi vào vách làm vách lồi ra và đẩy hộp dạt theo, thân dồn bẹp rồi trôi về nằm yên",
  ...hopCaret(860, D, {
    h: { o: "12 21.3333", tx: "405L 0, 490O -.85, 530L -.85, 690S .25, 810G 0", r: "405L 0, 500O -2, 530L -2, 690S .7, 810G 0" },
    trai: "400L 0, 475O 1.1, 525L 1.1, 660S -.25, 770S 0",
  }, {
    o: "8.685 12", tx: "165S 1.5, 185L 1.5, 410G -3.1, 485S -4.2, 525L -4.25, 720S .3, 830G 0",
    r: "165S 11, 185L 11, 390S 0", sy: lat(185, 400), sx: "405L 1, 480O .8, 525L .8, 640S 1.06, 760G 1",
  }),
};
