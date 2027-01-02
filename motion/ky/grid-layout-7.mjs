import { baKhoi } from "./grid-layout-5.mjs";
/** t thanh trên, a ô dưới trái, b ô dưới phải. */
export const O7 = { a: [3.6667, 14.3333, 9.6667, 20.3333], b: [14.3333, 14.3333, 20.3333, 20.3333], t: [3.6667, 3.6667, 20.3333, 9.6667] };
export default {
  y: "Khiêng kiệu: hai ô dưới bước thay nhau, ô trái đội lên thì đầu trái thanh trên chổng cao, ô phải đội lên thì đầu phải chổng, thanh kiệu lắc lư theo ba bước rồi đặt xuống êm",
  ...baKhoi(950, O7, {
    a: { ty: "2S .2, 9S -2.7, 11L -2.7, 17S 0, 26L 0, 33S -2.4, 35L -2.4, 42S 0", r: "2L 0, 9S 8, 11L 8, 17S 0, 26L 0, 33S 7, 35L 7, 42S 0" },
    b: { ty: "14L 0, 21S -2.7, 23L -2.7, 29S 0", r: "14L 0, 21S -8, 23L -8, 29S 0" },
    t: { r: "2S -.5, 9S 12, 11L 12, 21S -12, 23L -12, 33S 10.5, 35L 10.5, 44S -1.5, 52S 0", ty: "2S .2, 9S -.4, 16S .7, 21S -.4, 28S .7, 33S -.4, 41S .5, 50S 0" },
  }),
};
