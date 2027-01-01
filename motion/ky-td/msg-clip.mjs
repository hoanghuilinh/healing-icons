import { spec } from "./_td.mjs";
import goc, { duMep } from "../ky/msg-clip.mjs";
const DUR = 1000;
export default {
  y: "Kẹp tuột xuống đáy rồi quăng mình trượt vượt lên tận trên đỉnh mép tròn, lơ lửng một nhịp, sức nặng kéo nó đổ ào trở xuống qua đà, bong bóng bị lôi lăn hẳn sang hai bên rồi đứng yên",
  spec: spec(DUR, duMep(DUR, {
    quanh: "130S 13, 145L 13, 370S -96, 410L -96, 610S 15, 760G -7, 900G 0",
    lac: "130S 15, 145L 15, 375S -84, 425L -84, 625S 27, 780G -11, 930G 0",
    ra: "145L 0, 370S .9, 410L .9, 600S 0",
    than: { r: "145S 6, 170L 6, 410S -24, 455L -24, 655S 20, 800G -6, 950G 0", tx: "145L 0, 390S -2, 450L -2, 650S 1.2, 800G -.2, 950G 0" },
    hep: [4, 16], khe: 1.8, v: 3.6,
  }), { tron: true }),
  ve: goc.ve,
};
