import { spec } from "./_td.mjs";
import goc, { giangTim } from "../ky/heart-lock.mjs";
const DUR = 1000, T = 555;
export default {
  y: "Tim chúi về phía khoá lấy đà, càng khoá bật toang thì tim giằng ngả bật ra xa, khựng lại rồi giằng thêm một cái mạnh hơn kéo ổ khoá nghiêng theo, càng sập xuống thì tim bị giật phắt về, ngả nhào sang phía khoá rồi đứng thẳng lại",
  spec: spec(DUR, giangTim(DUR,
    { r: `125O 5, 155L 5, 290O -14, 370G -9, 465O -19, ${T}L -19, ${T + 90}O 10, ${T + 235}G -3, ${T + 355}G 0`, sx: `155L 1, 290O .94, 370G .98, 465O .93, ${T}L .93, ${T + 90}O .98, ${T + 235}G 1.02, ${T + 355}G 1`, sy: `125O .93, 155L .93, 290O 1.07, 370G 1, 465O 1.12, ${T}L 1.12, ${T + 90}O .9, ${T + 235}G 1.04, ${T + 355}G 1`, tx: `155L 0, 290O -.6, 370G -.3, 465O -1, ${T}L -1, ${T + 90}O .3, ${T + 235}G 0`, ty: `155L 0, 290O -.5, 370G -.2, 465O -.9, ${T}L -.9, ${T + 90}O 0` },
    { tx: `155L 0, 290O -.4, 370G 0, 465O -.8, ${T}L -.8, ${T + 65}O 0`, ty: `370L 0, 465O -.6, ${T}L -.6, ${T + 65}O 0`, r: `155L 0, 290O -5, 370G -2, 465O -9, ${T}L -9, ${T + 65}O 0`, sy: `125O .88, 270O 1.04, ${T}L 1.04, ${T + 70}O .82, ${T + 225}P 1`, sx: `125O 1.04, 270O 1, ${T}L 1, ${T + 70}O 1.07, ${T + 225}P 1` },
    { r: `110G 0, 330P 52, ${T - 105}G 52, ${T}F 0`, ty: `110G 0, 290O -.6, ${T - 105}L -.6, ${T}F 0` },
  ), { tron: true }),
  ve: goc.ve,
};
