import { baKhoi } from "./grid-layout-5.mjs";
/** t thanh trên, a ô dưới trái, b ô dưới phải. */
export const O7 = { a: [3.6667, 14.3333, 9.6667, 20.3333], b: [14.3333, 14.3333, 20.3333, 20.3333], t: [3.6667, 3.6667, 20.3333, 9.6667] };
const chan = "9S 1.7, 11L 1.7, 17O -1.8, 33L -1.8, 39F 1.2, 48S 0";
export default {
  y: "Cử tạ: hai ô dưới khuỵu thấp dưới thanh trên, rướn vọt lên nâng bổng cả thanh, giữ trên cao thanh run nghiêng qua nghiêng lại, rồi thả rơi làm hai ô bẹp xuống đỡ và nẩy về",
  ...baKhoi(950, O7, {
    a: { y0: chan }, b: { y0: chan },
    t: { r: "18L 0, 22S 3.5, 27S -3.5, 31S 2.5, 35S 0", ty: "9S 1.8, 11.8L 1.8, 18O -2.1, 33L -2.1, 39F 1.4, 48S -.3, 55S 0" },
  }),
};
