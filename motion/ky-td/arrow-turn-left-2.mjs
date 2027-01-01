import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-turn-left-2.mjs";
import { khopCua } from "../ky/arrow-turn-down-2.mjs";
const DUR = 1150;
export default {
  y: "Xe bẻ lái gấp mất kiểm soát: trôi lùi, mũi chếch hẳn lên, giật vô lăng làm cả thân quật sâu xuống dưới, lốp bám lại hất mũi lên và phóng vọt ra ngoài khung bên trái, rồi lắc nhẹ trôi lùi về làn",
  spec: spec(DUR, khopCua(DUR, HINH, {
    mui: "183.33S -5.8, 250L -5.8, 400F -1, 433.33O 0, 600F 2.4, 666.67O 2.8, 883.33S -.8, 1050S 0", x: "183.33S 1.4, 400S 0, 483.33L 0, 600F -2.8, 666.67O -3.2, 883.33S .4, 1033.33S 0",
    gocM: "183.33S 18, 250L 18, 383.33F -21, 433.33O -25, 616.67S 11, 783.33S -5, 966.67S 1.5, 1066.67S 0", gocD: "266.67L 0, 433.33S -12, 616.67S 12, 800S -3, 966.67S 0",
    lac: "183.33S 4, 283.33O -8, 383.33S -5, 450S 14, 616.67S -8, 800S 3, 966.67S 0"
  }), { tron: true }),
  ve: goc.ve,
};
