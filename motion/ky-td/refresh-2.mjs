import { spec } from "./_td.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
import goc, { haiTay } from "../ky/refresh-2.mjs";
const DUR = 1050;
export default {
  y: "Xoa tay một nhát thật dài: hai tay trượt sâu vào nhau, rồi trượt ngược quá tay lệch hẳn ra trên dưới thành hình chữ S, cứ thế cuốn nhau quay vù ngược kim như chong chóng lệch, vừa quay vừa chụm dần lại, khít vào nhau thì hơi quá rồi yên",
  spec: spec(DUR, haiTay(
    { r: quay(DUR, [[0, 133.333, 0, 20, 66, 66], [150, 300, 20, -12, 66, 66], [300, 750, -12, -369, 80, 66], [766.667, 933.333, -369, -360, 60, 60]]), s: "133.333S .95, 300S 1, 1000L 1" },
    { ty: "133.333S -4, 150L -4, 300S 3.3, 466.667L 3.3, 733.333S -.4, 900S 0", tx: "133.333S .4, 150L .4, 216.667S -.7, 300S 1.3, 466.667L 1.3, 616.667S 0", r: "133.333S 9, 150L 9, 300S -12, 450L -12, 733.333S 2, 900S 0" },
    { s: "133.333S .8, 150L .8, 216.667S .99, 300S .94, 450L .94, 733.333S 1" },
  ), { tron: true }),
  ve: goc.ve,
};
