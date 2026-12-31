import { spec } from "./_td.mjs";
import goc, { nga4 } from "../ky/folder-4.mjs";
const DUR = 1120;
export default {
  y: "Mặt trước ép sát lưng rồi đổ lật hẳn ra nằm rạp trên mặt bàn trước mặt người xem, bìa mở toang, rồi bị giật phắt lên khép phập, cả bìa ngửa ra sau rồi chúi về",
  spec: spec(DUR, {
    root: { o: "12 21", ty: "0L 0, 165O .6, 205L .6, 420G -1.6, 570L -1.6, 760F 0", sy: "165O .9, 205L .9, 330O 1, 760L 1, 835O .82, 945G 1.05, 1045G 1", sx: "165O 1.03, 205L 1.03, 330O 1, 760L 1, 835O 1.06, 945G .98, 1045G 1" },
    ...nga4(DUR, { cao: "165O 9.8, 205L 9.8, 265F 12.2, 435L 26.2, 500O 25.2, 560G 25.6, 590F 24.2, 770L 9.8, 865G 10.9, 975G 10.3333", xoe: "165O -.9, 205L -.9, 310G 2.4, 690L 2.4, 770G -.6, 865G .2, 975G 0", lui: "165O 1.04, 205L 1.04, 430G .84, 570L .84, 765F 1.04, 885G 1" }),
  }, { tron: true }),
  ve: goc.ve,
};
