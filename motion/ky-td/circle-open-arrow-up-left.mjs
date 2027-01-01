import goc, { H, quatDuoi } from "../ky/circle-open-arrow-up-left.mjs";
import { vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060, LAC = "340L 0, 445O -13, 530L -12, 640O 10, 800S -2.5, 950G 0";
export default {
  y: "Mũi tên là dùi chiêng cắm đuôi ở miệng vòng: quật sang trái gõ văng cả chiêng đi, dội lại quật nốt sang phải gõ nhát nữa, chiêng bay ngược về bên kia, nghiêng bên này bên nọ rồi lắc về đứng yên",
  spec: spec(DUR, vongTen(DUR, H, {
    ...quatDuoi(DUR, "185S 8, 215L 8, 340F -16.4, 372L -16.4, 530S 17, 562L 17, 750S -4, 930G 0"),
    cup: "215L 0, 325F 5, 375O 0, 515F -5, 570O 0",
    ngang: "185S 1, 215L 1, 335G .6, 445O -4.4, 480L -4.4, 530G -3, 645O 3, 800S -.7, 960G 0", xoay: LAC, nga: LAC,
    be: "335L 1, 390O .955, 485S 1.03, 525L 1.03, 580O .97, 700S 1.02, 860G 1", doc: "335L 1, 390O 1.04, 485S .975, 525L .975, 580O 1.03, 700S .985, 860G 1",
    g2: "185S 21, 215L 21, 335L 25, 410O 42, 520S 20, 640G 36, 800G 22, 950G 24.44",
  }), { tron: true }),
  ve: goc.ve,
};
