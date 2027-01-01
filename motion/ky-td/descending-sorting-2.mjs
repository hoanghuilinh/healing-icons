import goc, { rayDong } from "../ky/descending-sorting-2.mjs";
import { spec } from "./_td.mjs";
const DUR = 1040;
export default {
  y: "Mũi tên rụt cánh rút ngược theo ray, chui qua góc lên tận đầu cột, rồi lao xuống: bung cánh, vai huých bắn từng dòng sang phải như đẩy bật từng ngăn kéo, rụt cánh cua qua góc, đâm dòng cuối văng ra, rồi các dòng lần lượt trượt về",
  spec: spec(DUR, rayDong(DUR, {
    mui: "265S -17.6, 300L -17.6, 545S 2.6, 590L 2.6, 760G -.6, 920G 0", cup: "180S -4, 305L -4, 445L -4, 540O 9, 600G 0",
    t1: "60L 0, 190S .8, 300L .8, 405O 5.6, 450L 5.6, 670G -.5, 800G 0", p1: "300L 0, 405O 4.6, 450L 4.6, 670G -.5, 800G 0", t2: "40L 0, 150S .8, 380L .8, 465O 6, 525L 6, 745G -.5, 880G 0", p2: "380L 0, 470O 5, 525L 5, 745G -.5, 880G 0",
    t3: "475L 0, 545O 4.6, 600L 4.6, 800G -.4, 940G 0", p3: "480L 0, 550O 5, 600L 5, 800G -.4, 940G 0",
  }), { tron: true }),
  ve: goc.ve,
};
