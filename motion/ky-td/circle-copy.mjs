import { nap, VE } from "../ky/circle-copy.mjs";
export default {
  y: "Nồi trào: nồi thắt bụng, sôi bùng lên thổi bay cái nắp ra góc trên, nắp ngửa hẳn ra chao trên không, rồi rơi sập xuống miệng làm nồi bẹp lún xuống góc, dội lên rồi yên",
  spec: nap(1000, {
    nap: {
      tx: "8S 1, 11L 1, 23O -4.4, 28L -4.4, 37F 2.5, 40O 3.7, 49S -.8, 58S 0", ty: "8S 1, 11L 1, 23O -4.4, 28L -4.4, 37F 2.5, 40O 3.7, 49S -.8, 58S 0",
      r: "8S 4, 11L 4, 24S -38, 27S -38, 38S 8, 42S 0",
    },
    noi: {
      dat: "8S .9, 11L .9, 16O -2, 23S -1.9, 30S -2, 36L -1, 41O 3.4, 51S -.5, 59S 0", doc: "8S -.1, 11L -.1, 16O .09, 23S -.02, 30S 0, 36L 0, 41O -.15, 51S .04, 59S 0", ngang: "8S .05, 11L .05, 16O .02, 23S 0, 36L 0, 41O .08, 51S -.02, 59S 0",
    },
  }),
  ve: VE,
};
