import { spec } from "./_td.mjs";
import goc, { ghimDat } from "../ky/earth-pin.mjs";
const DUR = 960, T = 400;
export default {
  y: "Ghim bay vọt lên cao, ngả hẳn ra sau rồi lao xuống cắm phập, quả đất lún sâu rồi nảy bật lên, lục địa bên trong chao mạnh qua lại, ghim rung quanh mũi rồi đứng yên",
  spec: spec(DUR, ghimDat(DUR, {
    ghim: {
      ty: `100O .4, 265O -7.2, 300L -7.2, ${T}F 0`, tx: `100O 0, 265O 2.6, 300L 2.6, ${T}F 0`, r: `100O -3, 265O 22, 300L 22, ${T}F 0, ${T + 65}O -11, ${T + 170}S 9, ${T + 280}S -4, ${T + 390}S 0`,
      sx: `100O 1.06, 220O .95, 300L .95, ${T - 30}F .92, ${T}L 1, ${T + 45}O 1.1, ${T + 180}G .97, ${T + 300}G 1`, sy: `100O .86, 220O 1.05, 300L 1.05, ${T - 30}F 1.1, ${T}L 1, ${T + 45}O .82, ${T + 180}G 1.05, ${T + 300}G 1`,
    },
    q: `${T}L 0, ${T + 120}O 1.8, ${T + 280}S -2, ${T + 430}S 0`, tx: `${T}L 0, ${T + 90}O -1.2, ${T + 250}S .4, ${T + 390}S 0`, ty: `${T}L 0, ${T + 90}O 2.2, ${T + 250}S -1.4, ${T + 390}S 0`,
  }).bp, { tron: true }),
  ve: goc.ve,
};
