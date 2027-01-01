import { spec } from "./_td.mjs";
import { hamMoc, vach } from "../ky/caret-down.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
import goc, { HINH, VACH } from "../ky/chevron-left-to-line.mjs";
const DUR = 940;
export default {
  y: "Dấu lùi hẳn ra ngoài khung rồi phóng tới, đỉnh khựng trước vạch còn hai cánh theo đà úp oằn tới như bàn tay vỗ vào, vạch võng sâu rồi bật lại đẩy văng dấu về",
  spec: spec(DUR, {
    ...nhipGoc("g", HINH, {
      tien: "195S -5.4, 350F 2.65, 398L 2.65, 535O 5.75, 552L 5.75, 735S -3, 900G 0",
      m: "195S -7, 345S -18, 520S -3, 556L -3, 745S -10, 910G 0",
      c: "195S 5, 345S -11, 532S 13, 560L 13, 705S -12, 850G 0",
    }, DUR),
    ...vach(DUR, "v", VACH, 90, hamMoc("398L 0, 535O 3.1, 552L 3.1, 725S -1.5, 880S 0", DUR)),
  }, { tron: true }),
  ve: goc.ve,
};
