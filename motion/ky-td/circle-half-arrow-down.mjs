import goc, { batDu } from "../ky/circle-half-arrow-down.mjs";
export default {
  y: "Như thả vào bát từ trên cao: mũi tên nhấc bổng lên rồi rơi thẳng xuống lòng bát, kéo bát sụt theo, bát nảy lên rồi lăn tròng trành sang hai bên, tên ngả nghiêng như chiếc đũa, rồi cả hai đứng yên",
  spec: batDu(1160, {
    ten: {
      mui: "210S -4, 225L -4, 435F 1.9, 600O 4.5, 750S -.9, 920S .2, 1090G 0",
      duoi: "210S -3.1, 225L -3.1, 435F 1.9, 600O 5.3, 750S -1.2, 920S .2, 1090G 0",
      xoe: "210S -6, 225L -6, 435F -5, 595O 7, 750S -3, 920S 0, 1090L 0",
      x: "435L 0, 620S 2.2, 790S -2, 970S .6, 1130S 0",
      nga: "450L 0, 655S -11, 825S 9, 1000S -3, 1140S 0",
    },
    bat: {
      dat: "432L 0, 600O 2.6, 750S -1, 920S .15, 1090G 0",
      lac: "435L 0, 610S 7, 780S -7, 965S 2.5, 1125S 0",
      x: "435L 0, 610S 2.4, 780S -2.2, 965S .7, 1125S 0",
    },
  }),
  ve: goc.ve,
};
