import { baKhoi } from "./grid-layout-5.mjs";
/** t cột cao bên trái, a ô phải trên, b ô phải dưới. */
export const O6 = { a: [14.3333, 3.6667, 20.3333, 9.6667], b: [14.3333, 14.3333, 20.3333, 20.3333], t: [3.6667, 3.6667, 9.6667, 20.3333] };
export default {
  y: "Bao cát: ô phải trên thu về rồi thụi một cú vào đầu cột, cột ngật sang trái, ô phải dưới thụi bồi vào chân cột làm cột lật ngả về phía kia, rồi cột đu về đứng thẳng",
  ...baKhoi(900, O6, {
    a: { tx: "6S 1.4, 7L 1.4, 11F -1.6, 14O -2.3, 18L -2.3, 25S -.2, 31O 1.9, 33L 1.9, 42S -.2, 50S 0", r: "7L 0, 13O -6, 18L -6, 25S 0" },
    b: { tx: "11L 0, 16O 2.2, 20L 2.2, 25F -1.4, 28O -2.3, 32L -2.3, 42S .3, 50S 0", r: "21L 0, 27O 6, 32L 6, 39S 0" },
    t: { r: "6S 1, 11L 1, 15O -15, 18L -15, 24S -3, 25L -3, 30O 15, 33L 15, 42S -4, 50S 0" },
  }),
};
