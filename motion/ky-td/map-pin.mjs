import { spec } from "./_td.mjs";
import goc, { PHAI, DAY } from "../ky/map-pin.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 980, T = 390;
export default {
  y: "Ghim nhấc bổng lên giữa bản đồ, ngả hẳn ra sau rồi lao xuống cắm phập giữ chặt ở góc, tờ giấy bị giật tung bổng lên, sóng chạy từ chỗ ghim sang mép trái, rồi rơi xuống nằm phẳng, ghim rung quanh mũi rồi đứng yên",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T, keo: [0, -3.5], sup: 2, nghieng: 5, quanh: "20 20", tre: 16, phai: PHAI, day: DAY, nhip: [[45, "O", -0.25], [160, "S", 1], [175, "L", 1], [315, "F", -0.12], [430, "O", 0]], rut: { phai: `40L 0, 200O 3, 310L 3, ${T}F 0` } }),
    ghim: {
      o: "19.3333 23", ty: `90O .3, 260O -5, 295L -5, ${T}F 0`, tx: `90O 0, 260O -2.6, 295L -2.6, ${T}F 0`, r: `90O 4, 260O -18, 295L -18, ${T}F 0, ${T + 65}O -11, ${T + 170}S 9, ${T + 280}S -4, ${T + 390}S 0`,
      sx: `90O 1.06, 215O .95, 295L .95, ${T - 30}F .92, ${T}L 1, ${T + 45}O 1.1, ${T + 180}G .97, ${T + 300}G 1`, sy: `90O .86, 215O 1.05, 295L 1.05, ${T - 30}F 1.1, ${T}L 1, ${T + 45}O .82, ${T + 180}G 1.05, ${T + 300}G 1`,
    },
  }, { tron: true }),
  ve: goc.ve,
};
