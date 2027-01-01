import { spec } from "./_td.mjs";
import goc, { HINH, khoan } from "../ky/arrow-triangle-line-left.mjs";
import { tamGiac } from "../ky/arrow-triangle-line-down.mjs";
import { lienGoc } from "../ky/arrow-triangle-line-left.mjs";
const DUR = 1200;
export default {
  y: "Đầu tam giác lùi sâu vừa quay tít như mũi khoan, lao phập ra ngoài khung cắm vào tường, khựng lại, gồng đuôi khoan thêm một nhịp nữa cho lún hẳn, rồi xoay ngược rút ra về chỗ",
  spec: spec(DUR, lienGoc(tamGiac(DUR, HINH, {
    mui: "230S -4.6, 260L -4.6, 350F 3, 470L 2.6, 590F 5.2, 680L 5.2, 900S -.8, 1080S 0", duoi: "230S -2.4, 275L -2.4, 395F 2.6, 480S 1, 610F 4.2, 700L 4.2, 910S -.6, 1085S 0",
    ...khoan(DUR, "95S .5, 185L 1.5, 265L 2.5, 345L 3.5, 385O 4, 440L 4, 480S 4.5, 625L 6.5, 700O 7, 740L 7, 930S 6"),
  })), { tron: true }),
  ve: goc.ve,
};
