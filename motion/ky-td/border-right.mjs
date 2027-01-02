import { hit } from "../ky/border-right.mjs";
export default {
  y: "Nam châm: vạch bên phải lùi ra rồi chồm vào, hút cột chấm gần nhất dính cạch vào nó, rồi cột kế, cột kế nữa lần lượt bay tới nối đuôi, mỗi cột dồn vạch lùi thêm một nấc ra hẳn ngoài khung, xong vạch nhả, các cột bắn ngược về quá chỗ tận ngoài mép trái rồi yên",
  ...hit(1000, { dau: "110S 1.1, 132L 1.1, 222S -1", dinh: [[256, 0.3], [312, 2.1], [368, 3.8], [424, 5.2]], bay: [62, 98, 142, 186], khe: 2.9, giu: 476, ve: [690, 2.6, 830, 0.6, 940], nhaV: "558S 5.7, 740S -1.1, 880S 0" }),
};
