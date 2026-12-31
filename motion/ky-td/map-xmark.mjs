import { spec } from "./_td.mjs";
import goc, { lacDau } from "../ky/map-xmark.mjs";
const DUR = 980, A = 300, B = 480;
export default {
  y: "Nét chéo thứ nhất vung bổng lên giữa bản đồ rồi chém xuống hất tung các nếp gấp sang phải, nét thứ hai vung ra ngoài rồi chém ngược hất cả sang trái, tờ bản đồ vặn chéo mạnh qua lại như lắc đầu từ chối rồi yên",
  spec: spec(DUR, {
    ...lacDau(DUR, `${A}L 0, ${A + 95}O .85, ${B}G .6, ${B + 105}O -1, ${B + 240}G .4, ${B + 365}G 0`, { ngang: 3.8, phan: [0.5, 1, 1, 0.45], goc: 7.5, rut: { phai: `${A}L 0, ${A + 70}O 2.2, ${B}L 1.6, ${B + 110}G 0` } }),
    x1: { o: "20.3333 19", d: `150G .3, 195L .3, ${A}F 0`, tx: `150G -6.5, 195L -6.5, ${A}F .3, ${A + 65}O .7, 480G 0`, ty: `150G -6.5, 195L -6.5, ${A}F .3, ${A + 65}O .7, 480G 0` },
    x2: { o: "20.3333 19", d: `${A - 40}L 0, ${A + 75}O .45, ${A + 100}L .45, ${B}F 0`, tx: `${A - 40}L 0, ${A + 75}O 3.2, ${A + 100}L 3.2, ${B}F -.3, ${B + 80}O -1, ${B + 230}G 0`, ty: `${A - 40}L 0, ${A + 75}O -3.2, ${A + 100}L -3.2, ${B}F .3, ${B + 80}O 1, ${B + 230}G 0` },
  }, { tron: true }),
  ve: goc.ve,
};
