import { sanNhun } from "../ky/border-bottom.mjs";
export default {
  y: "Sàn nhún: lưới chấm nhấc lên lấy đà rồi rơi mạnh, cột giữa rơi trước, hai bên rơi theo, các hàng dồn sát thành đống, sàn võng tụt hẳn xuống dưới như bạt nhún, rồi bật căng hất cả lưới tung cao khỏi khung, giãn rộng ra, rơi về nẩy nhẹ và yên",
  ...sanNhun(1020, (c, r) => {
    const t = c * 28, k = 3 - r, d = [7.3, 6.3, 4.6][c] + k * 1.2;
    return `${135 + t * 0.4}S -1.9, ${155 + t}L -1.9, ${330 + t}F ${1.5 + k * 1.05}, ${450 + t * 0.4}O ${d}, ${474 + t * 0.2}L ${d}, ${665 + t * 0.2}G ${-3.8 - k * 0.6}, 860F .5, 960S 0`;
  }, "322L 0, 450O 6.2, 478L 6.2, 640G -1.6, 850L 0, 905S .6, 985S 0", "377L 0, 466O 3.3, 478L 3.3, 654G -1, 850L 0, 905S .35, 985S 0", 1.4),
};
