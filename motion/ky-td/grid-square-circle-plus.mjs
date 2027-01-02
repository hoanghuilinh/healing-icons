import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
import { dayChuyen, lun } from "../ky/grid-square-circle-plus.mjs";
// Ô vuông dưới đáp xuống lúc đã lộn 90 độ, nên "nóc" của nó lúc ấy là cạnh trái gốc.
const N = 66, PHIC = "28L 0, 31O 1.1, 38S -.2, 45S 0";
export default {
  y: "Ném bóng bowling: cục tròn lùi hẳn ra khỏi mép trái rồi lăn vụt sang đập ô vuông dưới lộn nhào một vòng góc, góc ô hất dấu cộng quay tít bay khỏi nóc, cánh cộng quét trúng ô vuông trên làm nó nghiêng người văng ra ngoài mép trái",
  ...dayChuyen(1100, {
    d: { tx: "8S -5.3, 10L -5.3, 17F 2, 19L 2, 29S -.6, 38S 0", ...lun(N, "8S .5, 10S .5, 15S -.4, 17S 0, 19O .9, 25S -.2, 32S 0") },
    c: { tx: "17L 0, 23O 2.4, 27L 2.4, 37S -.3, 45S 0", ty: "17L 0, 23S -1.5, 29S 0", r: "17L 0, 29S 94, 36S 90", x0: PHIC, y0: nhan(-.45, PHIC), y1: nhan(.45, PHIC) },
    b: { ty: "22L 0, 32O -4.9, 34L -4.9, 43F .5, 51S 0", tx: "22L 0, 29S -3, 37L -3, 46S 0", r: "22L 0, 44S 276, 51S 270" },
    a: { tx: "5S .3, 10S 0, 28L 0, 35O -3.4, 36L -3.4, 47S .5, 55S 0", r: "27L 0, 34O -16, 47S 4, 55S 0", ty: "28L 0, 35O -1.3, 36L -1.3, 46S 0" },
  }),
};
