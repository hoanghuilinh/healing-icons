import { spec } from "./_td.mjs";
import goc, { haiBong } from "../ky/chats.mjs";
const DUR = 980;
export default {
  y: "Bong bóng trước lùi hẳn ra lấy đà rồi lao chéo lên đè kín bong bóng sau, bong bóng sau bị hất văng ra góc, bong bóng trước trượt về quá đà thì bong bóng sau chồm hẳn qua vai nó rồi ngồi lại chỗ cũ",
  spec: spec(DUR, haiBong(DUR,
    { o: "3 17.6667", tx: "185L 0, 395O -3.3, 525L -3.3, 710S .7, 865G -.1, 960G 0", ty: "185L 0, 395O -2.9, 525L -2.9, 710S -1.4, 865G .15, 960G 0", r: "185L 0, 395O -6, 525L -6, 715S 12, 865G -2, 960G 0" },
    { o: "17 18.3333", tx: "150S 1.5, 175L 1.5, 390O -5.8, 455G -5.8, 650G 1, 830G -.15, 940G 0", ty: "150S .9, 175L .9, 390O -5, 455G -5, 650G .8, 830G -.1, 940G 0", r: "150S 4, 175L 4, 390O -7, 455G -7, 650G 4, 830G -.6, 940G 0" },
    1.5,
  ), { tron: true }),
  ve: goc.ve,
};
