import { spec } from "./_td.mjs";
import goc, { khienDat } from "../ky/earth-shield.mjs";
const DUR = 980, T = 370, GIU = 570;
export default {
  y: "Khiên hạ thấp ngả hẳn ra sau rồi vung phắt lên cao chắn trước quả đất và dừng gấp, quả đất thụp xuống nấp sau khiên, nín yên một nhịp rồi nhô lên khi khiên hạ xuống",
  spec: spec(DUR, khienDat(DUR, {
    som: 16,
    khien: {
      o: "19.3333 19.1333", r: `155O 22, 200L 22, ${T}F -10, ${T + 75}O 3, ${T + 140}G 0`, s: `155O .82, 200L .82, ${T}F 1.15, ${GIU}L 1.15, ${GIU + 180}G .97, ${GIU + 290}G 1`,
      tx: `155O 2, 200L 2, ${T}F -.4, ${GIU}L -.4, ${GIU + 180}G .2, ${GIU + 290}G 0`, ty: `155O 2.4, 200L 2.4, ${T}F -2.9, ${T + 75}O -2.3, ${GIU}G -2.4, ${GIU + 180}G .3, ${GIU + 290}G 0`,
    },
    // Đất nấp xuống sau khiên: rụt trước lúc khiên tới 40 ms, lún sâu, nín yên rồi nhô lên khi khiên hạ.
    q: `${T - 40}L 0, ${T + 60}O -2.2, ${GIU + 20}L -2.2, ${GIU + 190}G .5, ${GIU + 330}G 0`,
    tx: `${T - 40}L 0, ${T + 60}O -1.7, ${GIU + 10}L -1.7, ${GIU + 190}G .2, ${GIU + 320}G 0`, ty: `${T - 40}L 0, ${T + 60}O 2.8, ${T + 130}S 2.4, ${GIU + 10}L 2.4, ${GIU + 180}G -.9, ${GIU + 320}G 0`,
  }).bp, { tron: true }),
  ve: goc.ve,
};
