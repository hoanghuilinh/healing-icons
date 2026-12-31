import { spec } from "./_td.mjs";
import goc, { keoThu } from "../ky/envelope-arrow-right.mjs";
const DUR = 960;
export default {
  y: "Mũi tên rụt sâu vào gầm thư lấy đà, dồn thư ngả lui, rồi vọt hẳn ra ngoài căng dài như dây thun, giật cả lá thư lao theo, phanh gấp thì thư chúi đầu, nắp bật hé, rồi cùng trượt về",
  spec: spec(DUR, keoThu(DUR, {
    mui: "200S -5.4, 260L -5.4, 395O 3.3, 540L 3.3, 740G -.4, 890G 0",
    chot: "200S -4.6, 320L -4.6, 480F 4.2, 540L 4.2, 740G -.8, 890G 0",
    than: { o: "12 12", tx: "80L 0, 220S -2, 345L -2, 500F 2.4, 550L 2.4, 750G -.3, 890G 0", k: "80L 0, 220S -4, 345L -4, 455G 11, 490L 11, 600O -9, 745G 1.6, 890G 0" },
    nap: "505L 0, 610O -1.9, 670G -1.8, 800F .25, 900G 0",
  }), { tron: true }),
  ve: goc.ve,
};
