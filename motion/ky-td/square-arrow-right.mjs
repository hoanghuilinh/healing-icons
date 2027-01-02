import { spec } from "./_td.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
import { hopVach } from "../ky/square-arrow-down-right.mjs";
import { HINH, TO, latHop } from "../ky/square-arrow-right.mjs";
const DUR = 1200;
const LAT = "183.333L 0, 266.667O 12, 366.667F 0, 433.333O -7, 500F 0, 666.667O 41, 733.333S 35, 800S 40, 916.667F 0, 983.333O 4, 1050F 0";
const B = hopVach(DUR, {
  cPhai: "183.333L 0, 233.333O 1.2, 366.667S 0, 500L 0, 566.667O 1.7, 700S .6, 800L .6, 916.667S 0, 950O .8, 1066.667S 0", cTrai: "916.667L 0, 950O .8, 1066.667S 0", tren: "916.667L 0, 950O 1.5, 1050S 0",
});
export default {
  y: "Lắc cho thùng đổ: mũi tên xô vách phải cú đầu thùng chỉ chúi nhẹ rồi bật ngược lại, mượn đà lắc đó xô cú nữa thật mạnh, thùng dựng đứng chông chênh trên một góc như hình thoi, mũi tên bên trong gượng ngẩng lên giữ thăng bằng, rồi thùng đổ ngược lại đánh phịch",
  spec: spec(DUR, {
    root: latHop(DUR, LAT, () => 0, (g) => (g > 0 ? (3.4 * g) / 41 : 0)),
    ...B.bp,
    ...tenManh(DUR, HINH, {
      mui: "116.667S -1.8, 133.333L -1.8, 183.333F .6, 233.333O 1.7, 366.667S 0, 450S -2, 500F .5, 566.667O 2.1, 683.333S .9, 816.667L .9, 916.667S 0", duoi: "116.667S -1.1, 133.333L -1.1, 183.333F .9, 233.333O 1.9, 366.667S 0, 450S -1.1, 500F .9, 566.667O 2.4, 683.333S .9, 816.667L .9, 916.667S 0",
      nghieng: "500L 0, 633.333O -26, 733.333S -22, 800S -26, 916.667F 0", y: "916.667L 0, 950O 1.3, 1033.333S -1.1, 1133.333S 0",
    }, 4.3333),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
