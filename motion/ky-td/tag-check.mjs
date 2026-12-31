import { spec } from "./_td.mjs";
import goc, { dongDau } from "../ky/tag-check.mjs";
const DUR = 960, T = 325;
export default {
  y: "Đĩa tích nhấc bổng lên khỏi vai tấm thẻ, nét tích thu lại, rồi cả đĩa giáng mạnh xuống như đóng dấu, nét tích quất ra đủ, tấm thẻ bị nện văng chúc hẳn xuống quanh lỗ xỏ dây, đu ngược lên quá đà rồi lắc nhẹ và treo yên",
  spec: spec(DUR, dongDau(DUR,
    { r: `${T}L 0, ${T + 130}O 33, ${T + 165}L 33, ${T + 320}G -12, ${T + 460}G 4, ${T + 575}G 0` },
    { s: `180G 1.12, 230L 1.12, ${T}F .9, ${T + 55}O .86, ${T + 265}G 1.03, ${T + 390}G 1`, r: `180G 24, 230L 24, ${T}F 0`, tx: `180G 1.9, 230L 1.9, ${T}F -.4, ${T + 70}O -.6, ${T + 210}G .45, ${T + 390}G 0`, ty: `180G -3, 230L -3, ${T}F 1.4, ${T + 70}O 2.2, ${T + 250}G -.3, ${T + 375}G 0` },
    { d: `165S .42, ${T - 10}L .42, ${T + 130}O 0`, s: `${T}L 1, ${T + 130}O 1.15, ${T + 280}G 1` },
  ), { tron: true }),
  ve: goc.ve,
};
