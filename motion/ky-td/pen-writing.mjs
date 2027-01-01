import { spec } from "./_td.mjs";
import goc, { motNhat } from "../ky/pen-writing.mjs";
const DUR = 1000;
export default {
  y: "Bút hút nét mực cũ vào ngòi, vung cao lên khỏi giấy như giơ kiếm, rồi chém xuống gạch một nhát suốt từ mép trái quá sang mép phải, đà tay hất bút lên không, bút vòng về, vạch thu lại vừa chỗ cũ",
  spec: spec(DUR, motNhat(DUR, {
    x: "150S -.8, 255O -3.6, 315F -2.6, 520G 19.2, 545L 19.2, 640O 20, 850G -.6, 970G 0", y: "150L 0, 255O -4.4, 315F 0, 520L 0, 640O -4.6, 715L -4.6, 850G .3, 970G 0", r: "150S -14, 255O 3, 315F -8, 520G -68, 640O -80, 850G 5, 970G 0",
    hut: [12, 165], bat: 315, het: 520, nha: [545, 730], bien: [-2.3, 26.3],
  }), { tron: true }),
  ve: goc.ve,
};
