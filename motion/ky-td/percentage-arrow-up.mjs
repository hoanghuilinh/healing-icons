import { spec } from "./_td.mjs";
import goc, { phanTram } from "../ky/percentage-arrow-up.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên nhún lùn rồi phóng vọt qua khỏi khung, đuôi quạt trúng vạch xéo làm vạch quay tít nửa vòng như cánh quạt, một đầu đập chấm trên bay bổng lên trời, đầu kia đập chấm dưới bắn ra góc, rồi cả hai rơi về khi vạch vừa dừng",
  spec: spec(DUR, phanTram(DUR, {
    ten: { mui: "150S -3, 183.33L -3, 300O 5.3, 433.33L 5.3, 666.67G -.6, 850G 0", duoi: "150S -.9, 183.33L -.9, 300O 5.2, 433.33L 5.2, 666.67G -.6, 850G 0", cup: "150S -8, 183.33L -8, 283.33O 9, 433.33G 0" },
    vach: { deu: 180, r: "150S -10, 200L -10, 533.33S 190, 700S 177, 833.33S 180", tx: "200L 0, 333.33S 1.6, 483.33L 1.6, 666.67G 0", ty: "150S .5, 200L .5, 333.33S -.5, 483.33L -.5, 666.67G 0" },
    c1: { tx: "150S .8, 283.33L .8, 433.33O 3.4, 633.33L 3.4, 733.33F .5, 833.33S 0", ty: "150S 1, 283.33L 1, 450O -12.4, 500L -12.4, 716.67F -.8, 866.67G 0" },
    c2: { tx: "300L 0, 433.33O 5.2, 483.33L 5.2, 716.67G -.4, 866.67G 0", ty: "300L 0, 433.33O 4.4, 483.33L 4.4, 716.67G -.4, 866.67G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
