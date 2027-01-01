import { spec } from "./_td.mjs";
import goc, { nguoi } from "../ky/person-dress.mjs";
export default {
  y: "Xoay múa: người nhún xuống vặn váy về một bên, rồi nhón gót vươn cao lên, váy bung xoè rộng gần ngang và đảo từ bên này sang bên kia theo vòng xoay, người hạ xuống trước, váy khép về sau",
  spec: spec(1000, nguoi(1000, 12, true, {
    dy: "150O 1, 360O -3, 520L -2.9, 720G .5, 870G 0",
    bx: "150O -.2, 360O .7, 520G -.7, 730G 0",
    t1: "150O 8, 330O 24, 480G 11, 620G 20, 790G -5, 930G 0", t2: "150O 9, 360O 29, 500G 12, 640G 22, 810G -7, 940G 0",
    p1: "150O -5, 340O 11, 480G 24, 620G 11, 790G -5, 930G 0", p2: "150O -4, 370O 12, 500G 29, 640G 12, 810G -7, 940G 0",
  }), { tron: true }),
  ve: goc.ve,
};
