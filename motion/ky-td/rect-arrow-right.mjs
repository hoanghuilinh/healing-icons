import { spec } from "./_td.mjs";
import { HINH, TO } from "../ky/rect-arrow-right.mjs";
import { bangNac } from "../ky/rect-arrow-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1100;
const B = bangNac(DUR, HINH.bang, {}, { khung: { o: "12 12", tx: "283.333L 0, 333.333O 4.6, 433.333L 4.6, 583.333L 4, 633.333O -2.6, 683.333L -2.6, 866.667S .4, 1016.667S 0" } });
export default {
  y: "Công tắc bật rồi tự tắt: mũi tên phóng sang mép phải đánh cạch làm tấm bảng văng hẳn sang phải, rồi lò xo bên trong đẩy mũi tên dội về, đuôi gõ cạch vào mép trái kéo bảng giật ngược lại, xong mới đứng yên ở giữa",
  spec: spec(DUR, {
    ...B.bp,
    ...tenManh(DUR, HINH.ten, {
      mui: "133.333S -4.3, 166.667L -4.3, 283.333F 2.55, 333.333O 7.15, 433.333L 7.15, 583.333F .2, 633.333O -6.2, 683.333L -6.2, 866.667S .8, 1016.667S 0",
      duoi: "133.333S -2.6, 166.667L -2.6, 283.333F 1.2, 366.667O 8.8, 433.333L 8.8, 583.333F 1.5, 633.333O -5.1, 683.333L -5.1, 866.667S .5, 1016.667S 0",
      cup: "133.333S 4, 216.667L 4, 283.333S 8, 350O -9, 433.333L -9, 566.667S 4, 633.333O 9, 850S 0",
    }),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
