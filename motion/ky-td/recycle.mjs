import { voCanh, veVo } from "../ky/recycle.mjs";
import { quay } from "../ky/play-rotate-clockwise.mjs";
const DUR = 1150, bung = (t) => `0L 1, 66.667L 1, 200F .58, ${t}L .58, ${t + 116.667}O 1.1, ${t + 150}L 1.1, ${t + 266.667}S .96, ${t + 366.667}S 1`;
const B = voCanh(DUR, { co: [bung(600), bung(650), bung(700)], root: { r: quay(DUR, [[0, 200, 0, -40, 133, 17], [216.667, 600, -40, 360, 50, 50]]), ty: "66.667L 0, 200F 1, 233.333L 1, 383.333O -8.5, 583.333F 6.6, 600L 6.6, 766.667O -2, 950S .5, 1066.667S 0" } });
export default {
  y: "Vò lon rồi ném: ba cánh bị vặn dúm thành một cục nhỏ, cục được tung bổng lên lộn một vòng, rơi bộp xuống đất nẩy lên, giữa cú nẩy ba cánh bung ra lần lượt thành tam giác tái chế lớn, rồi hạ xuống đúng chỗ",
  spec: B.spec, ve: veVo(B.nac),
};
