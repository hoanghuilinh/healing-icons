import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-up.mjs";
import { tenDam } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 980;
export default {
  y: "Mũi tên ngồi thụp xuống thân lùn lại, phóng vọt qua khỏi khung như tên lửa, thân căng dài, hai cánh cụp ra sau, rồi xoè cánh chao nghiêng qua lại như chiếc lá mà hạ êm xuống đất",
  spec: spec(DUR, {
    ...tenDam(DUR, HINH, {
      mui: "200S -5.6, 250L -5.6, 355O 4.5, 460S 4.6, 740S -1.6, 780L -1.6, 930G 0", duoi: "200S -1.9, 300L -1.9, 425O 6.2, 470L 6.2, 740S -.6, 880G 0",
      bep: "200S 1.4, 250L 1.4, 330O 0", xoe: "200S 1, 250L 1, 335O -.9, 440L -.9, 550S 1.1, 740S .8, 880G 0", cup: "200S -.7, 250L -.7, 340O 1.8, 440L 1.8, 540S -1.4, 740S -1.1, 880G 0",
      nghieng: "450L 0, 550S 11, 660S -9, 760S 4, 860S 0", lech: "450L 0, 550S 1.5, 660S -1.3, 760S .4, 860S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
