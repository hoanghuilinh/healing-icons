import { spec } from "./_td.mjs";
import goc from "../ky/map-heart.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 940, T = 230;
export default {
  y: "Tim bóp vặn lại rồi đập thình một nhịp nảy cả lên, hất góc phải bản đồ bật cao và dồn các nếp gấp về bên trái, đập nhẹ thêm một nhịp, tờ giấy phẳng lại",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T, sup: -1.8, gap: 0.34, sau: 0.2, keo: [-1.2, -1], nghieng: -8, tre: 10, phai: 11.4467, day: 10.3921, nhip: [[120, "O", 1], [330, "G", -0.2], [490, "G", 0]], rut: { phai: "140L 0, 225O .7, 370L .6, 520G 0", day: "180L 0, 260O 1, 370L 1, 520G 0" } }),
    dau: { o: "18.6667 19.1333", sx: "150O .88, 180L .88, 330O 1.2, 480G .92, 610G 1.08, 760G 1", sy: "150O .8, 180L .8, 330O 1.2, 480G .9, 610G 1.08, 760G 1", r: "150O -12, 180L -12, 330O 10, 480G -4, 610G 2, 760G 0", tx: "180L 0, 330O .3, 500G 0", ty: "150O .6, 180L .6, 330O -1.7, 480G .3, 640G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
