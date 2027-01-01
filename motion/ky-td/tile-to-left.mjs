import { xo, gon } from "../ky/tile-to-bottom.mjs";
import { rung } from "../ky/square-chevron-left.mjs";
export default {
  y: "Cửa kéo nặng: mũi tên lùi lại, cửa hé theo sau, rồi mũi tên lao tới thúc cửa trượt đóng sầm, vách trái ưỡn hẳn ra, cả phòng bị lôi chúi sang trái rồi lắc qua lắc lại tắt dần, cửa dội hé rộng rồi tự khép",
  ...gon(xo(960, "trai", {
    h: { tx: rung(345, -2.3, 3, 110), r: "345L 0, 425O -3, 470L -3, 620S 1.2, 760S -.4, 880S 0" },
    tam: { o: "5.3333 12", di: "60L 0, 185S -.95, 246L -.95, 272L -.1, 350L 2.6, 465L 2.6, 610S -1.5, 770S .3, 880S 0", sx: "342L 1, 392O .68, 465S .86, 570S 1.12, 710S 1", sy: "342L 1, 392O 1.1, 465S 1.04, 570S .96, 710S 1" },
    phong: { vong: "348L 0, 395O .7, 465L .7, 610S -.4, 740S 0" },
    ten: { mui: "155S -1.45, 200L -1.45, 250F -.3, 350L 4, 365L 6, 465L 6, 640S -1.3, 800S .3, 910S 0", duoi: "155S -.8, 205L -.8, 262F -.2, 365L 3.1, 405O 3.6, 475L 3.6, 650S -.8, 810S .2, 910S 0", cup: "200L 0, 255F 8, 380O -14, 465L -14, 640S 6, 800S 0" },
    nac: [0.3, 0.25, 1, 1],
  })),
};
