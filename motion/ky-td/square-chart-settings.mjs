import { spec } from "./_td.mjs";
import goc, { O, quay, nac } from "../ky/square-chart-settings.mjs";
import { bieuDo } from "../ky/square-chart-heart.mjs";
const DUR = 1000, T0 = 150, T1 = 650, S = 192, BUOC = 114, X = T1 - S;
export default {
  y: "Bánh răng vặn ngược lấy đà rồi phồng to quay trọn một vòng như núm chỉnh, cứ hai răng thì hất ô biểu đồ ngả thêm một chút và cho ba cột nhảy một bậc dài rồi khựng, cột trái leo lên trong khi cột giữa tụt xuống rồi đổi chiều, vặn hết vòng thì ô sập về và cả ba khớp đúng số cũ",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: S, cao: [1, 1, 1], nhip: nac([[2.1, 4.2, 2.6, 0.5], [-3.4, -7, -4.2, -1], [-1.2, -2.2, -1.2, -0.2]], { buoc: BUOC }, [[62, "O", -0.8], [205, "G", 0.2], [300, "G", 0]]),
      nghieng: -8.5, keo: [-0.5, 0], nhipK: [[56, "O", 0.55], [115, "L", 0.45], [170, "O", 1.05], [229, "L", 0.95], [284, "O", 0.75], [343, "L", 0.68], [398, "O", 0.4], [X - 1, "L", 0.35], [X + 50, "F", 0], [X + 115, "O", -0.25], [X + 240, "G", 0.06], [X + 320, "G", 0]],
      rut: { phai: `180L 0, 330O .8, ${T1 - 40}L .8, ${T1 + 200}G 0` },
    }),
    rang: { o: "18.3333 5.6667", r: quay({ T0, T1, A: -24, ve: 830 }), s: `${T0 - 30}O .84, ${T0}L .84, 370G 1.17, 570G 1.17, 760G .97, 900G 1`, ty: `${T0}L 0, 370G -1, 570G -1, 760G 0` },
  }, { tron: true }),
  ve: goc.ve,
};
