import { sanNhun } from "../ky/border-bottom.mjs";
export default {
  y: "Sàn nhún: lưới chấm nhấc lên lấy đà rồi rơi mạnh, cột giữa rơi trước, hai bên rơi theo, các hàng dồn sát thành đống, sàn võng tụt hẳn xuống dưới như bạt nhún, rồi bật căng hất cả lưới tung cao khỏi khung, giãn rộng ra, rơi về nẩy nhẹ và yên",
  ...sanNhun(1020, (c, r) => {
    const t = c * 28, k = 3 - r, d = [7.3, 6.3, 4.6][c] + k * 1.2;
    return `${135 + t * 0.4}S -1.9, ${155 + t}L -1.9, ${330 + t}F ${1.5 + k * 1.05}, ${450 + t * 0.4}O ${d}, ${470 + t * 0.3}L ${d}, ${650 + t * 0.3}G ${-3.8 - k * 0.6}, 860F .5, 960S 0`;
  }, "316L 0, 450O 6.2, 482L 6.2, 660G -1.6, 790S .6, 900S 0", "368L 0, 466O 3.3, 490L 3.3, 665G -1, 790S .35, 900S 0", 1.4),
};
