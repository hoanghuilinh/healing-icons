import { spec } from "./_td.mjs";
import goc, { PHAI, DAY } from "../ky/map-lock.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 980, MO = 170, T = 520;
export default {
  y: "Khoá nhún rồi bật lên, càng mở toang, tờ bản đồ được thả lỏng trôi bổng lên và ngả hẳn ra, khoá rơi sập mạnh xuống giật cả tờ lao về phía khoá, các nếp gấp co rúm rồi nằm yên",
  spec: spec(DUR, {
    ...giay(DUR, { cham: MO, keo: [-1.4, -2], sau: -0.5, nghieng: -7, quanh: "6 20", tre: 10, cho: 0.6, phai: PHAI, day: DAY, nhip: [[190, "O", 0.92], [T - MO - 130, "L", 1], [T - MO, "S", 0.8], [T - MO + 95, "O", -0.75], [T - MO + 265, "G", 0.12], [T - MO + 390, "G", 0]], rut: { phai: "60L 0, 160O 2.4, 185L 2.4, 300G .4, 380G 0" } }),
    khoa: { o: "19 24", ty: `130O 0, 330O -3.2, ${T - 130}G -3, ${T}F 0`, tx: `130G 0, 330O 1.8, ${T}F 0`, r: `130G 0, 330O 11, ${T - 130}G 10, ${T}F 0`, sy: `130O .82, 290O 1.05, 400G 1, ${T}L 1, ${T + 70}O .82, ${T + 230}P 1`, sx: `130O 1.06, 290O .97, 400G 1, ${T}L 1, ${T + 70}O 1.07, ${T + 230}P 1` },
    cang: { o: "21 18.3333", up: "khoa", r: `120G 0, 320P 48, ${T - 120}G 45, ${T}F 0`, ty: `120G 0, 300O -.9, ${T - 120}G -.9, ${T}F 0` },
  }, { tron: true }),
  ve: goc.ve,
};
