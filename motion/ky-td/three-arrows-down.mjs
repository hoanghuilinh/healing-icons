import goc, { muaRoi } from "../ky/three-arrows-down.mjs";
import { roi } from "../ky/square-caret-down.mjs";
export default {
  y: "Mưa rào: giọt giữa nặng nhất rơi trước, khép cánh lao thẳng ra ngoài khung, chạm đất toé bẹt hai cánh rồi nẩy lên, giọt trái rơi theo, giọt phải ở xa nhất rơi sau cùng và lâu nhất, mỗi giọt chạm một cú thì toé và nẩy một cái",
  spec: muaRoi(1000, {
    g: { mui: `135S -1.5, 150L -1.5, ${roi(150, -1.5, 282, 5)}, 318L 5.15, 425L 5.15, 670S -.8, 810S .2, 910S 0`, duoi: "135S -1.3, 160L -1.3, 282F 4.3, 322O 6.9, 420L 6.9, 685S -.9, 825S .2, 920S 0", cup: "150L 0, 262S 13, 282L 13, 345S -12, 420L -12, 560S 8, 760S 0" },
    t: { mui: `225S -1.2, 250L -1.2, ${roi(250, -1.2, 385, 4.6)}, 418L 4.7, 440L 4.7, 630S -.9, 785S .2, 890S 0`, duoi: "225S -1, 262L -1, 385F 4, 424O 6.2, 450L 6.2, 650S -.9, 800S .2, 900S 0", cup: "250L 0, 372S 15, 418O -6, 445L -6, 570S 6, 760S 0" },
    p: { mui: `240S -1.5, 280L -1.5, ${roi(280, -1.5, 448, 6.9)}, 486L 7.05, 505L 7.05, 720S -.6, 880S 0`, duoi: "240S -1.3, 295L -1.3, 448F 6.2, 490O 8.9, 515L 8.9, 740S -.6, 890S 0", cup: "280L 0, 432S 15, 486O -11, 510L -11, 640S 6, 820S 0" },
  }),
  ve: goc.ve,
};
