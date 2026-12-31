import { spec } from "./_td.mjs";
import goc, { khopRang } from "../ky/star-plus.mjs";
const DUR = 980;
export default {
  y: "Dấu cộng vặn ngược lấy đà kéo ngôi sao xoay theo, rồi quay liền hai răng vừa quay vừa lớn, ngôi sao ăn khớp như bánh răng bị đẩy quay ngược chiều hai cánh, phồng to bật khỏi dấu cộng, quá đà một chút rồi vào khớp",
  spec: spec(DUR, khopRang(DUR,
    { r: "150S 14, 180L 14, 490S -152, 530L -152, 690G -140.5, 830G -144", s: "150S .9, 180L .9, 490S 1.12, 540L 1.12, 700G .97, 840G 1", tx: "180L 0, 490S -1.9, 540L -1.9, 710G .1, 830G 0", ty: "180L 0, 490S -1.9, 540L -1.9, 710G .1, 830G 0" },
    { r: "150S -26, 180L -26, 490S 190, 530L 190, 690G 175.5, 830G 180", s: "150S .84, 180L .84, 490S 1.18, 540L 1.18, 700G .95, 840G 1", tx: "180L 0, 490S 2.3, 540L 2.3, 710G -.1, 830G 0", ty: "180L 0, 490S 2.3, 540L 2.3, 710G -.1, 830G 0" },
    // Sao bật khỏi dấu cộng nên không cần cắt cụt chân.
    { tx: `1L 20, ${DUR - 1}L 20, ${DUR}L 0` },
  ), { tron: true }),
  ve: goc.ve,
};
