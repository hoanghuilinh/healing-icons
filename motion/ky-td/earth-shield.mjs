import { spec } from "./_td.mjs";
import goc, { khienDat } from "../ky/earth-shield.mjs";
const DUR = 980, T = 370, GIU = 570;
export default {
  y: "Khiên hạ thấp ngả hẳn ra sau rồi vung phắt lên cao chắn trước quả đất và dừng gấp, quả đất dúi lùi lại, lục địa quay dạt sang trái né đòn, nín yên một nhịp rồi trôi về khi khiên hạ xuống",
  spec: spec(DUR, khienDat(DUR, {
    khien: {
      o: "19.3333 19.1333", r: `155O 22, 200L 22, ${T}F -10, ${T + 75}O 3, ${T + 140}G 0`, s: `155O .82, 200L .82, ${T}F 1.18, ${GIU}L 1.18, ${GIU + 180}G .97, ${GIU + 290}G 1`,
      tx: `155O 2, 200L 2, ${T}F -2.2, ${GIU}L -2.2, ${GIU + 180}G .2, ${GIU + 290}G 0`, ty: `155O 2.4, 200L 2.4, ${T}F -3.6, ${T + 75}O -3, ${GIU}G -3.1, ${GIU + 180}G .3, ${GIU + 290}G 0`,
    },
    q: `${T}L 0, ${T + 130}S -4, ${GIU + 30}L -4.3, ${GIU + 200}G .9, ${GIU + 340}G 0`,
    tx: `${T}L 0, ${T + 95}O -2.8, ${GIU + 10}L -2.8, ${GIU + 200}G .5, ${GIU + 330}G 0`, ty: `${T}L 0, ${T + 95}O 1.4, ${GIU + 10}L 1.4, ${GIU + 200}G -.3, ${GIU + 330}G 0`,
  }).bp, { tron: true }),
  ve: goc.ve,
};
