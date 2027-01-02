import { doiVai, VE } from "../ky/grid-layout-4.mjs";
export default {
  y: "Đổi vai quá tay: hai ô trái dập dính thành cột rồi cả cột phóng vọt lên ngả người, cột phải đứt phựt văng hai nửa ra hai đầu, cột trái rơi nện xuống gãy lại thành hai ô đúng lúc hai nửa bên phải bật về dính liền",
  spec: doiVai(1000, {
    g: "6S 1.45, 7L 1.45, 13F 0, 37L 0, 42O 1.45, 51S 1", noi: [13, 37], e: "13L 0, 17S 1, 34L 1, 37S 0",
    t: "6S -1, 7L -1, 13F 1.4, 19O -1, 27S 0, 34L 0, 37O 1.8, 42S -.9, 51S 0", d: "6S 1, 7L 1, 13F -.9, 19O 1, 26S 0, 34L 0, 41O .9, 51S 0",
    ty: "13L 0, 15S .8, 23O -5.2, 25L -5.2, 34F .5, 37O .9, 46S 0", r: "14L 0, 23O -13, 25L -13, 34S 0, 38O 1.5, 47S 0", o: "6.6667 21.3333",
  }, {
    g: "13L 0, 20O 1.5, 24L 1.5, 34F 0", noi: [13, 34], e: "7L 1, 13S 0, 34L 0, 38S 1",
    t: "7S 1.4, 13S -1, 20O -3.3, 24L -3.3, 34F 1.6, 40O -1.4, 51S 0", d: "7S -1.4, 13S 1, 20O 3.3, 24L 3.3, 34F -1.6, 40O 1.4, 51S 0",
  }), ve: VE,
};
