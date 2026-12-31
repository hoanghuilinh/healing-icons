import { spec } from "./_td.mjs";
import goc, { rut } from "../ky/folder-content.mjs";
const DUR = 1080;
export default {
  y: "Tờ giấy kẹt trong bìa bị giật lên kéo cả bìa lủng lẳng nhấc khỏi mặt bàn nghiêng đi, tuột phựt ra: bìa rơi phịch xuống bẹp dí, tờ giấy vọt cao chao nghiêng, rồi trượt tọt vào trong, bìa nẩy nhẹ",
  spec: spec(DUR, rut(DUR, {
    giay: { ty: "150O 1.2, 195L 1.2, 350G -3.2, 390L -3.3, 490O -4.6, 560G -4.3, 720F 1, 830G -.3, 960G 0", tx: "195L 0, 350G .4, 490G -.3, 720F 0", r: "195L 0, 350G 5, 395L 5, 500G -7.5, 570L -7, 700F 0" },
    bia: { ty: "150O .4, 195L .4, 350G -3, 395L -3, 505F 0", tx: "195L 0, 350G .4, 505F 0", r: "195L 0, 350G 7, 395L 7, 505F 0", sy: "150O .87, 195L .87, 340G 1.05, 505F 1, 570O .82, 690G 1, 720L 1, 785O .88, 900G 1.02, 1010G 1", sx: "150O 1.04, 195L 1.04, 340G .98, 505F 1, 570O 1.07, 690G 1, 720L 1, 785O 1.04, 900G .99, 1010G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
