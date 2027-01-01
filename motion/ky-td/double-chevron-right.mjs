import { spec } from "./_td.mjs";
import goc, { TRUOC, SAU } from "../ky/double-chevron-right.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 1060;
export default {
  y: "Hai con mực bơi: xoè cánh hút nước, cụp phập lại phụt người đi, con trước vọt một hơi ra ngoài khung rồi xoè cánh hãm, con sau phải phụt hai hơi liền mới bắt kịp, áp sát lưng con trước, rồi cả hai trôi về",
  spec: spec(DUR, {
    ...nhipGoc("t", TRUOC, { tien: "170S -2.5, 195L -2.5, 450O 7.6, 665L 7.6, 890S -.5, 1030G 0", m: "170S 15, 195L 15, 280G -14, 360L -12, 510S 13, 680L 12, 900S -3, 1030G 0", c: "170S 9, 280G 4, 350S -10, 540S 7, 690S 4, 830S -3, 1000G 0" }, DUR),
    ...nhipGoc("s", SAU, { tien: "200S -3.5, 265L -3.5, 400O 2.6, 440L 2.9, 610G 10.5, 640L 10.5, 890S -.5, 1040G 0", m: "200S 15, 265L 15, 335G -13, 430S 11, 445L 11, 510G -12, 605S 9, 635L 9, 860S -3, 1040G 0", c: "200S 9, 335G 3, 390S -6, 440S 6, 520G -7, 625S 5, 780S -3, 1000G 0" }, DUR),
  }, { tron: true }),
  ve: goc.ve,
};
