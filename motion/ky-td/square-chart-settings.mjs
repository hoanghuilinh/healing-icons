import { spec } from "./_td.mjs";
import goc, { O, quay, nac } from "../ky/square-chart-settings.mjs";
import { bieuDo } from "../ky/square-chart-heart.mjs";
const DUR = 1040, T0 = 165, T1 = 680, S = 210, BUOC = 90, X = T1 - S;
export default {
  y: "Bánh răng vặn ngược lấy đà rồi phồng to quay trọn một vòng như núm chỉnh, mỗi nấc răng hất ô biểu đồ ngả thêm một chút và cho ba cột nhảy một bậc dài, cột trái leo lên trong khi cột giữa tụt xuống rồi đổi chiều, vặn hết vòng thì ô sập về và cả ba khớp đúng số cũ",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: S, cao: [1, 1, 1], nhip: nac([[2, 4.2, 4.2, 2.2, 0.6], [-2.8, -6, -7, -4, -1], [-1.4, -2.2, -1.2, -0.2, 0.2]], { buoc: BUOC }, [[62, "O", -0.8], [205, "G", 0.2], [300, "G", 0]]),
      nghieng: -8.5, keo: [-1.6, 0], nhipK: [[60, "O", 0.4], [90, "L", 0.28], [150, "O", 0.72], [180, "L", 0.58], [240, "O", 1], [270, "L", 0.86], [330, "O", 1.05], [X - 40, "L", 0.95], [X + 50, "F", 0], [X + 115, "O", -0.25], [X + 240, "G", 0.06], [X + 320, "G", 0]],
      rut: { phai: `180L 0, 330O .4, ${T1 - 40}L .4, ${T1 + 200}G 0` },
    }),
    rang: { o: "18.3333 5.6667", r: quay({ T0, T1, A: -24, ve: 830 }), s: `${T0 - 30}O .84, ${T0}L .84, 370G 1.2, 600G 1.2, 760G .95, 900G 1`, tx: `${T0}L 0, 370G 1, 600G 1, 770G 0`, ty: `${T0}L 0, 370G -1, 600G -1, 770G 0` },
  }, { tron: true }),
  ve: goc.ve,
};
