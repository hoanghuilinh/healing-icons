import { spec } from "./_td.mjs";
import goc, { DUOI, ham, TREN } from "../ky/chevron-reduce-y.mjs";
const DUR = 960;
// Khác bản trong khung: cắn rồi cả hai hàm cùng giằng sang hai bên như cá sấu giật mồi, không nghiến ngược chiều.
const X = "370L 0, 462S -3, 575S 3, 730S -.5, 890S 0";
export default {
  y: "Như hàm cá sấu: há hết cỡ ra ngoài khung, hàm trên sập, hàm dưới đớp, ngậm chặt rồi cả hai hàm cùng giằng sang trái, giằng sang phải như giật mồi, rồi nhả",
  spec: spec(DUR, {
    ...ham("t", TREN, { tien: "190S -5.4, 205L -5.4, 335S .4, 575L .4, 760S -.5, 910S 0", x: X, goc: "190S 0 5.5, 205L 0 5.5, 325S -5 0, 385S 10 0, 455S 9 4, 575S 9 -4.5, 760S -4 0, 910S 0 0" }, DUR),
    ...ham("d", DUOI, { tien: "200S -5.4, 232L -5.4, 360S .4, 575L .4, 775S -.5, 920S 0", x: X, goc: "200S 0 5.5, 232L 0 5.5, 350S -5 0, 410S 10 0, 455S 9 -4, 575S 9 4.5, 775S -4 0, 920S 0 0" }, DUR),
  }, { tron: true }),
  ve: goc.ve,
};
