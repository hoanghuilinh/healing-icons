import { spec } from "./_td.mjs";
import goc, { voDau } from "../ky/star-user.mjs";
const DUR = 960, T = 355;
export default {
  y: "Ngôi sao nhảy lên giơ cao cánh phải, người ngẩng nhìn theo, cánh sao bổ xuống vỗ bộp lên đầu làm người thụt cổ lún vai, người bật nảy dậy hất ngôi sao tung lên lần nữa, sao rơi xuống lắc nhẹ rồi đậu yên bên người",
  spec: spec(DUR, voDau(DUR,
    { r: `175S -24, 230L -24, ${T}F 13.5, ${T + 65}O 16, ${T + 90}L 16, ${T + 245}G -13, ${T + 390}G 3.5, ${T + 510}G 0`, ty: `175S -4.6, 230L -4.6, ${T}F .2, ${T + 90}L .2, ${T + 245}G -3.6, ${T + 390}F .3, ${T + 500}G 0`, tx: `175S -1.4, 230L -1.4, ${T}F .3, ${T + 90}L .3, ${T + 245}G -1, ${T + 390}G 0` },
    { ty: `200S -.8, ${T - 15}L -.8, ${T + 60}O 1.4, ${T + 90}L 1.4, ${T + 230}G -2.2, ${T + 385}G .3, ${T + 500}G 0`, tx: `200S -.3, ${T - 15}L -.3, ${T + 60}O .2, ${T + 90}L .2, ${T + 230}G 0` },
    { sy: `200S 1.07, ${T - 15}L 1.07, ${T + 60}O .79, ${T + 90}L .79, ${T + 220}G 1.14, ${T + 385}G .96, ${T + 500}G 1`, sx: `${T - 15}L 1, ${T + 60}O 1.08, ${T + 90}L 1.08, ${T + 220}G .95, ${T + 385}G 1.01, ${T + 500}G 1`, ty: `${T + 90}L 0, ${T + 230}G -1.3, ${T + 385}G 0` },
  ), { tron: true }),
  ve: goc.ve,
};
