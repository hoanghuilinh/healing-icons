import { spec } from "./_td.mjs";
import goc, { gatDong } from "../ky/pen-writing-7.mjs";
const DUR = 960;
export default {
  y: "Bút ngả hẳn ra sau lấy đà rồi cắm ngòi làm trụ, quật cả thân dựng đứng sang trái như cần gạt, ép hai dòng chữ dồn hết vào lề, bút bật ngược ra thì hai dòng lần lượt phóng vọt dài quá chỗ cũ rồi co về",
  spec: spec(DUR, gatDong(DUR, {
    but: { r: "145S 12, 350G -38, 405L -38, 650G 7, 840G 0", tx: "145S -1, 350G 2.1, 405L 2.1, 650G -.4, 840G 0", ty: "145S .4, 350G 1.6, 405L 1.6, 650G .2, 840G 0" }, thut: "1L 0",
    bat: 415, qua: [3.4, 4.6], xong: 845,
  }), { tron: true }),
  ve: goc.ve,
};
