import { xo, gon } from "./tile-to-bottom.mjs";
import { rung } from "./square-chevron-left.mjs";
// ===== tile-to-left: cửa kéo =====
export default {
  y: "Cửa kéo: mũi tên lùi lại, cánh cửa hé theo sau, rồi mũi tên lao tới thúc cửa trượt một mạch đóng sầm vào vách trái, cả phòng rung bần bật, cửa dội hé ra rồi tự khép nhẹ về chỗ",
  ...gon(xo(880, "trai", {
    tam: { o: "5.3333 12", di: "60L 0, 180S -.85, 236L -.85, 262L -.1, 335L 1.95, 430L 1.95, 560S -1.2, 720S .2, 820S 0", sx: "325L 1, 372O .72, 435S .86, 530S 1.08, 660S 1", sy: "325L 1, 372O 1.07, 435S 1.03, 530S .98, 660S 1" },
    phong: { vong: "330L 0, 375O .2, 440L .2, 570S -.2, 680S 0" },
    h: { tx: rung(332, -0.26, 3) },
    ten: { mui: "150S -1.35, 190L -1.35, 238F -.24, 335L 3, 350L 5, 430L 5, 590S -.9, 740S .2, 840S 0", duoi: "150S -.75, 195L -.75, 250F -.2, 350L 2.6, 385O 2.9, 440L 2.9, 600S -.6, 750S .15, 840S 0", cup: "190L 0, 245F 6, 360O -10, 430L -10, 590S 4, 740S 0" },
    nac: [0.2, 0.2, 1, 1],
  })),
};
