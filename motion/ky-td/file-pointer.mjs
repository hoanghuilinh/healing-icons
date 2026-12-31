import { spec } from "./_td.mjs";
import goc, { conTro } from "../ky/file-pointer.mjs";
import { gap } from "../ky/file.mjs";
const DUR = 980;
export default {
  y: "Con trỏ lùi hẳn ra ngoài góc trang, ngả người lấy đà rồi lao vút vào bấm một nhát thật sâu, tờ giấy lún tụt xuống như phím bấm và nghiêng theo mũi trỏ, nhả ra thì giấy nảy phồng lên khỏi chỗ rồi mới nằm yên",
  spec: spec(DUR, {
    ...conTro(DUR, {
      con: { o: "14.4 14.4", tx: "185S 2.4, 230L 2.4, 375F -1.9, 465O -2.3, 505L -2.3, 700G 1, 860G 0", ty: "185S 2.4, 230L 2.4, 375F -1.8, 465O -2, 505L -2, 700G 1, 860G 0", s: "185S 1.05, 230L 1.05, 370F 1.08, 460O .82, 505L .82, 680G 1.06, 830G 1", r: "185S 9, 230L 9, 375F -6, 505L -6, 700G 3, 860G 0" },
      than: { o: "10.5 11.5", s: "360L 1, 460O .84, 505L .84, 660G 1.1, 810G .98, 930G 1", r: "360L 0, 460O -8, 505L -8, 670G 3, 820G -1, 930G 0", ty: "360L 0, 460O 1.4, 505L 1.4, 660G -1.3, 810G .2, 930G 0" },
    }),
    ...gap(DUR, "365L 1, 480O .7, 520L .7, 690G 1.18, 860G 1"),
  }, { tron: true }),
  ve: goc.ve,
};
