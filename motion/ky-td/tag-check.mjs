import { spec } from "./_td.mjs";
import goc, { dongDau } from "../ky/tag-check.mjs";
const DUR = 940, T = 310;
export default {
  y: "Đĩa tích nhấc bổng thẳng lên khỏi vai tấm thẻ rồi dập mạnh xuống bẹp lại như con dấu cao su, ấn cả tấm thẻ lún sâu xuống theo, nét tích phồng to đúng lúc đóng, dấu nhả thì thẻ nảy bật cao quá chỗ, nhún lại một nhịp rồi yên",
  spec: spec(DUR, dongDau(DUR,
    { ty: `${T - 10}L 0, ${T + 110}O 4.4, ${T + 155}L 4.4, ${T + 325}G -2.8, ${T + 475}G .7, ${T + 590}G 0`, r: `${T - 10}L 0, ${T + 110}O 8, ${T + 155}L 8, ${T + 325}G -4, ${T + 475}G 1, ${T + 590}G 0`, sx: `${T - 10}L 1, ${T + 110}O 1.05, ${T + 155}L 1.05, ${T + 325}G .97, ${T + 475}G 1`, sy: `${T - 10}L 1, ${T + 110}O .91, ${T + 155}L .91, ${T + 325}G 1.05, ${T + 475}G 1` },
    { ty: `180S -4, 230L -4, ${T}F .8, ${T + 110}O 4.7, ${T + 155}L 4.7, ${T + 325}G -2.4, ${T + 475}G .5, ${T + 590}G 0`, sx: `180S .95, 230L .95, ${T}F .98, ${T + 110}O 1.07, ${T + 155}L 1.07, ${T + 325}G .97, ${T + 475}G 1`, sy: `180S 1.04, 230L 1.04, ${T}F 1.03, ${T + 110}O .91, ${T + 155}L .91, ${T + 325}G 1.05, ${T + 475}G 1` },
    { s: `180S .9, ${T - 10}L .9, ${T + 110}O 1.05, ${T + 155}L 1.05, ${T + 330}G .97, ${T + 475}G 1` },
  ), { tron: true }),
  ve: goc.ve,
};
