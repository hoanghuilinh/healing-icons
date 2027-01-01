import { gocTheo } from "../ky/arrow-corner-bottom-left.mjs";
import goc, { HUONG } from "../ky/arrow-corner-bottom-right.mjs";
export default {
  y: "Góc là cái bản lề há rộng lùi về sau, rồi chồm tới ngoạm phập như mỏ kẹp, nhánh dưới đập sau một chút, dội mở ra và lùi về chỗ",
  spec: gocTheo(880, HUONG, {
    q: 18.5, luoi: [200, 640],
    ga: "170S -13, 200L -13, 385F 17, 435L 17, 600O -7, 810G 0",
    gb: "185S -13, 220L -13, 410F 17.5, 450L 17.5, 625O -7, 830G 0",
    a: "170S -.8, 200L -.8, 385F .8, 435L .8, 600O -.3, 810G 0", b: "185S -.8, 220L -.8, 410F .8, 450L .8, 625O -.3, 830G 0",
    root: { tx: "175S -1.9, 205L -1.9, 395F 2.6, 445L 2.6, 615O -.5, 820G 0", ty: "175S -1.9, 205L -1.9, 395F 2.6, 445L 2.6, 615O -.5, 820G 0" },
  }),
  ve: goc.ve,
};
