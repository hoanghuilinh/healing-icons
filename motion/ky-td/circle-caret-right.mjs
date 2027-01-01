import goc, { T } from "../ky/circle-caret-right.mjs";
import { nhipTam, DAY } from "../ky/circle-caret-down.mjs";
export default {
  y: "Như nút phát trên máy: cả đĩa bị ấn lún thật sâu, tam giác thụt hẳn vào, nhả ra thì đĩa bung phồng quá cỡ, tam giác nhoài dài mũi húc thành phải đẩy cả đĩa chạy tới, đĩa phanh lại trước, tam giác dồn lên rồi cùng lùi về",
  spec: nhipTam(T, 1040, {
    chan: DAY,
    x: "175S -1.5, 225L -1.5, 395S 4.1, 515S 8, 545L 8, 880S -.6, 1020G 0",
    dai: "175S -.2, 225L -.2, 320S .2, 395S .02, 445S -.16, 535L -.1, 700S .04, 900G 0",
    rong: "175S -.2, 225L -.2, 320S .03, 395S 0, 445S .13, 535L .08, 700S -.03, 900G 0",
    h: 0,
    dat: "385L 0, 515S 4.5, 555L 4.5, 885S -.4, 1020G 0",
    doc: "175S -.08, 225L -.08, 345S .13, 400S .05, 470S -.07, 545S -.03, 700S .015, 920G 0",
    ngang: "175S -.08, 225L -.08, 345S .15, 470S .06, 700S -.015, 920G 0",
  }),
  ve: goc.ve,
};
