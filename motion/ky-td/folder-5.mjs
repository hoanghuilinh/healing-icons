import { spec } from "./_td.mjs";
import goc, { lat } from "../ky/folder-5.mjs";
const DUR = 1040;
export default {
  y: "Bìa nén bẹp rồi bật căng, nắp tab văng mở toang ngửa hẳn ra sau, bìa ngả theo đà nắp, rồi nắp quật sập xuống mép trái làm bìa bập bênh nhấc hẳn bên phải lên, rơi xuống bẹp một cái",
  spec: spec(DUR, {
    than: { o: "2.3333 21.3333", r: "210L 0, 380O 4, 450L 4, 580F 0, 690O -9, 800F 0", ty: "580L 0, 690O -.6, 800F 0", sy: "165O .82, 210L .82, 330O 1.05, 460G 1, 800L 1, 860O .88, 950G 1.03, 1020G 1", sx: "165O 1.03, 210L 1.03, 330O .98, 460G 1, 800L 1, 860O 1.03, 950G .99, 1020G 1" },
    ...lat(DUR, "210L 0, 390O 41, 450G 38, 580F 0"),
  }, { tron: true }),
  ve: goc.ve,
};
