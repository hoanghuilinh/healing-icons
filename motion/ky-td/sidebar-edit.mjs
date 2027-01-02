import { keLe } from "../ky/sidebar-edit.mjs";
const X = 11.9, V = (d) => +(8.3333 - X + d).toFixed(4);
export default {
  y: "Kẻ lại lề: bút ghé ngòi vào đáy hộp rồi kéo một nét thẳng lên tận nóc, nét tới đâu lề cũ biến mất tới đó, khoang trái rộng ra dần từ dưới lên, đà kéo lôi cả hộp bay bổng lên, rồi hộp rơi xuống, bút nhấc đi và lề bật về chỗ cũ",
  ...keLe(1060, {
    x: X, ke: 140, xong: 430,
    but: { tx: "135S -2.1, 490L -2.1, 745G .5, 900S 0", ty: "135S -1.3, 150L -1.3, 430G -14.4, 495L -14.4, 745G .4, 900S 0", r: "135S -8, 150L -8, 415G 84, 495L 84, 750G -4, 910S 0" },
    buong: `500L 0, 625G ${V(-0.8)}, 740S ${V(0.3)}, 860S ${V(0)}`,
    mep: "190L 1, 260S .3, 330L .3, 430S 1, 520L 1, 580S .3, 620L .3, 710S 1", kin: "0L 1, 250L 1, 430G 0, 505L 0, 630G 1",
    ca: { ty: "150L 0, 270S -1.2, 470O -5.8, 495L -5.8, 660F .9, 780S -.3, 900S 0", tx: "500L 0, 630S -1, 760S .3, 900S 0", r: "150L 0, 440S -4, 500L -4, 660S 1, 800S 0" },
  }),
};
