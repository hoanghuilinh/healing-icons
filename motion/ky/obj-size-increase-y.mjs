import { deo, Y } from "./obj-size-increase-x.mjs";
export default {
  y: "Ổ bánh trong lò: bột xẹp lõm xuống, mũi trên lún theo, rồi mũ bánh vồng lên từ giữa đội mũi trên bật vọt, đáy bánh nở theo sau ấn mũi dưới dạt xuống, hai vai dâng lên cuối cùng thành ổ dày gần gấp đôi, nguội thì xẹp về",
  ...deo(960, {
    ...Y, chieu: -1, nac: [0.25, 0.2, 0.2, 0.25, 0.25, 0.25],
    khoi: {
      w: "150S .5, 180L .5, 400S -.9, 570L -.9, 760G .25, 880G 0", t: "150S -.45, 180L -.45, 330S 1.2, 460S 2.3, 570L 2.3, 760G -.25, 880G 0", k: "150S -.7, 180L -.7, 330S 1.5, 460S .25, 570L .25, 680S 0",
      b: "260L 0, 430S 2.2, 570L 2.2, 760G -.2, 880G 0", m: "260L 0, 365S .9, 460S .25, 570L .25, 680S 0",
    },
    mui: {
      0: { ra: "150S -1.9, 228L -1.9, 370O .8, 570L .8, 770G -.35, 900G 0", xoe: "150S -4, 228L -4, 345O 14, 570L 14, 760G -2, 890G 0" },
      2: { ra: "150S -.7, 325L -.7, 450O .8, 570L .8, 770G -.3, 900G 0", xoe: "325L 0, 430O 14, 570L 14, 760G -2, 890G 0" },
    },
  }),
};
