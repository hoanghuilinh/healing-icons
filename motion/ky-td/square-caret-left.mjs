import { hopCaret, roi } from "../ky/square-caret-down.mjs";
import { D, lat } from "../ky/square-caret-left.mjs";
export default {
  y: "Lá bài bị búng mạnh: tam giác ngả ra sau, lật úp nửa vòng quanh trục ngang trong lúc bay sang trái, mũi dúi vào vách đẩy vách lồi hẳn ra, hộp ngả theo và văng khỏi khung, rồi chao lại và tam giác trôi về nằm yên",
  ...hopCaret(1000, D, {
    h: { o: "12 21.3333", tx: "420L 0, 530S -3.5, 565L -3.5, 760S .9, 920G 0", r: "420L 0, 540S -6, 570L -6, 760S 2.5, 920G 0" },
    trai: "411L 0, 495O 1.4, 560L 1.4, 710S -.4, 840S 0",
  }, {
    o: "8.685 12", tx: `165S 1.5, 185L 1.5, ${roi(185, 1.5, 421, -2.95)}, 512O -4.5, 560L -4.5, 790S .6, 940G 0`,
    r: "165S 13, 185L 13, 405S 0", sy: lat(195, 405), sx: "420L 1, 505O .78, 560L .78, 690S 1.08, 840G 1",
  }, 0.16),
};
