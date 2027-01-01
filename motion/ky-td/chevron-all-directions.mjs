import { spec } from "./_td.mjs";
import goc, { BON, bat } from "../ky/chevron-all-directions.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 1000, MOC = [225, 355, 485, 615], D = 2.9;
export default {
  y: "Tâm là viên bi: tụt lấy đà rồi bật vọt lên trên, sang phải, xuống dưới, sang trái, đập dấu nào dấu đó xoè rộng văng ra ngoài khung rồi bật về, xong bi lăn về giữa",
  spec: spec(DUR, {
    bi: { o: "12 12", ty: `110S 1.2, ${MOC[0]}G ${-D}, ${MOC[1]}S 0, ${MOC[2]}S ${D}, ${MOC[3]}S 0`, tx: `${MOC[0]}L 0, ${MOC[1]}S ${D}, ${MOC[2]}S 0, ${MOC[3]}S ${-D}, 800G .5, 940G 0` },
    ...Object.assign({}, ...BON.map(([ten, hinh], i) => nhipGoc(ten, hinh, bat(MOC[i] - (i ? 72 : 58), 4.6, 24, 1.1), DUR))),
  }, { tron: true }),
  ve: goc.ve,
};
