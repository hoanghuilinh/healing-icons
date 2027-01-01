import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-from-corner-bottom-right.mjs";
import { tenRoiGoc } from "../ky/arrow-from-corner-bottom-left.mjs";
const DUR = 1000;
// Lúc đang kéo: đuôi đi cùng góc, duoi = di - 5,3.
export default {
  y: "Mũi tên vươn đuôi móc vào góc khung, giật một cái chưa đứt bị kéo ngược lại, lấy sức lôi cái thứ hai dài hết cỡ, hai cạnh góc toạc rộng, rồi rứt phựt: mũi tên văng ra ngoài vẫy đuôi, góc khung bật ngược cụp mạnh, rung mấy nhịp",
  spec: spec(DUR, tenRoiGoc(DUR, HINH, {
    tam: 7,
    ten: { mui: "140S -1, 170L -1, 285S 2.5, 365S .6, 530G 4.4, 615O 6.6, 710L 6.6, 870S -.9, 980S 0", duoi: "140S -5.3, 170L -5.3, 285S -2.9, 365S -4.5, 530G -1.1, 635O 3.3, 710L 3.3, 870S -.9, 980S 0", nghieng: "530L 0, 600S 9, 690S -7, 780S 4, 870S -2, 960S 0", cup: "170L 0, 285S 7, 365S 2, 530G 12, 620O -5, 760S 2, 960S 0" },
    goc: { di: "170L 0, 285S 2.4, 365S .8, 530G 4.2, 635O -2.5, 755S 1.3, 865S -.6, 970S 0", khep: "170L 0, 285S -10, 365S -3, 530G -18, 635O 14, 745S -8, 855S 4, 965S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
