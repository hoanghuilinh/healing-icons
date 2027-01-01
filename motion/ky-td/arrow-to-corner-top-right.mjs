import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-to-corner-top-right.mjs";
import { tenVaoGoc } from "../ky/arrow-to-corner-bottom-left.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên lùi lại rồi nẩy qua lại giữa hai cạnh: đụng cạnh trên, văng sang cạnh phải, bật về thúc mạnh vào cạnh trên làm cạnh bật tung như cánh cửa, rồi cạnh sập lại gạt mũi tên lảo đảo rơi về nằm gọn trong góc",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    ten: {
      x: "150S -1.6, 165L -1.6, 290F -1.2, 415L 3.75, 550S -1.2, 690L -1.2, 775F -.9, 860O -1.1, 1040S .3, 1170S 0", y: "150S 1.6, 165L 1.6, 290F -3.75, 415L .9, 550F -3.75, 635O -5.2, 690L -5.2, 775F 0, 860O 1.1, 1040S -.3, 1170S 0",
      nghieng: "165L 0, 290F -13, 415S 13, 550S -11, 690L -11, 860S 12, 1020S -4, 1150S 0", duoi: "150S 1, 170L 1, 275F -2, 330O 1.8, 400S 0, 455O 1.6, 540S -1, 600O 1.8, 690L 1.8, 775F -.8, 880O 1, 1060S 0", cup: "165L 0, 280F 6, 350O -4, 440S 0, 540F 6, 620O -5, 690L -5, 775F 6, 900S 0",
    },
    goc: {
      ngangKhep: "295L 0, 345O -12, 440S 4, 540S 0, 555L 0, 635O -22, 690L -22, 775F 8, 890S -6, 1000S 2, 1110S 0", docKhep: "420L 0, 470O -13, 580S 5, 690S -2, 790S 0, 870S -4, 1000S 1.5, 1110S 0",
      di: "150S -1.8, 175L -1.8, 265S 0, 775L 0, 860O -1, 1000S .2, 1120S 0",
    },
  }), { tron: true }),
  ve: goc.ve,
};
