import goc, { vomSo, bong } from "../ky/hours-24.mjs";
import { muot } from "../ky/clock-rotate-clockwise.mjs";
import { quay } from "../ky/circle-dashed-clock.mjs";
import { spec } from "./_td.mjs";
const DUR = 1120, Q = quay([[0, 0], [150, 8, muot], [232, 4, muot], [475, -122, bong], [720, 10, bong], [890, -3, muot], [1020, 0, muot], [DUR, 0, muot]]);
export default {
  y: "Hai số chơi bóng chuyền qua vòm trời: số 4 nhún sâu rồi bật ngả người đội mũi tên, cả vòm nẩy tung lên, mũi tên bay vòng qua đỉnh sang trái, số 2 bật cao đội trả làm vòm nẩy lần nữa, mũi tên bay về bên phải và số 4 hụp đầu đón",
  spec: spec(DUR, vomSo(DUR, { quay: Q, y: "150S .9, 232L .9, 350O -2.6, 470F -.6, 480L -.6, 600O -2.8, 745F .5, 900G 0", x: "232L 0, 350O -.5, 480G 0, 600O .6, 760G 0", rut: quay([[0, 0], [350, 0, muot], [460, 4, muot], [500, 4, muot], [630, 0, muot], [DUR, 0, muot]]) },
    { ty: "365L 0, 475O -5.1, 492L -5.1, 625F 0", r: "365L 0, 475O 14, 625G 0", sy: "250L 1, 350S .8, 370L .8, 440O 1, 625L 1, 675O .82, 800G 1.03, 920G 1", sx: "250L 1, 350S 1.08, 370L 1.08, 440O 1, 625L 1, 675O 1.08, 800G 1" },
    { ty: "130L 0, 232S -1.05, 315O -3.6, 425F 0", r: "232L 0, 320O -13, 425G 0", sy: "112S .8, 132L .8, 215O 1, 425L 1, 460O .83, 570G 1, 690L 1, 745O .82, 890G 1.03, 1000G 1", sx: "112S 1.07, 132L 1.07, 215O 1, 425L 1, 460O 1.07, 570G 1, 690L 1, 745O 1.07, 890G 1" },
    "110S 6, 715L 6, 900G 0", "110S .1, 715L .1, 900G 0"), { tron: true }),
  ve: goc.ve,
};
