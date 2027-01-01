import { hopCaret } from "../ky/square-caret-down.mjs";
import { D, lat } from "../ky/square-caret-left.mjs";
export default {
  y: "Lá bài bị búng mạnh: tam giác ngả ra sát vách phải, lật tròn một vòng quanh trục ngang trong lúc bay sang trái, mũi dúi vào vách làm vách lồi hẳn ra, hộp ngả theo và văng khỏi khung, rồi chao lại và tam giác trôi về nằm yên",
  ...hopCaret(1000, D, {
    h: { o: "12 21.3333", tx: "170S .6, 190L .6, 425S 0, 530O -3.5, 565L -3.5, 760S .9, 920G 0", r: "425L 0, 540O -6, 570L -6, 760S 2.5, 920G 0" },
    trai: "424L 0, 510O 1.4, 560L 1.4, 710S -.4, 840S 0",
  }, {
    o: "8.685 12", tx: "180S 2.7, 200L 2.7, 434G -3.1, 525S -4.3, 560L -4.3, 790S .6, 940G 0",
    r: "180S 13, 200L 13, 410S 0", sy: lat(200, 426), sx: "430L 1, 520O .78, 560L .78, 690S 1.08, 840G 1",
  }, 0.16),
};
