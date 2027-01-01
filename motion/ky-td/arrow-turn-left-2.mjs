import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-turn-left-2.mjs";
import { khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1150;
export default {
  y: "Xe bẻ lái gấp mất kiểm soát: trôi lùi, mũi chếch hẳn lên, giật vô lăng làm cả thân quật sâu xuống dưới, lốp bám lại hất mũi lên và phóng vọt ra ngoài khung bên trái, rồi lắc nhẹ trôi lùi về làn",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "190S -5.8, 250L -5.8, 400F -1, 440O 0, 600F 2.4, 660O 2.8, 880S -.8, 1050S 0", x: "190S 1.4, 400S 0, 480L 0, 600F -2.8, 660O -3.2, 880S .4, 1040S 0",
    gocM: "190S 18, 255L 18, 385F -21, 435O -25, 610S 11, 790S -5, 960S 1.5, 1070S 0", gocD: "260L 0, 435S -12, 620S 12, 800S -3, 960S 0",
    lac: "190S 4, 280O -8, 380S -5, 450S 14, 620S -8, 800S 3, 960S 0"
  }), { tron: true }),
  ve: goc.ve,
};
