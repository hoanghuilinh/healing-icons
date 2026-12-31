import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-down-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1040;
export default {
  y: "Mũi tên tung mình lên cao rồi nẩy xuống cầu thang như quả bóng: đập bậc trên bẹp thân lại, vồng cao nghiêng ngả qua mép, rơi thẳng xuống bậc dưới ngoài khung, bẹp hơn nữa, bật một cái nhỏ rồi thu về",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      x: "160S -3.6, 185L -3.6, 285L -2.2, 320L -2, 500L 4.4, 590L 4.7, 720L 2.6, 900S 0", y: "160S -6, 185L -6, 285F -.6, 320L -.6, 410O -6.4, 500F 5.4, 570L 5.4, 680O -.6, 780F .6, 900S 0",
      duoi: "160S -.8, 275F 0, 325O 6, 400S -1.5, 495F 0, 545O 7.6, 580L 7.6, 670S -1.5, 780F 0, 820O 1.8, 930S 0", nghieng: "160S 7, 285S 4, 405S -17, 500S 7, 570S 7, 690S -7, 800S 1, 920S 0", uon: "160S -8, 285S 0, 330O -20, 410S 18, 500S 0, 550O -24, 680S 12, 810S -4, 930S 0", cup: "280L 0, 325O -8, 400S 8, 495L 8, 545O -10, 585L -10, 700S 5, 850S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
