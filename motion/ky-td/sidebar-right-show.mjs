import { khiengTu } from "../ky/sidebar-right-show.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Khiêng tủ: mũi V giật sang trái ra hiệu, vách như cái tủ nặng bước theo, đầu vách ngả sang trái trước kéo cả hộp chúi nghiêng, rồi chân vách lê theo vượt lên làm hộp xê hẳn sang trái và thẳng lại, thanh bên rộng gần gấp đôi, giữ một nhịp rồi vách trượt về, hộp lùi về chỗ",
  ...gon(khiengTu(1000, {
    dau: "130S .7, 180L .7, 300S -2.1, 350L -2.1, 480S -4.3, 620L -4.3, 805G .45, 950S 0", chan: "130S .7, 225L .7, 420S -4.5, 500S -4.3, 628L -4.3, 813G .45, 955S 0",
    mui: { tx: "130S .9, 145L .9, 235O -1.1, 300S -.9, 305L -.9, 390O -2, 630L -2, 825G .3, 960S 0", cup: "145L 0, 225O 9, 300S 0, 400O 9, 510S 0" },
    ca: { o: "2.3333 21.3333", r: "130S .8, 180L .8, 305S -6.5, 350L -6.5, 455F 0, 510O 1.2, 620S 0", tx: "180L 0, 300S -1, 350L -1, 455S -3.2, 630L -3.2, 820G .4, 950S 0" },
  })),
};
