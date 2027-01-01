import { spec } from "./_td.mjs";
import goc, { diBuoc } from "../ky/dot-formation.mjs";
const DUR = 1000;
export default {
  y: "Chấm giữa nhún hô nhịp một, ba chấm xen kẽ tung ra thành tam giác lớn trong lúc cả đội xoay một nấc rồi giậm về, nhịp hai tới lượt ba chấm kia tung ra xoay nấc nữa, rồi siết hàng khít vào đội hình",
  spec: spec(DUR, diBuoc(DUR, {
    buoc: "140S -10, 165L -10, 405S 61, 450L 60, 675S 124, 810G 119, 940G 120",
    no: ["140S -.3, 165L -.3, 285O 3.9, 405S -.4, 450G 0, 540S -.6, 675S 0", "140S -.3, 285S -.6, 405S 0, 450L 0, 560O 3.9, 680S -.4, 810G .1, 940G 0"],
    giua: { s: "90S .8, 165O 1.18, 285S .9, 400S .82, 455O 1.18, 560S .9, 700G 1.07, 860G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
