import goc, { ngua } from "../ky/msg-smile.mjs";
import { spec } from "./_td.mjs";
const DUR = 960;
export default {
  y: "Bong bóng gục mặt xuống nín cười, rồi bật nảy lên ngửa hẳn mặt lên trời cười phá, miệng trượt tuốt lên giữa mặt và ngoác rộng, đáp xuống gật một cái, nảy cười thêm tiếng nữa rồi cúi về",
  spec: spec(DUR, ngua(DUR, {
    ty: "130S 1, 165L 1, 340O -5.8, 395L -5.8, 500S -2, 600O -4.9, 640L -4.9, 820G .3, 930G 0",
    rong: "130S 33, 165L 33, 340O 68, 395L 68, 500S 50, 600O 65, 640L 65, 820G 45",
    than: {
      r: "130S 14, 165L 14, 350O -23, 400L -23, 510S -6, 610O -17, 645L -17, 820G 4, 930G 0",
      tx: "130S .8, 165L .8, 350O -.6, 400L -.6, 510S 0, 610O -.3, 820G 0",
      ty: "130S 1, 165L 1, 350O -4.4, 400L -4.4, 510F .5, 610O -2.4, 645L -2.4, 780F .4, 920G 0",
    },
  }), { tron: true }),
  ve: goc.ve,
};
