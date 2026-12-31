import { spec } from "./_td.mjs";
import goc from "../ky/hand-check.mjs";
export default {
  y: "Bàn tay hụp hẳn xuống lấy đà rồi tung vòng tròn bay bổng lên khỏi lòng tay, dấu tích quất ra ngay trên không, vòng tròn rơi xuống nghiêng nghiêng được bàn tay đưa lên đón rồi nhún sâu đỡ lấy",
  spec: spec(1060, {
    co: { o: "2.6667 17", ty: "165O 1.8, 210L 1.8, 330O -1.1, 470G .3, 535G .1, 640O 1.7, 810G -.3, 940G 0" },
    tay: { o: "4 17", up: "co", r: "165O 9, 210L 9, 330O -5, 470G 2, 535G 1, 640O 9, 810G -1.6, 940G 0" },
    vong: { o: "15.3333 9", ty: "165O 3.6, 210L 3.6, 380O -3.5, 430L -3.5, 545F -.2, 640O 3.4, 810G -.6, 960G 0", tx: "165O 1.2, 210L 1.2, 380O -.4, 430L -.4, 545F 0, 640O 1.1, 810G -.2, 940G 0", r: "165O 9, 210L 9, 390O -20, 430L -20, 545F 3, 640O 9, 810G -3, 950G 0", sy: "545L 1, 640O .9, 810G 1.02, 940G 1", sx: "545L 1, 640O 1.04, 810G .99, 940G 1" },
    tich: { o: "14.6667 9.6667", up: "vong", d: "155O .24, 230L .24, 385S 0", s: "165O .84, 230L .84, 390O 1.02, 450L 1.02, 640G .94, 810G 1", r: "165O -14, 230L -14, 390O 2, 545G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
