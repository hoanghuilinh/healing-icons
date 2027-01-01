import goc, { batDu } from "../ky/circle-half-arrow-down.mjs";
export default {
  y: "Như thả vào bát từ trên cao: mũi tên nhấc bổng lên rồi rơi thẳng xuống lòng bát, kéo bát sụt theo, bát nảy lên rồi lăn tròng trành sang hai bên, tên ngả nghiêng như chiếc đũa, rồi cả hai đứng yên",
  spec: batDu(1160, {
    ten: {
      mui: "210S -4, 225L -4, 435F 2, 560O 5.2, 730S -.9, 920S .2, 1090G 0",
      duoi: "210S -3.1, 225L -3.1, 435F 2, 560O 6.3, 730S -1.2, 920S .2, 1090G 0",
      xoe: "210S -6, 225L -6, 435F -5, 560O 7, 730S -3, 920S 0, 1090L 0",
      x: "435L 0, 605S 2.2, 790S -2, 970S .6, 1130S 0",
      nga: "450L 0, 640S -11, 825S 9, 1000S -3, 1140S 0",
    },
    bat: {
      dat: "432L 0, 560O 3.2, 730S -1, 920S .15, 1090G 0",
      lac: "435L 0, 595S 7, 780S -7, 965S 2.5, 1125S 0",
      x: "435L 0, 595S 2.4, 780S -2.2, 965S .7, 1125S 0",
    },
  }),
  ve: goc.ve,
};
