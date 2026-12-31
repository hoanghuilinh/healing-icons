import { spec } from "./_td.mjs";
import goc, { liaBanDo } from "../ky/map-search.mjs";
const DUR = 1020;
export default {
  y: "Kính lúp văng ra góc lấy đà rồi lia một vòng rộng qua khắp bản đồ để dò, kính soi tới nếp gấp nào thì nếp đó phồng vọt lên dưới kính, kính đi qua thì xẹp xuống, kính lượn về góc thì tờ giấy phẳng lại",
  spec: spec(DUR, {
    ...liaBanDo(DUR, { T0: 140, T1: 670, xa: [-8.6, -8.2], vong: 1.4, ra: -0.4, rong: 4.3, phong: [0.8, 2.1, 4.7, 0.9], lui: ["130O 2, 340G 0, 670L 0, 765G .5, 900G 0", "130O 2, 340G 0, 670L 0, 765G .5, 900G 0"], r: "130O -16, 350G 18, 665G 0, 780G -5, 920G 0", s: "130O .84, 340G 1.1, 520L 1.1, 690G .94, 850G 1", ho: "130L 1, 290G .92, 540L .92, 670G 1", cho: "185L 1, 320G .02, 460L .02, 585G 1", them: { rut: { day: "225L 0, 330O 2.4, 540L 2.4, 690G 0", phai: "140L 0, 235O 1.5, 330L 1.5, 470G 0" } } }),
  }, { tron: true }),
  ve: goc.ve,
};
