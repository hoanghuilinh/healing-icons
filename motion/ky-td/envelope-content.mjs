import { spec } from "./_td.mjs";
import goc, { inThu } from "../ky/envelope-content.mjs";
const DUR = 1000;
export default {
  y: "Lá thư bị nuốt xuống miệng phong bì, rồi nhả ra bốn nấc như máy in cho tới khi trồi cao hẳn lên, mỗi nấc thân máy giật nảy một cái, hai dòng chữ lần lượt chạy ra, rồi thư tụt về chỗ",
  spec: spec(DUR, inThu(DUR, {
    len: "180S 5.2, 220L 5.2, 275O 3, 345L 3, 400O .9, 470L .9, 525O -1.2, 595L -1.2, 650O -3.3, 715L -3.3, 860G .4, 960G 0",
    c1: "20L 1, 145G 0, 250L 0, 410O 1", c2: "75G 0, 475L 0, 640O 1",
    than: { o: "12 21.3333", ty: "180S 1, 220L 1, 260O 2.2, 345G .6, 385O 2.2, 470G .6, 510O 2.2, 595G .6, 635O 2.4, 740G 0, 870G .5, 970G 0", sy: "180S .95, 220L .95, 260O .91, 345G .98, 385O .91, 470G .98, 510O .91, 595G .98, 635O .9, 740G 1.015, 870G .98, 970G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
