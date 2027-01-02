import { tang, VE } from "../ky/circle-copy-2.mjs";
export default {
  y: "Bóng trên bạt: bóng nhún sâu rồi bay bổng khỏi góc trên trái, lao xuống làm bạt võng hẳn ra góc dưới, bị hất văng lên lần nữa, lần này bạt đánh võng qua lại dưới bóng như chiếc võng rồi mới đỡ bóng nằm yên",
  spec: tang(1000, {
    bong: {
      dat: "7S 1.5, 9L 1.5, 18O -6.2, 20L -6.2, 28F 4.4, 32O 6.8, 33L 6.8, 42O -2.8, 44L -2.8, 52F .7, 60S 0",
      doc: "7S -.08, 9L -.08, 14O .06, 20S 0, 26L .05, 32O -.15, 33L -.15, 39O .05, 48S 0, 53O -.04, 60S 0", ngang: "7S .05, 9L .05, 14O -.03, 20S 0, 26L -.03, 32O .08, 33L .08, 39O -.03, 48S 0, 53O .02, 60S 0",
    },
    bat: {
      dat: "7S .9, 9L .9, 15O -3.9, 24L -3.6, 27S -1, 32O 4.4, 33L 4.4, 40O -1, 52S .4, 60S 0",
      doc: "26L 0, 32O .17, 33L .17, 39O -.1, 47S .03, 56S 0", ngang: "26L 0, 32O -.06, 33L -.06, 39O .05, 47S -.01, 56S 0",
    },
    lac: "34L 0, 40S 16, 47S -13, 54S 4, 60S 0",
  }),
  ve: VE,
};
