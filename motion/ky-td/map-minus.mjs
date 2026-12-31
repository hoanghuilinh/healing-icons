import { spec } from "./_td.mjs";
import goc, { PHAI, DAY, truNgang } from "../ky/map-minus.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 960;
export default {
  y: "Dấu trừ co ngắn lùi ra ngoài lấy đà rồi phóng thật dài sang trái, thúc mạnh vào chân tờ bản đồ, cả tờ bị hất văng bổng lên quanh góc trên bên phải như tấm bảng treo, đu qua đu lại rồi về chỗ",
  spec: spec(DUR, {
    ...giay(DUR, { cham: 334, keo: [-1.2, -0.4], nghieng: 13, quanh: "20 4", sau: 0.45, tre: 18, phai: PHAI, day: DAY, nhip: [[140, "O", 1], [170, "L", 1], [355, "G", -0.28], [515, "G", 0]], rut: { day: "305L 0, 385O 1, 500L .8, 690G 0" } }),
    ...truNgang(DUR, [[0, "L", 16.3333, 23], [190, "O", 21.8, 24.6], [235, "L", 21.8, 24.6], [380, "F", 11.6, 22.6], [465, "O", 9.6, 21.8], [510, "L", 9.6, 21.8], [690, "G", 17, 23.3], [850, "G", 16.3333, 23]]),
  }, { tron: true }),
  ve: goc.ve,
};
