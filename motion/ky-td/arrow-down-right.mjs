import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-down-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1050;
export default {
  y: "Mũi tên tung mình lên cao rồi nẩy xuống cầu thang như quả bóng: đập bậc trên bẹp thân lại, vồng cao nghiêng ngả qua mép, rơi thẳng xuống bậc dưới ngoài khung, bẹp hơn nữa, bật một cái nhỏ rồi thu về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      x: "160S -3.6, 185L -3.6, 285L -2.2, 320L -2, 500L 4.4, 590L 4.7, 720L 2.6, 900S 0", y: "160S -6, 185L -6, 285F -.6, 320L -.6, 410O -6.4, 500F 5.4, 570L 5.4, 680O -.6, 780F .6, 900S 0",
      duoi: "160S -.8, 283.333F 0, 333.333O 6, 400S -1.5, 500F 0, 550O 7.6, 583.333L 7.6, 666.667S -1.5, 783.333F 0, 816.667O 1.8, 933.333S 0", nghieng: "160S 7, 285S 4, 405S -17, 500S 7, 570S 7, 690S -7, 800S 1, 920S 0", uon: "160S -8, 283.333S 0, 333.333S -20, 416.667S 18, 500S 0, 566.667S -24, 683.333S 12, 816.667S -4, 933.333S 0", cup: "280L 0, 325O -8, 400S 8, 495L 8, 545O -10, 585L -10, 700S 5, 850S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
