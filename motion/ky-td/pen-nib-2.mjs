import { spec } from "./_td.mjs";
import goc, { keoTay } from "../ky/pen-nib-2.mjs";
const DUR = 1000;
const TAY = "180S -.85, 225L -.85, 410O 3, 480L 3, 670G -.35, 830G 0";
export default {
  y: "Ngòi lùi hẳn lên, hai tay nắm thụt vào, rồi mũi ngòi cắm phập xuống làm điểm neo, hai tay nắm bung dài ra hai phía và bẻ lái cả ngòi quay quanh mũi, rồi thu về",
  spec: spec(DUR, keoTay(DUR, { tay: [TAY, TAY], dam: "180S 1.6, 215L 1.6, 305F -.8, 490L -.8, 680G .15, 830G 0", r: "180S -7, 230L -7, 460O 11, 510L 11, 720G -2.5, 890G 0" }), { tron: true }),
  ve: goc.ve,
};
