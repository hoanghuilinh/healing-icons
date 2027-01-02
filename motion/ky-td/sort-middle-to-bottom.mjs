import { dayThung, HINH, veThung } from "../ky/sort-middle-to-bottom.mjs";
const B = dayThung(950, {
  cong: "13S 5.2, 17L 5.2, 24F -2.2, 27L -2.2, 36S .6, 46S 0", duoi: "13S 5, 17L 5, 25F -3, 28L -3, 40S .5, 50S 0", mui: "13S 1.8, 17L 1.8, 25F -4.4, 29L -4.4, 43S .5, 53S 0", vong: "13S 1.4, 17L 1.4, 22S -.7, 28S 0",
  gach: { o: "5.6667 19", tx: "23.5L 0, 30O -4.6, 36L -4.6, 48S .2, 54S 0", r: "23.5L 0, 30O 8, 36L 8, 46S -2, 54S 0" },
});
export default {
  y: "Dây thừng bị kéo căng như dây ná: khúc cong bị lôi hẳn ra ngoài mép phải, đuôi và mũi bị kéo theo, rồi buông phựt, mũi bắn vọt sang trái húc mẩu gạch trượt văng ra ngoài mép, dây rung một cái rồi về chỗ",
  spec: B.spec, ve: veThung(B.nac, 1, HINH),
};
