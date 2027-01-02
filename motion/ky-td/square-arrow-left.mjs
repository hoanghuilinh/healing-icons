import { spec } from "./_td.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
import { hopVach } from "../ky/square-arrow-down-right.mjs";
import { HINH, TO } from "../ky/square-arrow-left.mjs";
const DUR = 1200;
const B = hopVach(DUR, {
  cPhai: "116.667L 0, 183.333O 1.1, 300S 0, 550L 0, 600O 1.2, 733.333S 0", cTrai: "366.667L 0, 416.667O 2, 550S 0, 683.333L 0, 733.333O 1, 850S 0",
}, { khung: { o: "12 21.3333", tx: "116.667L 0, 216.667O 2.2, 366.667L 2.2, 550O -3.6, 683.333L -3.6, 766.667O -4.7, 850L -4.7, 1083.333S 0", ty: "366.667L 0, 450O -1.7, 550F 0, 683.333L 0, 750O -.9, 833.333F 0", r: "366.667L 0, 450O -5, 550F 0, 683.333L 0, 750O -3, 833.333F 0" } });
export default {
  y: "Thùng nặng trên sàn: mũi tên lùi tựa lưng vào vách phải lấy đà, phóng hết chiều dài thùng húc vách trái, thùng xóc nẩy vọt sang trái nhanh hơn cả mũi, vách phải đuổi tới xúc vào đuôi mũi tên hất nó húc thêm cú nữa, rồi cả hai phanh và trôi về chỗ",
  spec: spec(DUR, {
    ...B.bp,
    ...tenManh(DUR, HINH, {
      mui: "116.667F -1, 183.333O -2.5, 216.667L -2.5, 366.667F -1, 450O 1.4, 550L 1.7, 683.333F 4.4, 766.667O 5.6, 850L 5.6, 1083.333S 0", duoi: "116.667F -1, 183.333O -2, 216.667L -2, 366.667F -.9, 450O 3, 550S 2.6, 683.333F 4.9, 766.667O 5.7, 850L 5.7, 1083.333S 0",
      y: "550L 0, 766.667S 0",
    }),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
