import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-to-corner-top-right.mjs";
import { tenVaoGoc } from "../ky/arrow-to-corner-bottom-left.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên lùi sâu rồi nẩy tách tách qua lại giữa hai cạnh, càng nẩy càng nhanh càng chui sâu vào góc, tới khi kẹt cứng làm hai cạnh bị nêm bật toang, rồi hai cạnh khép lại bóp mũi tên tuột ra, trượt về nằm gọn",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    ten: {
      x: "150S -1.6, 165L -1.6, 290F -1.6, 400L 3.75, 490L 1.9, 565L 3.75, 620L 3.8, 680O 5.5, 738L 5.5, 850F 0, 920O -1.3, 1090S .2, 1180S 0", y: "150S 1.6, 165L 1.6, 290F -3.75, 400L .2, 490L -3.75, 565L -2.6, 620L -3.8, 680O -5.5, 738L -5.5, 850F 0, 920O 1.3, 1090S -.2, 1180S 0",
      nghieng: "165L 0, 290F -14, 400S 13, 490S -9, 565S 6, 620S 0", duoi: "150S 1, 170L 1, 275F -2, 330O 1.8, 400S 0, 440S 1.6, 600S 0, 650O 3, 720L 3, 850F -1, 960O .6, 1100S 0", cup: "165L 0, 280F 6, 350O -4, 560S 0, 640O 7, 720L 7, 850F 0, 920O -7, 1090S 0",
    },
    goc: {
      ngangKhep: "295L 0, 345O -13, 425S 6, 495L 3, 540O -9, 625S -4, 680O -15, 725L -15, 845F 7, 960S -4, 1080S 0", docKhep: "405L 0, 450O -13, 530S 4, 570L 2, 625O -9, 680O -15, 725L -15, 845F 7, 960S -4, 1080S 0",
      di: "150S -1.8, 175L -1.8, 265S 0, 620L 0, 680O 3, 725L 3, 845F -1.4, 920L -1.4, 1060S .2, 1150S 0",
    },
  }), { tron: true }),
  ve: goc.ve,
};
