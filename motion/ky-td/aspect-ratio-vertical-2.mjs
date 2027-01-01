import goc, { nhay } from "../ky/aspect-ratio-vertical-2.mjs";
// Nhảy cao thật, giữa không trung khung chao người sang phải rồi đáp thẳng.
export default {
  y: "Khung ngồi thụp thật thấp, bật vươn dài vọt khỏi mặt đất, lửng lơ co chân chao người sang một bên rồi rơi xuống đứng lại",
  spec: nhay(1060, {
    dau: "220S 6.4, 265L 6.4, 460S -4.1, 625L -4.1, 800S 1.2, 1000G 0", chan: "385L 0, 575S -6.8, 625L -6.8, 785S 0",
    eo: "220S -2.2, 265L -2.2, 440S 2, 600S -.2, 805S -1, 1000G 0", ngang: "220S -2.2, 265L -2.2, 440S .9, 600S -.5, 805S -1, 1000G 0",
    ngamDau: "210S 6.7, 260L 6.7, 455S -4.5, 618L -4.5, 795S 1.6, 1000G 0", ngamChan: "370L 0, 560S -7.3, 612L -7.3, 780S .5, 990G 0",
    ca: { r: "420L 0, 620S 8, 800S 0" },
  }),
  ve: goc.ve,
};
