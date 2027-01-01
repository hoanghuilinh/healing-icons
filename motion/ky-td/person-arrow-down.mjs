import { spec } from "./_td.mjs";
import goc from "../ky/person-arrow-down.mjs";
import { nguoi, tenDoc } from "../ky/person-dress.mjs";
const DUR = 1000;
export default {
  y: "Thang máy đi xuống: mũi tên rướn lên rồi lao sâu xuống dưới, người hẫng khỏi sàn, hai tay bay lên, rơi theo rồi khuỵu gối thấp hẳn, sau đó đứng thẳng dậy",
  spec: spec(DUR, {
    ...tenDoc(DUR, 1, "12L 0, 140O -3.2, 190L -3.2, 350F 7.5, 430O 8.4, 520L 8.2, 780G -.5, 920G 0", "12L 0, 140O -2.4, 200L -2.4, 390F 7.8, 440O 8.4, 520L 8.2, 780G -.5, 920G 0"),
    ...nguoi(DUR, 7.6667, false, {
      gx: "60L 0, 230S -1, 620L -1, 880S 0",
      gy: "60L 0, 210O -2.4, 260L -2.4, 420F 1.6, 600L 1.6, 800G 0",
      dy: "60L 0, 210O -1, 260L -1, 420F .3, 530O 3.3, 590L 3.2, 800G -.4, 930G 0",
      hy: "260L 0, 410F -.5, 540O .35, 780G -.3, 920G 0",
      t0: "60L 0, 220O -5, 410O 24, 450L 24, 570G 12, 800G -3, 930G 0", p0: "60L 0, 220O -5, 410O 17, 450L 17, 570G 7, 800G -3, 930G 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
