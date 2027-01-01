import goc, { rayDong } from "../ky/descending-sorting-2.mjs";
import { spec } from "./_td.mjs";
const DUR = 1040;
export default {
  y: "Mũi tên rút ngược theo ray, chui qua góc lên tận đầu cột, rồi lao xuống: bung cánh, vai huých bắn từng dòng sang phải như đẩy bật từng ngăn kéo, nghiêng đầu cua qua góc, đâm dòng cuối văng ra, rồi các dòng lần lượt trượt về",
  spec: spec(DUR, rayDong(DUR, {
    mui: "265S -17.6, 300L -17.6, 552S 2.6, 592L 2.6, 760G -.6, 920G 0", cup: "180S -4, 305L -4, 375O 2, 585S 5, 600G 0",
    t1: "60L 0, 190S .5, 306L .5, 412O 5.6, 460L 5.6, 670G -.5, 800G 0", p1: "309L 0, 420O 4.6, 460L 4.6, 670G -.5, 800G 0", t2: "40L 0, 150S .8, 290S -.3, 377L -.3, 470O 6, 530L 6, 745G -.5, 880G 0", p2: "378L 0, 475O 5, 530L 5, 745G -.5, 880G 0",
    t3: "512L 0, 580O 4.6, 625L 4.6, 820G -.4, 955G 0", p3: "517L 0, 585O 5, 625L 5, 820G -.4, 955G 0",
  }), { tron: true }),
  ve: goc.ve,
};
